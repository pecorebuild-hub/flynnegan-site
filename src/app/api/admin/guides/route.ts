import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createGuide, getGuides } from "@/lib/content/store";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const guides = await getGuides();
  return NextResponse.json({ guides });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const isFree = Boolean(body.isFree);
  const actionType = body.actionType === "file" ? "file" : "link";

  const guide = await createGuide({
    title,
    coverImage: String(body.coverImage ?? "").trim(),
    description: String(body.description ?? "").trim(),
    price: isFree ? "Free" : String(body.price ?? "").trim(),
    isFree,
    actionType,
    buyUrl: actionType === "link" ? String(body.buyUrl ?? "").trim() : undefined,
    fileUrl: actionType === "file" ? String(body.fileUrl ?? "").trim() : undefined,
    fileName: actionType === "file" ? String(body.fileName ?? "").trim() : undefined,
    buttonLabel: String(body.buttonLabel ?? "").trim() || undefined,
    published: body.published !== false,
    order: typeof body.order === "number" ? body.order : undefined,
  });

  return NextResponse.json({ guide }, { status: 201 });
}
