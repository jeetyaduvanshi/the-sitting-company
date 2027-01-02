import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import clientPromise from "@/lib/mongodb";
import { invalidateCatalogMemoryCache } from "@/lib/catalog";

function revalidateCatalog() {
  invalidateCatalogMemoryCache();
  revalidatePath("/");
  revalidatePath("/collections");
  revalidatePath("/most-loved-chairs");
  revalidatePath("/category/[slug]", "page");
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper: upload image buffer to Cloudinary
const uploadToCloudinary = (buffer: Buffer): Promise<{ secure_url: string; public_id: string }> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "the_sitting_company", resource_type: "auto" },
      (error, result) => {
        if (error || !result) reject(error);
        else resolve(result as { secure_url: string; public_id: string });
      }
    );
    stream.end(buffer);
  });
};

// ─── GET: return all products (or filter by ?category=) ─────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryFilter = searchParams.get("category");

    const client = await clientPromise;
    const db = client.db("sitting_company");
    const col = db.collection("products");

    // Build query — case-insensitive category match if filter provided
    const query = categoryFilter
      ? { category: { $regex: new RegExp(`^${categoryFilter}$`, "i") } }
      : {};

    // Sort: showpiece products first, then by newest
    const docs = await col.find(query).sort({ isShowpiece: -1, createdAt: -1 }).toArray();

    return NextResponse.json(docs, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    console.error("GET /api/upload-chair error:", err);
    return NextResponse.json({ error: "Failed to read products" }, { status: 500 });
  }
}

function isSafePublicImageUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.endsWith(".local") ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

// ─── POST: upload new product ────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // Check env vars first
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return NextResponse.json({ error: "Missing Cloudinary environment variables on server." }, { status: 500 });
  }
  if (!process.env.MONGODB_URI) {
    return NextResponse.json({ error: "Missing MONGODB_URI environment variable on server." }, { status: 500 });
  }

  try {
    const formData = await request.formData();

    const name        = (formData.get("name") as string)?.trim();
    const category    = (formData.get("category") as string)?.trim();
    const description = (formData.get("description") as string)?.trim() || "";
    const price       = (formData.get("price") as string)?.trim() || "";
    const bulkPrice   = (formData.get("bulkPrice") as string)?.trim() || "";
    const minBulkQty  = (formData.get("minBulkQty") as string)?.trim() || "";
    const tag         = (formData.get("tag") as string)?.trim() || "";
    const imageFile   = formData.get("image") as File | null;
    const imageUrlIn  = (formData.get("imageUrl") as string)?.trim() || "";

    if (!name || !category || !description) {
      return NextResponse.json(
        { error: "Name, category, and description are required." },
        { status: 400 }
      );
    }

    // Stage 1: Upload image to Cloudinary (either uploaded File OR remote imageUrl)
    let imageUrl = "";
    let cloudinaryPublicId = "";

    if (imageFile && imageFile.size > 0) {
      try {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const result = await uploadToCloudinary(buffer);
        imageUrl = result.secure_url;
        cloudinaryPublicId = result.public_id;
      } catch (cloudErr: unknown) {
        const msg = cloudErr instanceof Error ? cloudErr.message : String(cloudErr);
        console.error("Cloudinary upload failed:", msg);
        return NextResponse.json(
          { error: `Cloudinary upload failed: ${msg}` },
          { status: 500 }
        );
      }
    } else if (imageUrlIn) {
      if (!isSafePublicImageUrl(imageUrlIn)) {
        return NextResponse.json(
          { error: "Invalid image URL. Please use a public https:// image link or upload a photo." },
          { status: 400 }
        );
      }
      try {
        const imgRes = await fetch(imageUrlIn, {
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; SittingCompanyImporter/1.0)",
            Accept: "image/*",
          },
          redirect: "error",
          signal: AbortSignal.timeout(10000),
        });
        if (!imgRes.ok) {
          return NextResponse.json(
            { error: `Could not download image from URL (HTTP ${imgRes.status}). Please upload the photo directly.` },
            { status: 400 }
          );
        }
        const contentType = imgRes.headers.get("content-type") || "";
        if (!contentType.startsWith("image/")) {
          return NextResponse.json(
            { error: "The URL did not return a valid image file. Please copy the direct image address or upload a photo." },
            { status: 400 }
          );
        }
        const bytes = await imgRes.arrayBuffer();
        if (bytes.byteLength === 0 || bytes.byteLength > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: "Image from URL is empty or larger than 10MB." },
            { status: 400 }
          );
        }
        const result = await uploadToCloudinary(Buffer.from(bytes));
        imageUrl = result.secure_url;
        cloudinaryPublicId = result.public_id;
      } catch (urlErr: unknown) {
        const msg = urlErr instanceof Error ? urlErr.message : String(urlErr);
        console.error("Remote image import failed:", msg);
        return NextResponse.json(
          { error: "Could not fetch image from that URL. Please choose the photo manually." },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "Please provide a chair image (upload photo or paste image URL)." },
        { status: 400 }
      );
    }

    // Stage 2: Save to MongoDB
    const id = `${name.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim().replace(/\s+/g, "-")}-${Date.now()}`;

    const newProduct = {
      id,
      name,
      category,
      description,
      price,
      bulkPrice,
      minBulkQty,
      image: imageUrl,
      ...(tag ? { tag } : {}),
      ...(cloudinaryPublicId ? { cloudinaryPublicId } : {}),
      createdAt: new Date(),
    };

    try {
      const client = await clientPromise;
      const db = client.db("sitting_company");
      await db.collection("products").insertOne(newProduct);
    } catch (dbErr: unknown) {
      const msg = dbErr instanceof Error ? dbErr.message : String(dbErr);
      console.error("MongoDB insert failed:", msg);
      return NextResponse.json(
        { error: `MongoDB save failed: ${msg}` },
        { status: 500 }
      );
    }

    revalidateCatalog();
    return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("POST /api/upload-chair unexpected error:", msg);
    return NextResponse.json({ error: `Unexpected error: ${msg}` }, { status: 500 });
  }
}

