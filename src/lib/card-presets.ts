export type CardListItem = {
  lead: string;
  text: string;
  icon: "flame" | "water" | "ribbon" | "sound" | "shield" | "aftercare";
};

export type CardSection = {
  heading?: string;
  items: CardListItem[];
};

export type CardPreset = {
  id: string;
  name: string;
  title: string;
  background: string;
  logoTop: string;
  logoBottom: string;
  showFrame: boolean;
  sections: CardSection[];
};

export const CARD_ASSETS = {
  backgroundExample: "/cards/Gemini_Generated_Image_9n0y959n0y959n0y.jpg",
  logos: [
    { id: "sign1", label: "Sign 1 (seal)", src: "/cards/sign1.svg" },
    { id: "sign2", label: "Sign 2", src: "/cards/sign2.svg" },
    { id: "sign3", label: "Sign 3", src: "/cards/sign3.svg" },
  ],
} as const;

export const PREPARE_CANDLE_CARD: CardPreset = {
  id: "prepare-candle",
  name: "Prepare Before Lighting the Candle",
  title: "Prepare Before Lighting the Candle (3 Minutes)",
  background: CARD_ASSETS.backgroundExample,
  logoTop: "/cards/sign1.svg",
  logoBottom: "/cards/sign3.svg",
  showFrame: true,
  sections: [
    {
      items: [
        {
          icon: "flame",
          lead: "Light",
          text: "Turn off overhead lights; leave only one candle or a dim directional lamp.",
        },
        {
          icon: "water",
          lead: "Grounding",
          text: "Place one full glass of cool water within arm's reach.",
        },
        {
          icon: "ribbon",
          lead: "Tactile Anchor",
          text: "Set out one soft cue from your Sanctuary Kit (unscented oil, silk ribbon, or sleep mask).",
        },
        {
          icon: "sound",
          lead: "Sound",
          text: "Put on headphones, queue the Rite I Audio Track on single-play, and silence all notifications.",
        },
      ],
    },
    {
      heading: "Solitary Safety Rules",
      items: [
        {
          icon: "shield",
          lead: "Zero Physical Risk",
          text: "Never use locks, tight neck restraints, or anything restricting airflow or circulation when practicing alone. Every posture must allow effortless exit in one second.",
        },
        {
          icon: "aftercare",
          lead: "Exit & Aftercare",
          text: "When the final chime sounds, blow out the candle, drink the full glass of cool water, and sit wrapped in warmth for 5 minutes before touching a screen.",
        },
      ],
    },
  ],
};
