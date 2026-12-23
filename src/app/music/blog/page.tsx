import type { Metadata } from "next";
import Link from "next/link";
import { MusicShell } from "@/components/MusicShell";
import { WorkImage } from "@/components/WorkImage";
import {
  getNavSections,
  getPublishedPosts,
} from "@/lib/content/store";
import { buildPageMetadata } from "@/lib/seo";
import {
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Blog",
    description: `News, stories and updates from ${MUSIC_SITE_NAME}, ${MUSIC_SITE_TAGLINE}.`,
    path: "/blog",
    baseUrl: MUSIC_SITE_URL,
    siteName: MUSIC_SITE_NAME,
  });
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function MusicBlogPage() {
  const [sections, posts] = await Promise.all([
    getNavSections("music"),
    getPublishedPosts(),
  ]);

  return (
    <MusicShell
      sections={sections}
      activeSection="blog"
      brandTitle={MUSIC_SITE_NAME}
      tagline={MUSIC_SITE_TAGLINE}
    >
      <h1 className="work-title work-title-page">Blog</h1>
      {posts.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No posts yet.</p>
      ) : (
        <div className="blog-list">
          {posts.map((post) => {
            const cover =
              post.coverImage && post.coverImage !== "null"
                ? post.coverImage
                : null;
            return (
            <article key={post.id} className="blog-item">
              {cover ? (
                <Link
                  href={`/blog/${post.slug}`}
                  className="blog-item-media"
                >
                  <WorkImage
                    src={cover}
                    alt={post.title}
                    sizes="(max-width: 860px) 92vw, 30vw"
                    quality={70}
                  />
                </Link>
              ) : null}
              <div className="blog-item-meta">
                <time className="blog-item-date" dateTime={post.date}>
                  {formatDate(post.date)}
                </time>
                <h2 className="work-title">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <Link href={`/blog/${post.slug}`} className="latest-view">
                  [Read]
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