// ─── PATCH: update product fields by id ──────────────────────────────────────
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, category, description, price, bulkPrice, minBulkQty, tag, isShowpiece } = body;

    if (!id) {
      return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("sitting_company");
    const col = db.collection("products");

    const doc = await col.findOne({ id });
    if (!doc) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    // If setting this product as showpiece, unset all other showpieces in the same category
    if (isShowpiece === true) {
      const productCategory = category?.trim() || doc.category;
      await col.updateMany(
        { category: productCategory, id: { $ne: id } },
        { $set: { isShowpiece: false } }
      );
    }

    // Build update object — only include fields that were actually sent
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const update: Record<string, any> = { updatedAt: new Date() };
    if (name        !== undefined) update.name        = name.trim();
    if (category    !== undefined) update.category    = category.trim();
    if (description !== undefined) update.description = description.trim();
    if (price       !== undefined) update.price       = price.trim();
    if (bulkPrice   !== undefined) update.bulkPrice   = String(bulkPrice).trim();
    if (minBulkQty  !== undefined) update.minBulkQty  = String(minBulkQty).trim();
    if (tag         !== undefined) update.tag         = tag;
    if (isShowpiece !== undefined) update.isShowpiece = isShowpiece;

    await col.updateOne({ id }, { $set: update });

    const updated = await col.findOne({ id });
    revalidateCatalog();
    return NextResponse.json({ success: true, product: updated });
  } catch (err) {
    console.error("PATCH /api/upload-chair error:", err);
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

// ─── DELETE: remove product by id ───────────────────────────────────────────
export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("sitting_company");
    const col = db.collection("products");

    const doc = await col.findOne({ id });
    if (!doc) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    // Delete image from Cloudinary
    if (doc.cloudinaryPublicId) {
      try {
        await cloudinary.uploader.destroy(doc.cloudinaryPublicId);
      } catch (e) {
        console.error("Cloudinary delete failed:", e);
      }
    }

    await col.deleteOne({ id });
    revalidateCatalog();
    return NextResponse.json({ success: true, deleted: id });
  } catch (err) {
    console.error("DELETE /api/upload-chair error:", err);
    return NextResponse.json({ error: "Failed to delete product." }, { status: 500 });
  }
}
