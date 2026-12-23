import type { Metadata } from "next";
import Link from "next/link";
import { MusicShell } from "@/components/MusicShell";
import { WorkImage } from "@/components/WorkImage";
import {
  getLatestWorks,
  getNavSections,
  getPublishedPosts,
} from "@/lib/content/store";
import type { SitePost, SiteWork } from "@/lib/types";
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

type LatestItem = {
  key: string;
  href: string;
  title: string;
  cover: string | null;
  stamp: number;
  meta: string | null;
  excerpt: string | null;
};

function workToItem(work: SiteWork): LatestItem {
  const cover = [...work.images].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const yearStamp = work.year ? Date.parse(`${work.year}-06-01`) : 0;
  return {
    key: `work-${work.id}`,
    href: `/${work.sectionSlug}/${work.slug}`,
    title: work.title,
    cover: cover?.url ?? null,
    stamp: Number.isNaN(yearStamp) ? work.id : yearStamp,
    meta: work.year ?? null,
    excerpt: work.description ?? null,
  };
}

function postToItem(post: SitePost): LatestItem {
  const stamp = Date.parse(post.date);
  const excerpt = post.body
    .replace(/[#>*_`[\]()!~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
  return {
    key: `post-${post.id}`,
    href: `/blog/${post.slug}`,
    title: post.title,
    cover: post.coverImage && post.coverImage !== "null" ? post.coverImage : null,
    stamp: Number.isNaN(stamp) ? 0 : stamp,
    meta: new Date(post.date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    excerpt: excerpt || null,
  };
}

export default async function MusicHomePage() {
  const [sections, latestWorks, posts] = await Promise.all([
    getNavSections("music"),
    getLatestWorks(24, "music"),
    getPublishedPosts(),
  ]);

  const latest: LatestItem[] = [
    ...latestWorks.map(workToItem),
    ...posts.map(postToItem),
  ]
    .sort((a, b) => b.stamp - a.stamp)
    .slice(0, 30);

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
          {latest.map((item, index) => (
            <article key={item.key} className="latest-item">
              {item.cover ? (
                <Link href={item.href} className="latest-media">
                  <WorkImage
                    src={item.cover}
                    alt={item.title}
                    sizes="(max-width: 860px) 92vw, 36vw"
                    priority={index < 4}
                    quality={70}
                  />
                </Link>
              ) : null}
              <div className="latest-meta">
                <h2 className="work-title">
                  <Link href={item.href}>{item.title}</Link>
                </h2>
                {item.meta ? <p className="latest-year">{item.meta}</p> : null}
                {item.excerpt ? (
                  <p className="latest-desc">{item.excerpt}</p>
                ) : null}
                <Link href={item.href} className="latest-view">
                  [View]
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </MusicShell>
  );
}
