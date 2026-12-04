import fs from "node:fs";
import path from "node:path";
import type { CardDeck } from "@/lib/types";

const ASSET_BASE_TOKEN = "__CARD_DECK_ASSET_BASE__";
const CONFIG_TOKEN = "__CARD_DECK_CONFIG__";

function resolveMediaUrl(value: string | undefined, siteOrigin: string): string {
  if (!value) return "";
  if (value.startsWith("/")) return new URL(value, siteOrigin).href;

  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Card deck media URLs must use HTTP or HTTPS.");
  }
  return url.href;
}

export function buildCardDeckHtml(cardDeck: CardDeck, requestedOrigin: string) {
  const origin = new URL(requestedOrigin).origin;
  const assetBase = `${origin}/assets/card-deck/`;
  const templatePath = path.join(
    process.cwd(),
    "source",
    "card-deck",
    "index.html",
  );
  const template = fs.readFileSync(templatePath, "utf8");
  const config = {
    id: cardDeck.id,
    name: cardDeck.name,
    description: cardDeck.description,
    cardBackUrl:
      resolveMediaUrl(cardDeck.cardBackUrl, origin) ||
      `${assetBase}card_cover.jpg`,
    audioUrl:
      resolveMediaUrl(cardDeck.audioUrl, origin) || `${assetBase}ambient.mp3`,
    cards: cardDeck.cards.map((card) => ({
      imageUrl: resolveMediaUrl(card.imageUrl, origin),
      task: card.task,
      softTask: card.softTask,
    })),
  };
  const safeConfig = JSON.stringify(config).replace(/[<>&]/g, (char) => {
    const escapes: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
    };
    return escapes[char];
  });

  return template
    .split(CONFIG_TOKEN)
    .join(safeConfig)
    .split(ASSET_BASE_TOKEN)
    .join(assetBase);
}
