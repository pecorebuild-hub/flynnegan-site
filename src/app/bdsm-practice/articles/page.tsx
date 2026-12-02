import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { SiteShell } from "@/components/SiteShell";
import { getNavSections, getSiteMeta } from "@/lib/content/store";
import { getPracticeArticles, PRACTICE_BASE } from "@/lib/practice";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Articles — Aesthetic & Psychological BDSM Essays",
  description:
    "Essays on dark decadence, aesthetic domination, muse portraiture, and intellectual submission in gay BDSM.",
  path: `${PRACTICE_BASE}/articles`,
  keywords: [
    "BDSM articles",
    "aesthetic domination",
    "psychological BDSM essays",
    "gay BDSM philosophy",
  ],
});

export default async function PracticeArticlesPage() {
  const [sections, site] = await Promise.all([getNavSections(), getSiteMeta()]);

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice/articles"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <PracticeIndex
        title="Articles"
        intro="Long-form essays on power without cruelty, muse aesthetics, and the eccentric philosophical Master."
        items={getPracticeArticles()}
      />
    </SiteShell>
  );
}
