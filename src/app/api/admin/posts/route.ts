import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createPost, getPosts } from "@/lib/content/store";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const posts = await getPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  try {
    const post = await createPost({
      title,
      slug: String(body.slug ?? "").trim() || undefined,
      body: String(body.body ?? ""),
      coverImage: String(body.coverImage ?? "").trim() || null,
      buttonLabel: String(body.buttonLabel ?? "").trim() || null,
      buttonUrl: String(body.buttonUrl ?? "").trim() || null,
      published: body.published !== false,
    });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed" },
      { status: 400 },
    );
  }
}
