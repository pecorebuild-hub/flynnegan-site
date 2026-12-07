import fs from "node:fs";
import path from "node:path";
import type { EdgingGame } from "@/lib/types";

const NAME_TOKEN = "__EDGING_GAME_NAME__";
const AUDIO_TOKEN = "__EDGING_AUDIO_URL__";
const DESCRIPTION_TOKEN = "__EDGING_GAME_DESCRIPTION_HTML__";
const IMAGES_TOKEN = "__EDGING_GAME_IMAGES__";

function resolveMediaUrl(value: string | undefined, siteOrigin: string): string {
  if (!value) return "";
  if (value.startsWith("/") && !value.startsWith("//")) {
    return new URL(value, siteOrigin).href;
  }

  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Edging game media URLs must use HTTP or HTTPS.");
  }
  return url.href;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeForScript(value: string): string {
  return value.replace(/[<>&]/g, (char) => {
    const escapes: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
    };
    return escapes[char];
  });
}

function replaceToken(
  source: string,
  token: string,
  value: string,
  expectedCount: number,
): string {
  const parts = source.split(token);
  if (parts.length - 1 !== expectedCount) {
    throw new Error(
      `Edging game template has ${parts.length - 1} ${token} markers.`,
    );
  }
  return parts.join(value);
}

function descriptionToHtml(description: string): string {
  return description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("\n        ");
}

export function buildEdgingGameHtml(game: EdgingGame, requestedOrigin: string) {
  const origin = new URL(requestedOrigin).origin;
  const templatePath = path.join(
    process.cwd(),
    "source",
    "edging-game",
    "index.html",
  );
  const template = fs.readFileSync(templatePath, "utf8");
  const images = game.images.map((imageUrl, index) => ({
    id: `img-${index + 1}`,
    title: `Image ${index + 1}`,
    src: resolveMediaUrl(imageUrl, origin),
  }));
  const html = replaceToken(
    replaceToken(
      replaceToken(
        replaceToken(
          template,
          IMAGES_TOKEN,
          escapeForScript(JSON.stringify(images)),
          1,
        ),
        AUDIO_TOKEN,
        escapeForScript(JSON.stringify(resolveMediaUrl(game.audioUrl, origin))),
        1,
      ),
      NAME_TOKEN,
      escapeHtml(game.name),
      2,
    ),
    DESCRIPTION_TOKEN,
    descriptionToHtml(game.description),
    1,
  );

  if (html.includes("__EDGING_")) {
    throw new Error("Edging game template was not fully filled.");
  }
  return html;
}
