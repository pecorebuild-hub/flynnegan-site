import {
  MAX_CARD_DECK_CARDS,
  MIN_CARD_DECK_CARDS,
} from "@/lib/card-deck-rules";
import type { CardDeckCard } from "@/lib/types";

export type CardDeckInput = {
  name: string;
  description: string;
  cards: CardDeckCard[];
  cardBackUrl?: string;
  audioUrl?: string;
};

type ValidationResult =
  | { input: CardDeckInput }
  | { error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMediaUrl(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseCardDeckInput(value: unknown): ValidationResult {
  if (!isRecord(value)) return { error: "Invalid card deck data." };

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

  if (!Array.isArray(value.cards)) {
    return { error: "Cards must be a list." };
  }
  if (
    value.cards.length < MIN_CARD_DECK_CARDS ||
    value.cards.length > MAX_CARD_DECK_CARDS
  ) {
    return {
      error: `A card deck must contain ${MIN_CARD_DECK_CARDS}–${MAX_CARD_DECK_CARDS} cards.`,
    };
  }

  const cards: CardDeckCard[] = [];
  for (const [index, rawCard] of value.cards.entries()) {
    if (!isRecord(rawCard)) {
      return { error: `Card ${index + 1} is invalid.` };
    }

    const imageUrl =
      typeof rawCard.imageUrl === "string" ? rawCard.imageUrl.trim() : "";
    const task = typeof rawCard.task === "string" ? rawCard.task.trim() : "";
    const softTask =
      typeof rawCard.softTask === "string" ? rawCard.softTask.trim() : "";
    if (!imageUrl || !task || !softTask) {
      return {
        error: `Card ${index + 1} needs an image, a task, and a softened task.`,
      };
    }
    if (
      imageUrl.length > 4096 ||
      task.length > 5000 ||
      softTask.length > 5000
    ) {
      return { error: `Card ${index + 1} contains a field that is too long.` };
    }
    if (!isMediaUrl(imageUrl)) {
      return { error: `Card ${index + 1} has an invalid image URL.` };
    }

    cards.push({ imageUrl, task, softTask });
  }

  const cardBackUrl =
    typeof value.cardBackUrl === "string" ? value.cardBackUrl.trim() : "";
  const audioUrl =
    typeof value.audioUrl === "string" ? value.audioUrl.trim() : "";
  if (cardBackUrl.length > 4096 || !isMediaUrl(cardBackUrl)) {
    return { error: "Card back URL must be a valid HTTP(S) or local URL." };
  }
  if (audioUrl.length > 4096 || !isMediaUrl(audioUrl)) {
    return { error: "Audio URL must be a valid HTTP(S) or local URL." };
  }

  return {
    input: {
      name,
      description,
      cards,
      cardBackUrl: cardBackUrl || undefined,
      audioUrl: audioUrl || undefined,
    },
  };
}
