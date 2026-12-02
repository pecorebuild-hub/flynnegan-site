import { JsonLd } from "@/components/JsonLd";
import { ArticleView } from "@/components/ArticleView";
import { SiteShell } from "@/components/SiteShell";
import type { SiteArticle } from "@/lib/articles";
import { getNavSections, getSiteMeta } from "@/lib/content/store";
import { articleBreadcrumbJsonLd, articleJsonLd } from "@/lib/seo";

export async function ArticlePage({ article }: { article: SiteArticle }) {
  const [sections, site] = await Promise.all([getNavSections(), getSiteMeta()]);

  return (
    <SiteShell
      sections={sections}
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd data={articleBreadcrumbJsonLd(article)} />
      <ArticleView article={article} />
    </SiteShell>
  );
}
