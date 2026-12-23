import Link from "next/link";
import { SITE_URL } from "@/lib/seo";
import type { SiteSection } from "@/lib/types";
import { splitBrandTitle } from "@/lib/types";

type Props = {
  sections: SiteSection[];
  activeSection?: string | null;
  brandTitle: string;
  tagline: string;
};

export function MusicSideNav({
  sections,
  activeSection,
  brandTitle,
  tagline,
}: Props) {
  const { line1, line2 } = splitBrandTitle(brandTitle);
  return (
    <aside className="site-nav">
      <div>
        <Link href="/" className="brand">
          <span className="brand-line">{line1}</span>
          {line2 ? <span className="brand-line">{line2}</span> : null}
        </Link>
        <p className="brand-muted">{tagline}</p>
      </div>

      <nav className="nav-block" aria-label="Primary">
        <div className="nav-selected">
          <span className="nav-label">Releases</span>
          <br />
          {sections.map((section, index) => (
            <span key={section.id}>
              <Link
                href={`/${section.slug}`}
                className={activeSection === section.slug ? "active" : undefined}
              >
                [{index + 1}] {section.title}
              </Link>
              <br />
            </span>
          ))}
          <span>
            <Link
              href="/blog"
              className={activeSection === "blog" ? "active" : undefined}
            >
              [{sections.length + 1}] Blog
            </Link>
            <br />
          </span>
        </div>

        <div>
          <a href={SITE_URL} className="nav-back">
            ← gayart.studio
          </a>
        </div>
      </nav>
    </aside>
  );
}
