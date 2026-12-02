import type { Metadata } from "next";
import { ArticlePage } from "@/components/ArticlePage";
import { ARTICLES_EN } from "@/lib/articles";
import { buildArticleMetadata } from "@/lib/seo";

const article = ARTICLES_EN.decadence;

export const metadata: Metadata = buildArticleMetadata(article);

export default function DecadencePage() {
  return <ArticlePage article={article} />;
}
