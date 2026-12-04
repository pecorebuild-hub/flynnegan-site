import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import {
  deleteCardDeck,
  updateCardDeck,
} from "@/lib/content/store";
import { parseCardDeckInput } from "@/lib/card-deck-validation";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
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

  const { id } = await context.params;
  const cardDeck = await updateCardDeck(id, parsed.input);
  if (!cardDeck) {
    return NextResponse.json({ error: "Card deck not found." }, { status: 404 });
  }
  return NextResponse.json({ cardDeck });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  if (!(await deleteCardDeck(id))) {
    return NextResponse.json({ error: "Card deck not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
