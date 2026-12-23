import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { deletePost, updatePost } from "@/lib/content/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const body = await request.json();

  const updated = await updatePost(Number(id), {
    ...(body.title !== undefined
      ? { title: String(body.title).trim() }
      : {}),
    ...(body.slug !== undefined ? { slug: String(body.slug).trim() } : {}),
    ...(body.body !== undefined ? { body: String(body.body) } : {}),
    ...(body.coverImage !== undefined
      ? { coverImage: String(body.coverImage).trim() || null }
      : {}),
    ...(body.buttonLabel !== undefined
      ? { buttonLabel: String(body.buttonLabel).trim() || null }
      : {}),
    ...(body.buttonUrl !== undefined
      ? { buttonUrl: String(body.buttonUrl).trim() || null }
      : {}),
    ...(typeof body.published === "boolean"
      ? { published: body.published }
      : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  return NextResponse.json({ post: updated });
}

export async function DELETE(_request: Request, context: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  const ok = await deletePost(Number(id));
  if (!ok) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
