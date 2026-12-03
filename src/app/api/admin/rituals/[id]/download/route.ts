import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { getRitualById } from "@/lib/content/store";
import { buildRitualHtml } from "@/lib/ritual-template";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const ritual = await getRitualById(id);
  if (!ritual) {
    return NextResponse.json({ error: "Ritual not found" }, { status: 404 });
  }

  const html = buildRitualHtml(ritual);
  const safeSlug = ritual.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeSlug || "ritual"}-index.html"`,
    },
  });
}
