import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import {
  createRitualVideoUpload,
  getRitualVideoMaxBytes,
} from "@/lib/ritual-video-r2";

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
    !/^video\/[a-z0-9][a-z0-9.+-]*$/i.test(contentType.trim()) ||
    typeof size !== "number" ||
    !Number.isSafeInteger(size) ||
    size <= 0
  ) {
    return NextResponse.json(
      { error: "A video file name, video content type, and valid size are required." },
      { status: 400 },
    );
  }

  try {
    const maxBytes = getRitualVideoMaxBytes();
    if (size > maxBytes) {
      return NextResponse.json(
        {
          error: `Video exceeds the ${Math.floor(maxBytes / (1024 * 1024))} MB upload limit.`,
        },
        { status: 413 },
      );
    }

    const upload = await createRitualVideoUpload(
      fileName.trim(),
      contentType.trim(),
    );
    return NextResponse.json(upload);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not create a Cloudflare R2 upload URL.";
    console.error("[ritual-video-upload] Presigning failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
