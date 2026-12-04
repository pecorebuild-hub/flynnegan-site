import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";

export const runtime = "nodejs";
export const maxDuration = 120;

const MODEL = "black-forest-labs/flux-3-image-klein";
const MAX_REQUEST_BYTES = 4.25 * 1024 * 1024;
const MAX_REFERENCE_BYTES = 4 * 1024 * 1024;
const MAX_RESULT_BYTES = 3 * 1024 * 1024;
const MAX_OPENROUTER_RESPONSE_BYTES = 4.25 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

type OpenRouterImage = {
  url?: unknown;
  b64_json?: unknown;
  mime_type?: unknown;
  media_type?: unknown;
};

type OpenRouterInputReference = {
  type: "image_url";
  image_url: { url: string };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidImageContent(type: string, bytes: Buffer) {
  if (type === "image/png") {
    return bytes.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    );
  }
  if (type === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  return (
    type === "image/webp" &&
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  );
}

function responseError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

async function getImageDataUrl(image: OpenRouterImage): Promise<string> {
  if (typeof image.b64_json === "string" && image.b64_json.length > 0) {
    if (!/^[a-zA-Z0-9+/]+={0,2}$/.test(image.b64_json)) {
      throw new Error("OpenRouter returned invalid image data.");
    }
    const bytes = Buffer.from(image.b64_json, "base64");
    if (bytes.length > MAX_RESULT_BYTES) {
      throw new Error("The generated image exceeds the 3 MB result limit.");
    }
    const responseMimeType =
      typeof image.media_type === "string" ? image.media_type : image.mime_type;
    const mimeType =
      typeof responseMimeType === "string" && ACCEPTED_TYPES.has(responseMimeType)
        ? responseMimeType
        : "image/jpeg";
    return `data:${mimeType};base64,${image.b64_json}`;
  }

  if (typeof image.url !== "string" || image.url.length === 0) {
    throw new Error("OpenRouter returned no image data.");
  }

  const dataUrlMatch = image.url.match(
    /^data:(image\/(?:png|jpeg|webp));base64,([a-zA-Z0-9+/=]+)$/,
  );
  if (dataUrlMatch) {
    const bytes = Buffer.from(dataUrlMatch[2], "base64");
    if (bytes.length > MAX_RESULT_BYTES) {
      throw new Error("The generated image exceeds the 3 MB result limit.");
    }
    return image.url;
  }

  let url: URL;
  try {
    url = new URL(image.url);
  } catch {
    throw new Error("OpenRouter returned an invalid image URL.");
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("OpenRouter returned an unsupported image URL.");
  }

  let imageResponse: Response;
  try {
    imageResponse = await fetch(url, {
      redirect: "error",
      signal: AbortSignal.timeout(30_000),
    });
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? `Could not retrieve the generated image: ${error.message}`
        : "Could not retrieve the generated image.",
    );
  }
  if (!imageResponse.ok) {
    throw new Error(`Could not retrieve the generated image (${imageResponse.status}).`);
  }

  const mimeType = (imageResponse.headers.get("content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (!ACCEPTED_TYPES.has(mimeType)) {
    throw new Error("OpenRouter returned an unsupported image format.");
  }

  const contentLength = Number(imageResponse.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_RESULT_BYTES) {
    throw new Error("The generated image exceeds the 3 MB result limit.");
  }
  const bytes = Buffer.from(await imageResponse.arrayBuffer());
  if (bytes.length === 0 || bytes.length > MAX_RESULT_BYTES) {
    throw new Error("The generated image is empty or exceeds the 3 MB result limit.");
  }

  return `data:${mimeType};base64,${bytes.toString("base64")}`;
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return responseError("OPENROUTER_API_KEY is not configured on the server.", 503);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return responseError("Reference images must total 4 MB or less.", 413);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return responseError("Could not read the image upload. Please try again.", 400);
  }

  const prompt = formData.get("prompt");
  const aspectRatio = formData.get("aspect_ratio");
  if (typeof prompt !== "string" || !prompt.trim()) {
    return responseError("Prompt is required.", 400);
  }
  if (prompt.length > 10_000) {
    return responseError("Prompt must be 10,000 characters or fewer.", 400);
  }
  if (aspectRatio !== "16:9" && aspectRatio !== "9:16") {
    return responseError("Aspect ratio must be 16:9 or 9:16.", 400);
  }

  const uploadedValues = formData.getAll("references");
  if (
    uploadedValues.length < 1 ||
    uploadedValues.length > 2 ||
    uploadedValues.some((value) => !(value instanceof File))
  ) {
    return responseError("Upload one or two reference images.", 400);
  }

  const files = uploadedValues.filter((value): value is File => value instanceof File);
  const totalSize = files.reduce((total, file) => total + file.size, 0);
  if (totalSize > MAX_REFERENCE_BYTES) {
    return responseError("Reference images must total 4 MB or less.", 413);
  }

  const references: OpenRouterInputReference[] = [];
  for (const file of files) {
    const mimeType = file.type.toLowerCase();
    if (!ACCEPTED_TYPES.has(mimeType)) {
      return responseError("Reference images must be PNG, JPEG, or WebP.", 400);
    }
    if (file.size === 0) {
      return responseError("Reference images cannot be empty.", 400);
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    if (!isValidImageContent(mimeType, bytes)) {
      return responseError(`The uploaded file "${file.name}" is not a valid ${mimeType} image.`, 400);
    }
    references.push({
      type: "image_url",
      image_url: {
        url: `data:${mimeType};base64,${bytes.toString("base64")}`,
      },
    });
  }

  let openRouterResponse: Response;
  try {
    openRouterResponse = await fetch("https://openrouter.ai/api/v1/images", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: prompt.trim(),
        input_references: references,
        aspect_ratio: aspectRatio,
        resolution: "768",
        output_format: "jpeg",
        n: 1,
      }),
      signal: AbortSignal.timeout(90_000),
    });
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === "TimeoutError";
    return responseError(
      timedOut
        ? "Image generation timed out after 90 seconds. Please try again."
        : error instanceof Error
          ? `Could not reach OpenRouter: ${error.message}`
          : "Could not reach OpenRouter.",
      timedOut ? 504 : 502,
    );
  }

  const upstreamContentLength = Number(openRouterResponse.headers.get("content-length"));
  if (
    Number.isFinite(upstreamContentLength) &&
    upstreamContentLength > MAX_OPENROUTER_RESPONSE_BYTES
  ) {
    return responseError("OpenRouter returned an image that is too large.", 502);
  }
  const responseText = await openRouterResponse.text();
  if (Buffer.byteLength(responseText) > MAX_OPENROUTER_RESPONSE_BYTES) {
    return responseError("OpenRouter returned an image that is too large.", 502);
  }
  let payload: unknown;
  try {
    payload = JSON.parse(responseText) as unknown;
  } catch {
    return responseError("OpenRouter returned an invalid response.", 502);
  }

  if (!openRouterResponse.ok) {
    const errorValue = isRecord(payload) ? payload.error : null;
    const message =
      isRecord(errorValue) && typeof errorValue.message === "string"
        ? errorValue.message
        : `OpenRouter request failed (${openRouterResponse.status}).`;
    return responseError(`OpenRouter: ${message}`, openRouterResponse.status === 429 ? 429 : 502);
  }

  const data = isRecord(payload) ? payload.data : null;
  const image = Array.isArray(data) ? data[0] : null;
  if (!isRecord(image)) {
    return responseError("OpenRouter response did not contain an image.", 502);
  }

  try {
    const imageDataUrl = await getImageDataUrl({
      url: image.url,
      b64_json: image.b64_json,
      mime_type: image.mime_type,
      media_type: image.media_type,
    });
    const extension = imageDataUrl.startsWith("data:image/png;")
      ? "png"
      : imageDataUrl.startsWith("data:image/webp;")
        ? "webp"
        : "jpg";
    return NextResponse.json({
      image: imageDataUrl,
      fileName: `generated-image.${extension}`,
    });
  } catch (error) {
    return responseError(
      error instanceof Error ? error.message : "Could not process the generated image.",
      502,
    );
  }
}
