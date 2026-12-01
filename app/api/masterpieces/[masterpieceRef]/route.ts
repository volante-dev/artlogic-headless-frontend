import { NextResponse, type NextRequest } from "next/server";
import { loadMasterpiece } from "@/lib/masterpieces/server";
import { PublicApiError, privateHeaders } from "@/lib/api/client";
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ masterpieceRef: string }> },
) {
  try {
    const { masterpieceRef } = await params,
      locale = request.nextUrl.searchParams.get("locale");
    if (!locale || request.nextUrl.searchParams.size !== 1)
      throw new PublicApiError(400, "invalid_request");
    return NextResponse.json(await loadMasterpiece(masterpieceRef, locale), {
      headers: privateHeaders,
    });
  } catch (error) {
    const status = error instanceof PublicApiError ? error.status : 503;
    return NextResponse.json(
      { error: { code: status === 404 ? "not_found" : "service_unavailable" } },
      { status, headers: privateHeaders },
    );
  }
}
