import Link from "next/link";
import { ArticleSubscribe } from "@/components/ArticleSubscribe";
import { listArticles, type SiteArticle } from "@/lib/articles";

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
  const related = listArticles().filter((item) => item.slug !== article.slug);

  return (
    <article className="page-prose article-prose">
      <header className="article-header">
        <p className="article-kicker">Essay</p>
        <h1 className="page-heading">{article.headline}</h1>
      </header>

      {article.blocks.map((block, index) => {
        if (block.type === "h2") {
          return <h2 key={index}>{block.text}</h2>;
        }
        if (block.type === "p") {
          return <p key={index}>{block.text}</p>;
        }
        if (block.type === "bullets") {
          return (
            <ul key={index} className="article-bullets">
              {block.items.map((item) => (
                <li key={item.lead}>
                  <strong>{item.lead}:</strong> {item.text}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="article-cta">
            {linkifyStudio(block.text)}
          </p>
        );
      })}

      <hr className="rule" />

      <ArticleSubscribe source={`article:${article.slug}`} />

      <nav className="article-related" aria-label="More essays">
        <p className="article-related-label">More essays</p>
        <ul>
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/${item.slug}`}>{item.headline}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
