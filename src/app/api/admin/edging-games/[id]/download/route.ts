import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { getEdgingGameById } from "@/lib/content/store";
import { buildEdgingGameHtml } from "@/lib/edging-game-template";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const edgingGame = await getEdgingGameById(id);
  if (!edgingGame) {
    return NextResponse.json({ error: "Edging game not found." }, { status: 404 });
  }

  const siteOrigin =
    process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const html = buildEdgingGameHtml(edgingGame, siteOrigin);
  const safeSlug = edgingGame.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeSlug || "edging-game"}.html"`,
    },
  });
}
