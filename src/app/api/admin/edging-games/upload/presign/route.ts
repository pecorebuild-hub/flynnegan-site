import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createEdgingGameUpload } from "@/lib/edging-game-upload-r2";

export const runtime = "nodejs";

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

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
  if (typeof fileName !== "string" || !fileName.trim()) {
    return NextResponse.json(
      { error: "A file name is required." },
      { status: 400 },
    );
  }
  if (typeof contentType !== "string") {
    return NextResponse.json(
      { error: "A valid image or audio content type is required." },
      { status: 400 },
    );
  }
  const normalizedType = contentType.trim();
  const isImage = /^image\/[a-z0-9][a-z0-9.+-]*$/i.test(normalizedType);
  const isAudio = /^audio\/[a-z0-9][a-z0-9.+-]*$/i.test(normalizedType);
  if (!isImage && !isAudio) {
    return NextResponse.json(
      { error: "A file name and valid image or audio content type are required." },
      { status: 400 },
    );
  }
  if (typeof size !== "number" || !Number.isSafeInteger(size) || size <= 0) {
    return NextResponse.json(
      { error: "A valid file size is required." },
      { status: 400 },
    );
  }
  if (size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 20 MB upload limit." },
      { status: 413 },
    );
  }

  try {
    const upload = await createEdgingGameUpload(fileName.trim(), normalizedType);
    return NextResponse.json(upload);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not create a Cloudflare R2 upload URL.";
    console.error("[edging-game-upload] Presigning failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
