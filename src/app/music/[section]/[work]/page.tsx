import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MusicShell } from "@/components/MusicShell";
import { ReleaseBlock } from "@/components/ReleaseBlock";
import {
  getNavSections,
  getSectionBySlug,
  getWorkBySlug,
} from "@/lib/content/store";
import { RESERVED_SLUGS } from "@/lib/reserved-slugs";
import { buildPageMetadata, musicReleaseJsonLd } from "@/lib/seo";
import {
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

type Props = {
  params: Promise<{ section: string; work: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionSlug, work: workSlug } = await params;
  if (RESERVED_SLUGS.has(sectionSlug)) return {};
  const section = await getSectionBySlug(sectionSlug);
  if (!section || (section.site ?? "main") !== "music") return {};
  const work = await getWorkBySlug(workSlug);
  if (!work || work.sectionSlug !== sectionSlug) return {};
  const cover = [...work.images].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  return buildPageMetadata({
    title: work.title,
    description:
      work.description ||
      `${work.title} — ${MUSIC_SITE_NAME}, ${MUSIC_SITE_TAGLINE}.`,
    path: `/${work.sectionSlug}/${work.slug}`,
    images: cover ? [cover.url] : undefined,
    baseUrl: MUSIC_SITE_URL,
    siteName: MUSIC_SITE_NAME,
    keywords: ["False Equivalence", "music", "release", work.title],
  });
}

export default async function MusicWorkPage({ params }: Props) {
  const { section: sectionSlug, work: workSlug } = await params;
  if (RESERVED_SLUGS.has(sectionSlug)) notFound();

  const section = await getSectionBySlug(sectionSlug);
  if (!section || (section.site ?? "main") !== "music") notFound();

  const work = await getWorkBySlug(workSlug);
  if (!work || work.sectionSlug !== section.slug) notFound();

  const sections = await getNavSections("music");

  return (
    <MusicShell
      sections={sections}
      activeSection={section.slug}
      brandTitle={MUSIC_SITE_NAME}
      tagline={MUSIC_SITE_TAGLINE}
    >
      <JsonLd data={musicReleaseJsonLd(work)} />
      <ReleaseBlock work={work} sectionSlug={section.slug} />
    </MusicShell>
  );
}
