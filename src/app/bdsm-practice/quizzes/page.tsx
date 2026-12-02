import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { SiteShell } from "@/components/SiteShell";
import { getNavSections, getSiteMeta } from "@/lib/content/store";
import { getPracticeQuizzes, PRACTICE_BASE } from "@/lib/practice";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Quizzes — Aesthetic & Psychological Submission Tests",
  description:
    "Interactive BDSM personality quizzes exploring muse archetypes, ritual devotion, and cerebral surrender.",
  path: `${PRACTICE_BASE}/quizzes`,
  keywords: [
    "BDSM quiz",
    "submissive archetype quiz",
    "psychological BDSM test",
    "what kind of muse are you",
  ],
});

export default async function PracticeQuizzesPage() {
  const [sections, site] = await Promise.all([getNavSections(), getSiteMeta()]);

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice/quizzes"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <PracticeIndex
        title="Quizzes"
        intro="Short interactive studies—answer through atmosphere and image, then receive an archetype with a next step."
        items={getPracticeQuizzes()}
      />
    </SiteShell>
  );
}
