import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/ArticlePage";
import {
  ARTICLE_SLUGS,
  getArticle,
  type ArticleSlug,
} from "@/lib/articles";
import { buildArticleMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARTICLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug, "fr");
  if (!article) return {};
  return buildArticleMetadata(article);
}

export default async function FrenchArticlePage({ params }: Props) {
  const { slug } = await params;
  if (!(ARTICLE_SLUGS as readonly string[]).includes(slug)) notFound();
  const article = getArticle(slug as ArticleSlug, "fr");
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
