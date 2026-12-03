import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { deleteGuide, updateGuide } from "@/lib/content/store";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const body = await request.json();

  const isFree = typeof body.isFree === "boolean" ? body.isFree : undefined;
  const actionType =
    body.actionType === "file" || body.actionType === "link"
      ? body.actionType
      : undefined;

  const updated = await updateGuide(id, {
    ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
    ...(body.coverImage !== undefined
      ? { coverImage: String(body.coverImage).trim() }
      : {}),
    ...(body.description !== undefined
      ? { description: String(body.description).trim() }
      : {}),
    ...(isFree !== undefined ? { isFree } : {}),
    ...(isFree === true
      ? { price: "Free" }
      : body.price !== undefined
        ? { price: String(body.price).trim() }
        : {}),
    ...(actionType !== undefined ? { actionType } : {}),
    ...(body.buyUrl !== undefined ? { buyUrl: String(body.buyUrl).trim() } : {}),
    ...(body.fileUrl !== undefined ? { fileUrl: String(body.fileUrl).trim() } : {}),
    ...(body.fileName !== undefined
      ? { fileName: String(body.fileName).trim() }
      : {}),
    ...(body.buttonLabel !== undefined
      ? { buttonLabel: String(body.buttonLabel).trim() || undefined }
      : {}),
    ...(typeof body.published === "boolean"
      ? { published: body.published }
      : {}),
    ...(typeof body.order === "number" ? { order: body.order } : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Guide not found" }, { status: 404 });
  }

  return NextResponse.json({ guide: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const ok = await deleteGuide(id);
  if (!ok) {
    return NextResponse.json({ error: "Guide not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
