import { NextRequest, NextResponse } from "next/server";
import { partsPage } from "@/lib/catalog";
import { PARTS_STOREFRONT_ENABLED, PARTS_PAUSED_MESSAGE } from "@/lib/storefront-availability";
export async function GET(request: NextRequest) {
  if (!PARTS_STOREFRONT_ENABLED) return NextResponse.json({ error: PARTS_PAUSED_MESSAGE }, { status: 503, headers: { "Cache-Control": "no-store" } });
  try { return NextResponse.json(await partsPage(request.nextUrl.searchParams)); }
  catch (error) {
    console.error("Parts catalog error:", error);
    return NextResponse.json({ error: "Unable to load parts. Please try again." }, { status: 503 });
  }
}
