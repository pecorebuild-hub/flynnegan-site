import type { Metadata } from "next";
import { ArticlePage } from "@/components/ArticlePage";
import { ARTICLES_EN } from "@/lib/articles";
import { buildArticleMetadata } from "@/lib/seo";

const article = ARTICLES_EN["philosophy-of-submission"];

export const metadata: Metadata = buildArticleMetadata(article);

export default function PhilosophyOfSubmissionPage() {
  return <ArticlePage article={article} />;
}
