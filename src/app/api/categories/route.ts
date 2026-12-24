import { NextResponse } from "next/server";
import { getLiveCategoryData } from "@/lib/catalog";

// Force dynamic rendering — always query live MongoDB counts & thumbnails
export const dynamic = "force-dynamic";

export async function GET() {
  const categoryData = await getLiveCategoryData();
  return NextResponse.json(categoryData, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
