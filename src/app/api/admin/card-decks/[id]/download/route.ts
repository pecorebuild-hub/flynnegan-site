import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { getCardDeckById } from "@/lib/content/store";
import { buildCardDeckHtml } from "@/lib/card-deck-template";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const cardDeck = await getCardDeckById(id);
  if (!cardDeck) {
    return NextResponse.json({ error: "Card deck not found." }, { status: 404 });
  }

  const siteOrigin =
    process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const html = buildCardDeckHtml(cardDeck, siteOrigin);
  const safeSlug = cardDeck.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeSlug || "card-deck"}.html"`,
    },
  });
}
