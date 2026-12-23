export type SiteId = "main" | "music";

export type SiteSection = {
  id: number;
  slug: string;
  title: string;
  sortOrder: number;
  showInNav: boolean;
  /** Which site this section belongs to (main domain vs music subdomain). */
  site: SiteId;
};

export type SiteWorkImage = {
  id: number;
  workId: number;
  url: string;
  caption: string | null;
  sortOrder: number;
};

export type SiteWork = {
  id: number;
  sectionId: number;
  sectionSlug: string;
  sectionTitle: string;
  slug: string;
  title: string;
  series: string | null;
  /** Short copy shown on section listings (size, medium, etc.) */
  description: string | null;
  /** Longer copy shown only on the work page */
  longDescription: string | null;
  /** e.g. Ed. 10/10 */
  edition: string | null;
  /** e.g. 2026 */
  year: string | null;
  price: string | null;
  buyUrl: string | null;
  /** Custom button label for the buyUrl link (e.g. "Listen on Bandcamp"). */
  linkLabel: string | null;
  /** Raw embed HTML (Bandcamp/YouTube iframe) rendered on the work page. */
  embedCode: string | null;
  prodigiSku: string | null;
  /** Optional second format (e.g. canvas) */
  altLabel: string | null;
  altDescription: string | null;
  altLongDescription: string | null;
  altEdition: string | null;
  altPrice: string | null;
  altBuyUrl: string | null;
  altProdigiSku: string | null;
  sortOrder: number;
  published: boolean;
  images: SiteWorkImage[];
  altImages: SiteWorkImage[];
};

export type SitePost = {
  id: number;
  slug: string;
  title: string;
  /** ISO timestamp, set automatically on create. */
  date: string;
  /** Markdown + inline HTML body. */
  body: string;
  coverImage: string | null;
  buttonLabel: string | null;
  buttonUrl: string | null;
  published: boolean;
};

export type SiteSubscriber = {
  id?: number;
  email: string;
  source: string;
  createdAt: string;
};

export type GuideProduct = {
  id: string;
  title: string;
  coverImage: string;
  description: string;
  price: string;
  isFree: boolean;
  actionType: "link" | "file";
  buyUrl?: string;
  fileUrl?: string;
  fileName?: string;
  buttonLabel?: string;
  published: boolean;
  order: number;
};

export type RitualPack = {
  id: string;
  title: string;
  subtitle?: string;
  aboutIntro?: string;
  aboutBackground?: string;
  affirmation?: string;
  safetyRules: string[];
  cards: Array<{ tabName: string; image: string }>;
  videoFile: string;
  downloads: Array<{ label: string; file: string }>;
  kit: Array<{ title: string; note?: string; url: string }>;
  links: {
    website: string;
    fetlife: string;
    fetlifeQr?: string;
    quiz?: string;
    taskWheel?: string;
    donate?: string;
  };
  createdAt: string;
};

export type CardDeckCard = {
  imageUrl: string;
  task: string;
  softTask: string;
};

export type CardDeck = {
  id: string;
  name: string;
  description: string;
  cards: CardDeckCard[];
  cardBackUrl?: string;
  audioUrl?: string;
  createdAt: string;
};

export type EdgingGame = {
  id: string;
  name: string;
  description: string;
  images: string[];
  audioUrl?: string;
  createdAt: string;
};

export type SiteContent = {
  sections: SiteSection[];
  works: SiteWork[];
  guides?: GuideProduct[];
  rituals?: RitualPack[];
  cardDecks?: CardDeck[];
  edgingGames?: EdgingGame[];
  posts?: SitePost[];
  site: {
    title: string;
    tagline: string;
    description: string;
  };
  subscribers?: SiteSubscriber[];
};

export function splitBrandTitle(title: string): { line1: string; line2: string } {
  const dot = title.indexOf(".");
  if (dot === -1) return { line1: title, line2: "" };
  return {
    line1: title.slice(0, dot + 1).trim(),
    line2: title.slice(dot + 1).trim(),
  };
}

export function workHasAltFormat(work: SiteWork): boolean {
  return Boolean(
    work.altLabel ||
      work.altDescription ||
      work.altLongDescription ||
      work.altBuyUrl ||
      work.altPrice ||
      (work.altImages && work.altImages.length),
  );
}
