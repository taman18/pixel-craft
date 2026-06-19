import { NextResponse } from "next/server";
import { PORTFOLIO_ITEMS } from "@/lib/data";

/**
 * GET /api/portfolio
 * Returns all portfolio items.
 * In production: fetch from MongoDB with optional ?category= filter.
 */
export async function GET() {
  // In production: const items = await db.collection("portfolio").find({}).toArray()
  return NextResponse.json(PORTFOLIO_ITEMS, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
