import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createRitual, getRituals } from "@/lib/content/store";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rituals = await getRituals();
  return NextResponse.json({ rituals });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const ritual = await createRitual({
    title,
    subtitle: String(body.subtitle ?? "").trim() || undefined,
    aboutIntro: String(body.aboutIntro ?? "").trim() || undefined,
    aboutBackground: String(body.aboutBackground ?? "").trim() || undefined,
    affirmation: String(body.affirmation ?? "").trim() || undefined,
    safetyRules: Array.isArray(body.safetyRules)
      ? body.safetyRules.map((r: unknown) => String(r).trim()).filter(Boolean)
      : [],
    cards: Array.isArray(body.cards) ? body.cards : [],
    videoFile: String(body.videoFile ?? "").trim(),
    downloads: Array.isArray(body.downloads) ? body.downloads : [],
    kit: Array.isArray(body.kit) ? body.kit : [],
    links: {
      website: String(body.links?.website ?? "https://gayart.studio").trim(),
      fetlife: String(
        body.links?.fetlife ?? "https://fetlife.com/Maitre_Flynn",
      ).trim(),
      fetlifeQr: String(body.links?.fetlifeQr ?? "/assets/fetlife-qr.jpg").trim(),
      quiz: String(
        body.links?.quiz ?? "https://www.gayart.studio/archetype",
      ).trim(),
      taskWheel: String(body.links?.taskWheel ?? "#").trim(),
      donate: String(
        body.links?.donate ?? "https://throne.com/flynnegan",
      ).trim(),
    },
  });

  return NextResponse.json({ ritual }, { status: 201 });
}
