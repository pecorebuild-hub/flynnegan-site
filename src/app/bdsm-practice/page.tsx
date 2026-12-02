import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { SiteShell } from "@/components/SiteShell";
import { getNavSections, getSiteMeta } from "@/lib/content/store";
import { PRACTICE_BASE, PRACTICE_NAV } from "@/lib/practice";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "BDSM Practice — Articles, Quizzes, Guides & Rituals",
  description:
    "Aesthetic and psychological BDSM practice: essays, muse archetype quizzes, and non-sexual ritual guides by Flynn Egan.",
  path: PRACTICE_BASE,
  keywords: [
    "BDSM practice",
    "aesthetic BDSM",
    "psychological submission",
    "BDSM rituals",
    "muse archetype quiz",
  ],
});

export default async function PracticeHubPage() {
  const [sections, site] = await Promise.all([getNavSections(), getSiteMeta()]);

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <PracticeIndex
        title="BDSM Practice"
        intro="A quieter wing of the studio: essays on dark decadence and intellectual surrender, interactive muse quizzes, and ritual guides for power without cruelty."
        sections={PRACTICE_NAV}
        items={[]}
      />
    </SiteShell>
  );
}
