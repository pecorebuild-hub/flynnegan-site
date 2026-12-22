import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MusicShell } from "@/components/MusicShell";
import { WorkCard } from "@/components/WorkCard";
import {
  getNavSections,
  getSectionBySlug,
  getWorksBySectionSlug,
} from "@/lib/content/store";
import { RESERVED_SLUGS } from "@/lib/reserved-slugs";
import { buildPageMetadata } from "@/lib/seo";
import {
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

type Props = {
  params: Promise<{ section: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  if (RESERVED_SLUGS.has(sectionSlug)) return {};
  const section = await getSectionBySlug(sectionSlug);
  if (!section || (section.site ?? "main") !== "music") return {};
  return buildPageMetadata({
    title: section.title,
    description: `${section.title} — ${MUSIC_SITE_NAME}, ${MUSIC_SITE_TAGLINE}.`,
    path: `/${section.slug}`,
    baseUrl: MUSIC_SITE_URL,
    siteName: MUSIC_SITE_NAME,
  });
}

export default async function MusicSectionPage({ params }: Props) {
  const { section: sectionSlug } = await params;
  if (RESERVED_SLUGS.has(sectionSlug)) notFound();

  const section = await getSectionBySlug(sectionSlug);
  if (!section || (section.site ?? "main") !== "music") notFound();

  const [sections, works] = await Promise.all([
    getNavSections("music"),
    getWorksBySectionSlug(sectionSlug),
  ]);

  return (
    <MusicShell
      sections={sections}
      activeSection={section.slug}
      brandTitle={MUSIC_SITE_NAME}
      tagline={MUSIC_SITE_TAGLINE}
    >
      {works.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No releases in this section yet.</p>
      ) : (
        works.map((work) => (
          <WorkCard key={work.id} work={work} preferEmbed />
        ))
      )}
    </MusicShell>
  );
}
