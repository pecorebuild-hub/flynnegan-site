import type { Metadata } from "next";
import Link from "next/link";
import { MusicShell } from "@/components/MusicShell";
import { WorkImage } from "@/components/WorkImage";
import {
  getLatestWorks,
  getNavSections,
} from "@/lib/content/store";
import { buildPageMetadata } from "@/lib/seo";
import {
  MUSIC_SITE_DESCRIPTION,
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  description: MUSIC_SITE_DESCRIPTION,
  baseUrl: MUSIC_SITE_URL,
  siteName: MUSIC_SITE_NAME,
  keywords: ["False Equivalence", "queer post-punk", "coldwave", "band"],
});

export default async function MusicHomePage() {
  const [sections, latest] = await Promise.all([
    getNavSections("music"),
    getLatestWorks(24, "music"),
  ]);

  return (
    <MusicShell
      sections={sections}
      brandTitle={MUSIC_SITE_NAME}
      tagline={MUSIC_SITE_TAGLINE}
    >
      <p className="home-latest-label">Latest</p>
      {latest.length === 0 ? (
        <p className="lede">No releases yet.</p>
      ) : (
        <div className="latest-masonry">
          {latest.map((work, index) => {
            const cover = [...work.images].sort(
              (a, b) => a.sortOrder - b.sortOrder,
            )[0];
            const href = `/${work.sectionSlug}/${work.slug}`;
            return (
              <article key={work.id} className="latest-item">
                <Link href={href} className="latest-media">
                  {cover ? (
                    <WorkImage
                      src={cover.url}
                      alt={work.title}
                      sizes="(max-width: 860px) 92vw, 36vw"
                      priority={index < 4}
                      quality={70}
                    />
                  ) : (
                    <div className="latest-placeholder" />
                  )}
                </Link>
                <div className="latest-meta">
                  <h2 className="work-title">
                    <Link href={href}>{work.title}</Link>
                  </h2>
                  {work.year ? (
                    <p className="latest-year">{work.year}</p>
                  ) : null}
                  {work.description ? (
                    <p className="latest-desc">{work.description}</p>
                  ) : null}
                  <Link href={href} className="latest-view">
                    [View]
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </MusicShell>
  );
}
