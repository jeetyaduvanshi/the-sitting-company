import { getMongoClientPromise } from "@/lib/mongodb";

export interface LiveCategoryInfo {
  count: number;
  showpieceImage: string | null;
}

export interface SerializedProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  bulkPrice?: string;
  minBulkQty?: string;
  image: string;
  tag?: string;
  isShowpiece?: boolean;
}

// Keep last-known-good catalog data in memory per serverless instance so a
// transient MongoDB Atlas blip never flashes "Coming Soon" to visitors.
const globalCache = global as typeof globalThis & {
  _tscLastCategoryData?: Record<string, LiveCategoryInfo>;
};

export function invalidateCatalogMemoryCache(): void {
  globalCache._tscLastCategoryData = undefined;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Adds Cloudinary auto format/quality transforms so origin downloads
 * are fast and crisp for both Next.js Image optimization and users.
 */
export function optimizeImageUrl(url: string | null | undefined): string {
  if (!url || typeof url !== "string") return "";
  if (
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("/image/upload/f_auto") &&
    !url.includes("/image/upload/q_auto")
  ) {
    return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1200/");
  }
  return url;
}

function serializeProduct(doc: Record<string, unknown>): SerializedProduct {
  return {
    id: String(doc.id ?? doc._id ?? ""),
    name: String(doc.name ?? ""),
    category: String(doc.category ?? ""),
    description: String(doc.description ?? ""),
    price: doc.price ? String(doc.price) : undefined,
    bulkPrice: doc.bulkPrice ? String(doc.bulkPrice) : undefined,
    minBulkQty: doc.minBulkQty ? String(doc.minBulkQty) : undefined,
    image: optimizeImageUrl(doc.image as string),
    tag: doc.tag ? String(doc.tag) : undefined,
    isShowpiece: Boolean(doc.isShowpiece),
  };
}

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn("MongoDB query failed once, retrying...", err);
    return await fn();
  }
}

/**
 * Fetches live product counts and showpiece image for every category
 * in a SINGLE MongoDB aggregation round trip (with retry + fallback cache).
 */
export async function getLiveCategoryData(): Promise<Record<string, LiveCategoryInfo>> {
  try {
    const categoryData = await withRetry(async () => {
      const client = await getMongoClientPromise();
      const db = client.db("sitting_company");
      const col = db.collection("products");

      const results = await col
        .aggregate([
          { $sort: { isShowpiece: -1, createdAt: -1 } },
          {
            $group: {
              _id: "$category",
              count: { $sum: 1 },
              showpieceImage: { $first: "$image" },
            },
          },
        ])
        .toArray();

      const map: Record<string, LiveCategoryInfo> = {};
      for (const r of results) {
        if (!r._id) continue;
        map[String(r._id)] = {
          count: Number(r.count) || 0,
          showpieceImage: r.showpieceImage
            ? optimizeImageUrl(String(r.showpieceImage))
            : null,
        };
      }
      return map;
    });

    if (Object.keys(categoryData).length > 0) {
      globalCache._tscLastCategoryData = categoryData;
    }
    return categoryData;
  } catch (err) {
    console.error("getLiveCategoryData error:", err);
    return globalCache._tscLastCategoryData ?? {};
  }
}

/**
 * Fetches all live products for a given category (case-insensitive).
 */
export async function getProductsByCategory(
  categoryName: string
): Promise<SerializedProduct[]> {
  try {
    return await withRetry(async () => {
      const client = await getMongoClientPromise();
      const db = client.db("sitting_company");
      const col = db.collection("products");

      const docs = await col
        .find({
          category: { $regex: new RegExp(`^${escapeRegExp(categoryName)}$`, "i") },
        })
        .sort({ isShowpiece: -1, createdAt: -1 })
        .project({
          id: 1,
          name: 1,
          category: 1,
          description: 1,
          price: 1,
          bulkPrice: 1,
          minBulkQty: 1,
          image: 1,
          tag: 1,
          isShowpiece: 1,
        })
        .toArray();

      return docs.map((d) => serializeProduct(d as unknown as Record<string, unknown>));
    });
  } catch (err) {
    console.error("getProductsByCategory error:", err);
    return [];
  }
}

/**
 * Fetches all live products across all categories.
 */
export async function getAllProducts(): Promise<SerializedProduct[]> {
  try {
    return await withRetry(async () => {
      const client = await getMongoClientPromise();
      const db = client.db("sitting_company");
      const col = db.collection("products");

      const docs = await col
        .find({})
        .sort({ isShowpiece: -1, createdAt: -1 })
        .project({
          id: 1,
          name: 1,
          category: 1,
          description: 1,
          price: 1,
          bulkPrice: 1,
          minBulkQty: 1,
          image: 1,
          tag: 1,
          isShowpiece: 1,
        })
        .toArray();

      return docs.map((d) => serializeProduct(d as unknown as Record<string, unknown>));
    });
  } catch (err) {
    console.error("getAllProducts error:", err);
    return [];
  }
}
