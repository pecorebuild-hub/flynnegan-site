export type QuizLetter = "A" | "B" | "C" | "D";

export type QuizArtworkRef = {
  workSlug: string;
  /** Index into work.images; defaults to 0. */
  imageIndex?: number;
  /** Optional caption override; otherwise work title + series. */
  caption?: string;
};

export type QuizOption = {
  letter: QuizLetter;
  text: string;
  artwork: QuizArtworkRef;
};

export type QuizQuestion = {
  id: number;
  prompt: string;
  options: QuizOption[];
};

export type QuizResultId =
  | "nocturnal-muse"
  | "ritual-devotee"
  | "velvet-canvas"
  | "cerebral-surrender";

export type QuizResult = {
  id: QuizResultId;
  letter: QuizLetter;
  title: string;
  archetype: string;
  cta: string;
  artwork: QuizArtworkRef;
  ctaLinks?: { label: string; href: string }[];
};

export const QUIZ_META = {
  path: "/archetype",
  metaTitle:
    "What Kind of Muse Are You? — Aesthetic & Psychological Submission Quiz",
  metaDescription:
    "Discover your submissive archetype through dark decadence, ritual psychology, and aesthetic devotion. A non-traditional BDSM personality test.",
  keywords: [
    "what kind of submissive am I quiz",
    "psychological BDSM test",
    "aesthetic BDSM archetypes",
    "submissive archetype quiz",
    "muse personality quiz",
  ],
  headline: "What Kind of Muse Are You?",
  intro:
    "Traditional kink tests sort you into rigid mechanical roles. This 7-question study explores the psychological, aesthetic, and spiritual architecture of how you surrender.",
} as const;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt: "What disarms your defenses fastest in the presence of authority?",
    options: [
      {
        letter: "A",
        text: "Quiet, unhurried perception—feeling seen through without a word being raised.",
        artwork: { workSlug: "in-the-night" },
      },
      {
        letter: "B",
        text: "Structure and ritual—knowing every gesture and moment has an intentional place.",
        artwork: { workSlug: "chrysanthemum" },
      },
      {
        letter: "C",
        text: "Aesthetic transformation—being styled, dressed, or positioned according to someone else's vision.",
        artwork: { workSlug: "pink-1" },
      },
      {
        letter: "D",
        text: "Intellectual precision—sharp wit, subtle rules, and psychological checkmate.",
        artwork: { workSlug: "the-master-s-gaze" },
      },
    ],
  },
  {
    id: 2,
    prompt: "Which environment feels most intoxicating to your imagination?",
    options: [
      {
        letter: "A",
        text: "A candlelit studio filled with dark paintings, velvet shadows, and silence.",
        artwork: { workSlug: "in-the-moonlight" },
      },
      {
        letter: "B",
        text: "A timeless sanctuary where bell-chimes, posture, and breath mark the hours.",
        artwork: { workSlug: "stained-glass" },
      },
      {
        letter: "C",
        text: "A dressing room or gallery where you are curated into a living work of art.",
        artwork: { workSlug: "the-two" },
      },
      {
        letter: "D",
        text: "A midnight study lined with philosophy books, locked journals, and remote commands.",
        artwork: { workSlug: "pale-forest-triptych" },
      },
    ],
  },
  {
    id: 3,
    prompt: "When you crave submission, what are you actually trying to escape?",
    options: [
      {
        letter: "A",
        text: "Emotional isolation—wanting your inner depth to finally be witnessed and held.",
        artwork: { workSlug: "in-the-night-2" },
      },
      {
        letter: "B",
        text: "Mental noise—wanting to stop making decisions and rest inside pure discipline.",
        artwork: { workSlug: "plaque-1" },
      },
      {
        letter: "C",
        text: "Your everyday social mask—wanting to shed your mundane identity and become something rare.",
        artwork: { workSlug: "pink-2" },
      },
      {
        letter: "D",
        text: "Overthinking—wanting a sharper mind to take the wheel and quiet your doubts.",
        artwork: { workSlug: "waterfall" },
      },
    ],
  },
  {
    id: 4,
    prompt: 'How do you respond to "power without cruelty"?',
    options: [
      {
        letter: "A",
        text: "It is the only kind of power I trust; harshness closes me off immediately.",
        artwork: { workSlug: "the-night-3" },
      },
      {
        letter: "B",
        text: "It feels sacred—like devotion chosen freely rather than forced.",
        artwork: { workSlug: "camellias-and-lillies" },
      },
      {
        letter: "C",
        text: "It makes me want to beautify myself and offer every detail of my appearance.",
        artwork: { workSlug: "pink-3" },
      },
      {
        letter: "D",
        text: "It feels infinitely more inescapable than brute force ever could.",
        artwork: { workSlug: "the-master-s-gaze", imageIndex: 1 },
      },
    ],
  },
  {
    id: 5,
    prompt: "Which form of control lingers longest in your mind?",
    options: [
      {
        letter: "A",
        text: "A single poetic observation or portrait that captures who I really am.",
        artwork: { workSlug: "in-the-night-2", imageIndex: 1 },
      },
      {
        letter: "B",
        text: "A daily ritual or posture I perform alone, knowing it belongs to someone else.",
        artwork: { workSlug: "plaque-2" },
      },
      {
        letter: "C",
        text: "Wearing a hidden detail, garment, or aesthetic cue chosen specifically for me.",
        artwork: { workSlug: "pink-4" },
      },
      {
        letter: "D",
        text: "A psychological task, restriction, or rule tracked from afar.",
        artwork: { workSlug: "plaque-3" },
      },
    ],
  },
  {
    id: 6,
    prompt: "In a dynamic between Master and Muse, what role calls to you most?",
    options: [
      {
        letter: "A",
        text: "The Nocturnal Confidant—inspiring art, atmosphere, and quiet intensity.",
        artwork: { workSlug: "in-the-moonlight", imageIndex: 1 },
      },
      {
        letter: "B",
        text: "The Devoted Acolyte—honoring silence, protocol, and spiritual stillness.",
        artwork: { workSlug: "plaque-4" },
      },
      {
        letter: "C",
        text: "The Living Canvas—yielding posture, style, and form to an artist's hand.",
        artwork: {
          workSlug: "camellias-and-lillies",
          imageIndex: 1,
          caption: "Camellias & Lillies — framed study",
        },
      },
      {
        letter: "D",
        text: "The Willing Subject—testing limits of mind, obedience, and psychological play.",
        artwork: { workSlug: "plaque-5" },
      },
    ],
  },
  {
    id: 7,
    prompt: "Choose an artifact to anchor your surrender:",
    options: [
      {
        letter: "A",
        text: "A dark gothic portrait painted in your likeness.",
        artwork: { workSlug: "in-the-moonlight", imageIndex: 2 },
      },
      {
        letter: "B",
        text: "A heavy ring or cord worn strictly during private ritual hours.",
        artwork: { workSlug: "plaque-6" },
      },
      {
        letter: "C",
        text: "A silk ribbon, collar, or curated garment chosen by your Master.",
        artwork: { workSlug: "plaque-7" },
      },
      {
        letter: "D",
        text: "A locked journal containing rules you are forbidden to break.",
        artwork: { workSlug: "plaque-1", imageIndex: 1 },
      },
    ],
  },
];

