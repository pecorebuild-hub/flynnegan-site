import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import {
  createCardDeck,
  getCardDecks,
} from "@/lib/content/store";
import { parseCardDeckInput } from "@/lib/card-deck-validation";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ cardDecks: await getCardDecks() });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseCardDeckInput(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const cardDeck = await createCardDeck(parsed.input);
  return NextResponse.json({ cardDeck }, { status: 201 });
}
