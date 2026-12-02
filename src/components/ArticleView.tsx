import Link from "next/link";
import { ArticleSubscribe } from "@/components/ArticleSubscribe";
import {
  articleHref,
  listArticles,
  type ArticleLocale,
  type SiteArticle,
} from "@/lib/articles";

function linkifyStudio(text: string) {
  const parts = text.split(/(gayart\.studio(?:\/[^\s.,;:!?]*)?)/g);
  return parts.map((part, index) => {
    if (part.startsWith("gayart.studio")) {
      const path = part.replace("gayart.studio", "") || "/";
      return (
        <Link key={`${part}-${index}`} href={path === "/" ? "/" : path}>
          {part}
        </Link>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function ArticleView({ article }: { article: SiteArticle }) {
  const locale: ArticleLocale = article.locale;
  const related = listArticles(locale).filter(
    (item) => item.slug !== article.slug,
  );
  const otherLocale: ArticleLocale = locale === "fr" ? "en" : "fr";
  const otherHref = articleHref(article.slug, otherLocale);

  let lastProseIndex = -1;
  for (let i = article.blocks.length - 1; i >= 0; i -= 1) {
    const type = article.blocks[i].type;
    if (type === "p" || type === "cta") {
      lastProseIndex = i;
      break;
    }
  }

  return (
    <article className="page-prose article-prose" lang={locale}>
      <header className="article-header">
        <p className="article-kicker">
          {locale === "fr" ? "Essai" : "Essay"}
          {" · "}
          <Link href={otherHref} hrefLang={otherLocale}>
            {otherLocale === "fr" ? "Français" : "English"}
          </Link>
        </p>
        <h1 className="page-heading">{article.headline}</h1>
      </header>

      <aside className="article-summary">
        <p className="article-summary-label">
          {locale === "fr" ? "Résumé" : "Summary"}
        </p>
        <p className="article-summary-text">{article.metaDescription}</p>
      </aside>

      {article.blocks.map((block, index) => {
        const closing = index === lastProseIndex ? "article-closing" : undefined;

        if (block.type === "h2") {
          return <h2 key={index}>{block.text}</h2>;
        }
        if (block.type === "p") {
          return (
            <p key={index} className={closing}>
              {block.text}
            </p>
          );
        }
        if (block.type === "bullets") {
          return (
            <ul key={index} className="article-bullets">
              {block.items.map((item) => (
                <li key={item.lead}>
                  <strong className="article-bullet-lead">
                    {item.lead}
                    {locale === "fr" ? " :" : ":"}
                  </strong>{" "}
                  <span className="article-bullet-text">{item.text}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className={["article-cta", closing].filter(Boolean).join(" ")}>
            {linkifyStudio(block.text)}
          </p>
        );
      })}

      <section className="article-subscribe-panel" aria-label="Stay In Touch">
        <ArticleSubscribe
          source={`article:${locale}:${article.slug}`}
          locale={locale}
        />
      </section>

      <nav
        className="article-related"
        aria-label={locale === "fr" ? "Autres essais" : "More essays"}
      >
        <p className="article-related-label">
          {locale === "fr" ? "Autres essais" : "More essays"}
        </p>
        <ul>
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={articleHref(item.slug, locale)}>{item.headline}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
