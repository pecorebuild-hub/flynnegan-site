import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { deleteEdgingGame, updateEdgingGame } from "@/lib/content/store";
import { parseEdgingGameInput } from "@/lib/edging-game-validation";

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

  const parsed = parseEdgingGameInput(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { id } = await context.params;
  const edgingGame = await updateEdgingGame(id, parsed.input);
  if (!edgingGame) {
    return NextResponse.json({ error: "Edging game not found." }, { status: 404 });
  }
  return NextResponse.json({ edgingGame });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await context.params;
  if (!(await deleteEdgingGame(id))) {
    return NextResponse.json({ error: "Edging game not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