export const QUIZ_RESULTS: Record<QuizLetter, QuizResult> = {
  A: {
    id: "nocturnal-muse",
    letter: "A",
    title: "The Nocturnal Muse",
    archetype:
      "You surrender through atmosphere, beauty, and emotional resonance. Brute force leaves you cold, but an eccentric, artistic Master who sees the poetry beneath your surface can unravel you effortlessly. For you, submission is an intimate dialogue of shadow, vulnerability, and quiet intensity.",
    cta: "Want to see how your archetype translates into dark romantic art? Explore the Japanese Gothic gallery or join the private dispatch list for nocturnal essays and studio notes.",
    artwork: { workSlug: "in-the-night" },
    ctaLinks: [
      { label: "Explore the gallery", href: "/" },
      { label: "Read on decadence", href: "/decadence" },
    ],
  },
  B: {
    id: "ritual-devotee",
    letter: "B",
    title: "The Ritual Devotee",
    archetype:
      "Your mind craves stillness, protocol, and sacred structure. You find profound peace in non-sexual rituals, intentional posture, and clear symbolic boundaries that quiet the chaos of daily life. When authority is calm and uncompromising, your devotion becomes effortless.",
    cta: "Receive occasional ritual prompts and reflections on spiritual domination by leaving your email below—no noise, only deliberate dispatches.",
    artwork: { workSlug: "stained-glass" },
    ctaLinks: [{ label: "Essay on rituals", href: "/rituals" }],
  },
  C: {
    id: "velvet-canvas",
    letter: "C",
    title: "The Velvet Canvas",
    archetype:
      "Transformation is your deepest trigger. Whether through style control, subtle feminization, or stylized petplay aesthetics, you come alive when an artist's eye reshapes how you look, move, and present yourself. Being curated and immortalized is your purest form of surrender.",
    cta: "Curious to see yourself transformed into a dark Japanese Gothic portrait? View commission studies or leave your email for studio notes.",
    artwork: { workSlug: "pink-1" },
    ctaLinks: [
      { label: "Commissions", href: "/commissions" },
      { label: "Muse portraits essay", href: "/muse-portraits" },
    ],
  },
  D: {
    id: "cerebral-surrender",
    letter: "D",
    title: "The Cerebral Surrender",
    archetype:
      "You live in your head—and only a Master with sharper wit, psychological precision, and strategic patience can truly hold your attention. Tasks, subtle restrictions, techdom, and mind-games bypass your defenses where physical dominance never could.",
    cta: "Step inside the closed circle via the dispatch list below, or send your quiz result if you wish to introduce yourself.",
    artwork: { workSlug: "the-master-s-gaze" },
    ctaLinks: [
      { label: "Philosophy of submission", href: "/philosophy-of-submission" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

export function scoreQuiz(answers: QuizLetter[]): QuizResult {
  const counts: Record<QuizLetter, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const letter of answers) counts[letter] += 1;
  const order: QuizLetter[] = ["A", "B", "C", "D"];
  let winner: QuizLetter = "A";
  let best = -1;
  for (const letter of order) {
    if (counts[letter] > best) {
      best = counts[letter];
      winner = letter;
    }
  }
  return QUIZ_RESULTS[winner];
}

export type ResolvedArtwork = {
  src: string;
  caption: string;
  href: string;
  alt: string;
};

type WorkLike = {
  slug: string;
  title: string;
  series?: string | null;
  sectionSlug: string;
  images: { url: string; caption?: string | null }[];
};

export function resolveQuizArtwork(
  works: WorkLike[],
  ref: QuizArtworkRef,
): ResolvedArtwork | null {
  const work = works.find((item) => item.slug === ref.workSlug);
  if (!work?.images?.length) return null;
  const index = Math.min(ref.imageIndex ?? 0, work.images.length - 1);
  const image = work.images[index];
  if (!image?.url) return null;
  const caption =
    ref.caption ||
    [work.title, work.series].filter(Boolean).join(" — ");
  return {
    src: image.url,
    caption,
    href: `/${work.sectionSlug}/${work.slug}`,
    alt: `${work.title} by Flynn Egan`,
  };
}
