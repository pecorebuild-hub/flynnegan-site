import { ARTICLES_EN, articleHref, type ArticleSlug } from "@/lib/articles";
import { QUIZ_META } from "@/lib/quiz";

export const PRACTICE_BASE = "/bdsm-practice";

export type PracticeNavId = "articles" | "quizzes" | "guides";

export type PracticeNavItem = {
  id: PracticeNavId;
  label: string;
  href: string;
  description: string;
};

export const PRACTICE_NAV: PracticeNavItem[] = [
  {
    id: "articles",
    label: "Articles",
    href: `${PRACTICE_BASE}/articles`,
    description:
      "Essays on aesthetic domination, intellectual surrender, and dark decadence.",
  },
  {
    id: "quizzes",
    label: "Quizzes",
    href: `${PRACTICE_BASE}/quizzes`,
    description:
      "Interactive studies of muse archetypes and psychological submission.",
  },
  {
    id: "guides",
    label: "Guides & Rituals",
    href: `${PRACTICE_BASE}/guides`,
    description:
      "Non-sexual ritual frameworks, devotion, and spiritual BDSM practice.",
  },
];

export type PracticeLink = {
  href: string;
  title: string;
  description: string;
  meta?: string;
};

/** Essays under Articles (EN). Rituals lives primarily in Guides. */
const ARTICLE_SECTION_SLUGS: ArticleSlug[] = [
  "decadence",
  "muse-portraits",
  "philosophy-of-submission",
];

const GUIDE_SECTION_SLUGS: ArticleSlug[] = ["rituals", "solo-rituals"];

function articleLink(slug: ArticleSlug): PracticeLink {
  const article = ARTICLES_EN[slug];
  return {
    href: articleHref(slug, "en"),
    title: article.headline,
    description: article.metaDescription,
    meta: "Essay",
  };
}

export function getPracticeArticles(): PracticeLink[] {
  return ARTICLE_SECTION_SLUGS.map(articleLink);
}

export function getPracticeGuides(): PracticeLink[] {
  return GUIDE_SECTION_SLUGS.map(articleLink);
}

export function getPracticeQuizzes(): PracticeLink[] {
  return [
    {
      href: QUIZ_META.path,
      title: QUIZ_META.headline,
      description: QUIZ_META.metaDescription,
      meta: "Quiz · 7 questions",
    },
  ];
}

/** Which Practice nav item should highlight for a given pathname or article slug. */
export function practiceActiveId(
  pathnameOrSlug: string | null | undefined,
): PracticeNavId | null {
  if (!pathnameOrSlug) return null;
  const path = pathnameOrSlug.replace(/\/+$/, "") || "/";

  if (path === PRACTICE_BASE) return null;
  if (path.startsWith(`${PRACTICE_BASE}/articles`)) return "articles";
  if (path.startsWith(`${PRACTICE_BASE}/quizzes`)) return "quizzes";
  if (path.startsWith(`${PRACTICE_BASE}/guides`)) return "guides";
  if (path === QUIZ_META.path) return "quizzes";

  const slug = path.startsWith("/fr/") ? path.slice(4) : path.replace(/^\//, "");
  if ((ARTICLE_SECTION_SLUGS as readonly string[]).includes(slug)) {
    return "articles";
  }
  if ((GUIDE_SECTION_SLUGS as readonly string[]).includes(slug)) {
    return "guides";
  }
  return null;
}

export function practiceActiveSection(
  pathnameOrSlug: string | null | undefined,
): string | null {
  const id = practiceActiveId(pathnameOrSlug);
  if (!id) {
    if (
      pathnameOrSlug === PRACTICE_BASE ||
      pathnameOrSlug?.startsWith(PRACTICE_BASE)
    ) {
      return "bdsm-practice";
    }
    return null;
  }
  return `bdsm-practice/${id}`;
}
