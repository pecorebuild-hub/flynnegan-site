import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MusicShell } from "@/components/MusicShell";
import { WorkImage } from "@/components/WorkImage";
import { BackLink } from "@/components/BackLink";
import {
  getNavSections,
  getPostBySlug,
} from "@/lib/content/store";
import { renderPostBody } from "@/lib/markdown";
import { buildPageMetadata } from "@/lib/seo";
import {
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const description = post.body
    .replace(/[#*_`[\]()!>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
  return buildPageMetadata({
    title: post.title,
    description: description || `${post.title} — ${MUSIC_SITE_NAME} blog.`,
    path: `/blog/${post.slug}`,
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

export default async function MusicBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [sections, post] = await Promise.all([
    getNavSections("music"),
    getPostBySlug(slug),
  ]);
  if (!post) notFound();

  const bodyHtml = renderPostBody(post.body);
  const coverImage =
    post.coverImage && post.coverImage !== "null" ? post.coverImage : null;

  return (
    <MusicShell
      sections={sections}
      activeSection="blog"
      brandTitle={MUSIC_SITE_NAME}
      tagline={MUSIC_SITE_TAGLINE}
    >
      <article className="blog-post">
        <div className="work-header">
          <h1 className="work-title work-title-page">{post.title}</h1>
          <h2 className="work-index">
            <BackLink href="/blog" />
          </h2>
        </div>

        <div className="work-meta">
          <time className="blog-item-date" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
        </div>

        {coverImage ? (
          <div className="blog-post-cover">
            <WorkImage
              src={coverImage}
              alt={post.title}
              sizes="(max-width: 860px) 92vw, 60vw"
              quality={80}
            />
          </div>
        ) : null}

        {bodyHtml ? (
          <div
            className="post-body"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
        ) : null}

        {post.buttonLabel &&
        post.buttonLabel !== "null" &&
        post.buttonUrl &&
        post.buttonUrl !== "null" ? (
          <a
            className="buy-button"
            href={post.buttonUrl}
            target="_blank"
            rel="noreferrer"
          >
            {post.buttonLabel}
          </a>
        ) : null}

        <p className="blog-post-back">
          <Link href="/blog">← All posts</Link>
        </p>
      </article>
    </MusicShell>
  );
}
