import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createEdgingGame, getEdgingGames } from "@/lib/content/store";
import { parseEdgingGameInput } from "@/lib/edging-game-validation";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ edgingGames: await getEdgingGames() });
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

  const parsed = parseEdgingGameInput(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const edgingGame = await createEdgingGame(parsed.input);
  return NextResponse.json({ edgingGame }, { status: 201 });
}
