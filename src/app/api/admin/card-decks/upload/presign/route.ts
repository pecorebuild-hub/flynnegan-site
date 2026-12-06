import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createCardDeckUpload } from "@/lib/card-deck-upload-r2";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  }

  const { fileName, contentType, size } = body as {
    fileName?: unknown;
    contentType?: unknown;
    size?: unknown;
  };
  if (
    typeof fileName !== "string" ||
    !fileName.trim() ||
    typeof contentType !== "string" ||
    !/^image\/[a-z0-9][a-z0-9.+-]*$/i.test(contentType.trim()) &&
    !/^audio\/[a-z0-9][a-z0-9.+-]*$/i.test(contentType.trim())
  ) {
    return NextResponse.json(
      { error: "A file name and valid image or audio content type are required." },
      { status: 400 },
    );
  }
  if (
    typeof size !== "number" ||
    !Number.isSafeInteger(size) ||
    size <= 0
  ) {
    return NextResponse.json(
      { error: "A valid file size is required." },
      { status: 400 },
    );
  }

  try {
    const maxBytes = 20 * 1024 * 1024; // 20 MB
    if (size > maxBytes) {
      return NextResponse.json(
        { error: "File exceeds the 20 MB upload limit." },
        { status: 413 },
      );
    }

    const upload = await createCardDeckUpload(
      fileName.trim(),
      contentType.trim(),
    );
    return NextResponse.json(upload);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not create a Cloudflare R2 upload URL.";
    console.error("[card-deck-upload] Presigning failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
