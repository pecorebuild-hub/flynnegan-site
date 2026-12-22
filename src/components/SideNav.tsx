import Link from "next/link";
import { SubstackSubscribe } from "@/components/SubstackSubscribe";
import { PRACTICE_BASE, PRACTICE_NAV } from "@/lib/practice";
import { MUSIC_SITE_URL } from "@/lib/seo";
import type { SiteSection } from "@/lib/types";
import { splitBrandTitle } from "@/lib/types";

type Props = {
  sections: SiteSection[];
  activeSection?: string | null;
  brandTitle: string;
  tagline: string;
};

export function SideNav({
  sections,
  activeSection,
  brandTitle,
  tagline,
}: Props) {
  const selectedCount = sections.length;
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
        <div>
          <Link
            href="/information"
            className={activeSection === "information" ? "active" : undefined}
          >
            Information
          </Link>
          <br />
          <Link
            href="/contact"
            className={activeSection === "contact" ? "active" : undefined}
          >
            Contact me
          </Link>
          <br />
          <a
            href={MUSIC_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="nav-external"
          >
            Music: False Equivalence ↗
          </a>
        </div>

        <div className="nav-selected">
          <span className="nav-label">Selected</span>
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
          <Link
            href="/commissions"
            className={activeSection === "commissions" ? "active" : undefined}
          >
            [{selectedCount + 1}] Commissions
          </Link>
        </div>

        <div className="nav-practice">
          <Link
            href={PRACTICE_BASE}
            className={
              activeSection === "bdsm-practice" ? "active nav-label" : "nav-label"
            }
          >
            BDSM Practice
          </Link>
          <br />
          {PRACTICE_NAV.map((item, index) => (
            <span key={item.id}>
              <Link
                href={item.href}
                className={
                  activeSection === `bdsm-practice/${item.id}`
                    ? "active"
                    : undefined
                }
              >
                [{index + 1}] {item.label}
              </Link>
              <br />
            </span>
          ))}
        </div>
      </nav>

      <SubstackSubscribe />
    </aside>
  );
}
