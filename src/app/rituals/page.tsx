import type { Metadata } from "next";
import { ArticlePage } from "@/components/ArticlePage";
import { ARTICLES_EN } from "@/lib/articles";
import { buildArticleMetadata } from "@/lib/seo";

const article = ARTICLES_EN.rituals;

export const metadata: Metadata = buildArticleMetadata(article);

export default function RitualsPage() {
  return <ArticlePage article={article} />;
}
