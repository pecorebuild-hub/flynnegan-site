import {
  MAX_EDGING_GAME_IMAGES,
  MIN_EDGING_GAME_IMAGES,
} from "@/lib/edging-game-rules";

export type EdgingGameInput = {
  name: string;
  description: string;
  images: string[];
  audioUrl?: string;
};

type ValidationResult = { input: EdgingGameInput } | { error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMediaUrl(value: string): boolean {
  if (!value) return true;
  if (/[\s"'<>`]/.test(value)) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseEdgingGameInput(value: unknown): ValidationResult {
  if (!isRecord(value)) return { error: "Invalid edging game data." };

  const name = typeof value.name === "string" ? value.name.trim() : "";
  const description =
    typeof value.description === "string" ? value.description.trim() : "";
  if (!name) return { error: "Name is required." };
  if (name.length > 120) {
    return { error: "Name must be 120 characters or fewer." };
  }
  if (!description) return { error: "Description is required." };
  if (description.length > 3000) {
    return { error: "Description must be 3000 characters or fewer." };
  }

  if (!Array.isArray(value.images)) {
    return { error: "Images must be a list." };
  }
  if (
    value.images.length < MIN_EDGING_GAME_IMAGES ||
    value.images.length > MAX_EDGING_GAME_IMAGES
  ) {
    return {
      error: `An edging game needs ${MIN_EDGING_GAME_IMAGES}–${MAX_EDGING_GAME_IMAGES} images.`,
    };
  }

  const images: string[] = [];
  for (const [index, rawImage] of value.images.entries()) {
    const imageUrl = typeof rawImage === "string" ? rawImage.trim() : "";
    if (!imageUrl) {
      return { error: `Image ${index + 1} is required.` };
    }
    if (imageUrl.length > 4096 || !isMediaUrl(imageUrl)) {
      return { error: `Image ${index + 1} has an invalid image URL.` };
    }
    images.push(imageUrl);
  }

  const audioUrl =
    typeof value.audioUrl === "string" ? value.audioUrl.trim() : "";
  if (audioUrl.length > 4096 || !isMediaUrl(audioUrl)) {
    return { error: "Audio URL must be a valid HTTP(S) or local URL." };
  }

  return {
    input: {
      name,
      description,
      images,
      audioUrl: audioUrl || undefined,
    },
  };
}
