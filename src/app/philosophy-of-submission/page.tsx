import type { Metadata } from "next";
import { ArticlePage } from "@/components/ArticlePage";
import { ARTICLES } from "@/lib/articles";
import { buildPageMetadata } from "@/lib/seo";

const article = ARTICLES["philosophy-of-submission"];

export const metadata: Metadata = buildPageMetadata({
  title: article.metaTitle,
  description: article.metaDescription,
  path: `/${article.slug}`,
  keywords: article.keywords,
  absoluteTitle: true,
  type: "article",
});

export default function PhilosophyOfSubmissionPage() {
  return <ArticlePage article={article} />;
}
