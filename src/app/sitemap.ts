import type { MetadataRoute } from "next";
import { listArticles } from "@/lib/articles";
import { getNavSections, readContent } from "@/lib/content/store";
import { SITE_URL } from "@/lib/seo";

/** Blob-backed catalogue — must not be statically prerendered at build. */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, sections] = await Promise.all([
    readContent(),
    getNavSections(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/information",
    "/contact",
    "/commissions",
    "/feedback",
    "/archetype",
    "/bdsm-practice",
    "/bdsm-practice/articles",
    "/bdsm-practice/quizzes",
    "/bdsm-practice/guides",
  ].map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/archetype" || path.startsWith("/bdsm-practice")
          ? 0.9
          : 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = [
    ...listArticles("en"),
    ...listArticles("fr"),
  ].map((article) => ({
    url:
      article.locale === "fr"
        ? `${SITE_URL}/fr/${article.slug}`
        : `${SITE_URL}/${article.slug}`,
    lastModified: new Date(article.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const sectionRoutes: MetadataRoute.Sitemap = sections.map((section) => ({
    url: `${SITE_URL}/${section.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const workRoutes: MetadataRoute.Sitemap = content.works
    .filter((work) => work.published)
    .map((work) => ({
      url: `${SITE_URL}/${work.sectionSlug}/${work.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  return [...staticRoutes, ...articleRoutes, ...sectionRoutes, ...workRoutes];
}
