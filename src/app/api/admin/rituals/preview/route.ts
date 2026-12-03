import { NextResponse } from "next/server";
import { buildRitualHtml } from "@/lib/ritual-template";

export async function GET() {
  const html = buildRitualHtml({
    title: "Rite I: Stripping the Armor",
    subtitle: "Surrender begins by letting go of hardness.",
    aboutBackground: "",
    aboutIntro:
      "Tonight is not about endurance or performance. Step across the threshold, silence every notification, and allow the written structure to hold your attention.",
    affirmation:
      "I release the weight of constant control. Within this quiet sanctuary, stillness is my obedience.",
    safetyRules: [
      "Zero self-bondage or breath restriction when practicing alone.",
      "Set a soft timer (25–45 minutes) before entering ritual headspace.",
      "Close with water, warmth, and three minutes of quiet grounding.",
    ],
    cards: [
      { tabName: "Preparation", image: "https://placehold.co/540x960/0b0b0f/a89f91?text=Preparation+9:16" },
      { tabName: "Posture & Seal", image: "https://placehold.co/540x960/0b0b0f/a89f91?text=Posture+%26+Seal+9:16" },
    ],
    videoFile: "",
    downloads: [
      { label: "The Daily Canon — Self-Care Ledger (PDF)", file: "#daily-canon" },
      { label: "Printable Ritual Cards (PDF)", file: "#cards-print" },
      { label: "Audio-Only Track (MP3)", file: "#audio-track" },
    ],
    kit: [
      {
        title: "The Sanctuary & Stillness Kit",
        note: "Curated Amazon artifacts for nocturnal ritual",
        url: "https://www.amazon.com",
      },
    ],
    links: {
      website: "https://gayart.studio",
      fetlife: "https://fetlife.com/Maitre_Flynn",
      fetlifeQr: "/assets/fetlife-qr.jpg",
      quizUrl: "https://www.gayart.studio/archetype",
      taskWheelUrl: "#",
      donateUrl: "https://throne.com/flynnegan",
    },
  });

  return new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
