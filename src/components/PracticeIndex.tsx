import Link from "next/link";
import type { PracticeLink, PracticeNavItem } from "@/lib/practice";

type Props = {
  eyebrow?: string;
  title: string;
  intro: string;
  items: PracticeLink[];
  sections?: PracticeNavItem[];
};

export function PracticeIndex({
  eyebrow = "BDSM Practice",
  title,
  intro,
  items,
  sections,
}: Props) {
  return (
    <article className="page-prose article-prose">
      <header className="article-header">
        <p className="article-kicker">{eyebrow}</p>
        <h1 className="page-heading">{title}</h1>
      </header>
      <p className="lede">{intro}</p>

      {sections?.length ? (
        <nav className="practice-hub-nav" aria-label="Practice sections">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <Link href={section.href}>
                  <strong>{section.label}</strong>
                  <span>{section.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {items.length ? (
        <ul className="practice-list">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="practice-list-link">
                {item.meta ? (
                  <span className="practice-list-meta">{item.meta}</span>
                ) : null}
                <span className="practice-list-title">{item.title}</span>
                <span className="practice-list-desc">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
