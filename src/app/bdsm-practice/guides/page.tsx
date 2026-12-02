import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { SiteShell } from "@/components/SiteShell";
import { getNavSections, getSiteMeta } from "@/lib/content/store";
import { getPracticeGuides, PRACTICE_BASE } from "@/lib/practice";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Guides & Rituals — Non-Sexual Spiritual BDSM Practice",
  description:
    "Guides to non-sexual BDSM rituals, mindful devotion, and the architecture of spiritual submission.",
  path: `${PRACTICE_BASE}/guides`,
  keywords: [
    "BDSM rituals guide",
    "nonsexual BDSM",
    "spiritual domination",
    "devotional BDSM",
  ],
});

export default async function PracticeGuidesPage() {
  const [sections, site] = await Promise.all([getNavSections(), getSiteMeta()]);

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice/guides"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <PracticeIndex
        title="Guides & Rituals"
        intro="Practice notes for structure, protocol, and sacred stillness—domination composed as ritual rather than spectacle."
        items={getPracticeGuides()}
      />
    </SiteShell>
  );
}
