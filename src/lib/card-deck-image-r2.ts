import { randomUUID } from "node:crypto";
import {
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const DEFAULT_MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const PRESIGNED_URL_EXPIRY_SECONDS = 900;

type PresignedR2Upload = {
  putUrl: string;
  publicUrl: string;
  contentType: string;
};

function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Cloudflare R2 is not configured: set ${name}.`);
  }
  return value;
}

function getPublicUrl(key: string, publicBase: string, bucket: string): string {
  const baseUrl = new URL(publicBase);
  const basePath = baseUrl.pathname.replace(/\/+$/, "");
  const keyPath = key
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  const pathSegments = basePath.split("/").filter(Boolean);
  const baseAlreadyIncludesBucket =
    pathSegments[0]?.toLowerCase() === bucket.toLowerCase();
  const isR2Dev = baseUrl.hostname.toLowerCase().endsWith(".r2.dev");
  const noBucketValue =
    process.env.DRAMANCE_R2_PUBLIC_URL_NO_BUCKET?.trim().toLowerCase();
  const noBucketInPath = ["1", "true", "yes"].includes(noBucketValue || "");
  const includeBucket =
    !isR2Dev &&
    !noBucketInPath &&
    !baseAlreadyIncludesBucket;

  baseUrl.pathname = [
    basePath,
    includeBucket ? encodeURIComponent(bucket) : "",
    keyPath,
  ]
    .filter(Boolean)
    .join("/");
  return baseUrl.toString();
}

const ALLOWED_CONTENT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/heic",
  "image/heif",
]);

export async function createCardDeckImageUpload(
  fileName: string,
  contentType: string,
): Promise<PresignedR2Upload> {
  const bucket = getRequiredEnv("DRAMANCE_R2_BUCKET");
  const accountId =
    process.env.DRAMANCE_R2_ACCOUNT_ID?.trim() ||
    process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const endpoint =
    process.env.DRAMANCE_R2_ENDPOINT?.trim() ||
    (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "");
  if (!endpoint) {
    throw new Error(
      "Cloudflare R2 is not configured: set DRAMANCE_R2_ENDPOINT or DRAMANCE_R2_ACCOUNT_ID.",
    );
  }
  const accessKeyId = getRequiredEnv("DRAMANCE_R2_ACCESS_KEY_ID");
  const secretAccessKey = getRequiredEnv("DRAMANCE_R2_SECRET_ACCESS_KEY");
  const publicBase = getRequiredEnv("DRAMANCE_R2_PUBLIC_BASE_URL");
  const region = process.env.DRAMANCE_R2_REGION?.trim() || "auto";
  const publicBaseUrl = new URL(publicBase);
  const endpointUrl = new URL(endpoint);
  const forcePathStyleValue =
    process.env.DRAMANCE_R2_FORCE_PATH_STYLE?.trim().toLowerCase();
  const forcePathStyle = !["0", "false", "no"].includes(
    forcePathStyleValue || "",
  );

  if (publicBaseUrl.protocol !== "https:" || endpointUrl.protocol !== "https:") {
    throw new Error("Cloudflare R2 endpoint and public URL must use HTTPS.");
  }
  if (endpointUrl.pathname !== "/" && endpointUrl.pathname !== "") {
    throw new Error(
      "DRAMANCE_R2_ENDPOINT must be the account endpoint without a bucket path.",
    );
  }

  const maxBytes = Number(
    process.env.CARD_DECK_IMAGE_MAX_BYTES || DEFAULT_MAX_UPLOAD_BYTES,
  );
  if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
    throw new Error("CARD_DECK_IMAGE_MAX_BYTES must be a positive integer.");
  }

  if (!ALLOWED_CONTENT_TYPES.has(contentType.toLowerCase())) {
    throw new Error(
      `Unsupported image type: ${contentType}. Allowed: ${[...ALLOWED_CONTENT_TYPES].join(", ")}`,
    );
  }

  const keyName = fileName
    .replace(/[\\/]/g, "_")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(-120);
  if (!keyName) {
    throw new Error("A valid image file name is required.");
  }

  const key = `card-decks/images/${Date.now()}-${randomUUID()}-${keyName}`;
  const client = new S3Client({
    region,
    endpoint: endpointUrl.origin,
    forcePathStyle,
    credentials: { accessKeyId, secretAccessKey },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
  const putUrl = await getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
    }),
    {
      expiresIn: PRESIGNED_URL_EXPIRY_SECONDS,
      unhoistableHeaders: new Set([
        "x-amz-checksum-crc32",
        "x-amz-checksum-sha256",
        "x-amz-sdk-checksum-algorithm",
      ]),
    },
  );

  return {
    putUrl,
    publicUrl: getPublicUrl(key, publicBase, bucket),
    contentType,
  };
}

export function getCardDeckImageMaxBytes(): number {
  const maxBytes = Number(
    process.env.CARD_DECK_IMAGE_MAX_BYTES || DEFAULT_MAX_UPLOAD_BYTES,
  );
  if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
    throw new Error("CARD_DECK_IMAGE_MAX_BYTES must be a positive integer.");
  }
  return maxBytes;
}
