import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { deleteRitual, updateRitual } from "@/lib/content/store";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const body = await request.json();

  const updated = await updateRitual(id, {
    ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
    ...(body.subtitle !== undefined
      ? { subtitle: String(body.subtitle).trim() || undefined }
      : {}),
    ...(body.aboutIntro !== undefined
      ? { aboutIntro: String(body.aboutIntro).trim() || undefined }
      : {}),
    ...(body.aboutBackground !== undefined
      ? { aboutBackground: String(body.aboutBackground).trim() || undefined }
      : {}),
    ...(body.affirmation !== undefined
      ? { affirmation: String(body.affirmation).trim() || undefined }
      : {}),
    ...(Array.isArray(body.safetyRules)
      ? {
          safetyRules: body.safetyRules
            .map((r: unknown) => String(r).trim())
            .filter(Boolean),
        }
      : {}),
    ...(Array.isArray(body.cards) ? { cards: body.cards } : {}),
    ...(body.videoFile !== undefined
      ? { videoFile: String(body.videoFile).trim() }
      : {}),
    ...(Array.isArray(body.downloads) ? { downloads: body.downloads } : {}),
    ...(Array.isArray(body.kit) ? { kit: body.kit } : {}),
    ...(body.links !== undefined ? { links: body.links } : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Ritual not found" }, { status: 404 });
  }

  return NextResponse.json({ ritual: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const ok = await deleteRitual(id);
  if (!ok) {
    return NextResponse.json({ error: "Ritual not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
