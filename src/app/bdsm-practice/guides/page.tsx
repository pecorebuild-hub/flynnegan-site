import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { SiteShell } from "@/components/SiteShell";
import {
  getNavSections,
  getPublishedGuides,
  getSiteMeta,
} from "@/lib/content/store";
import { getPracticeGuides, PRACTICE_BASE } from "@/lib/practice";
import { buildPageMetadata } from "@/lib/seo";
import type { GuideProduct } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Guides & Rituals — Non-Sexual Spiritual BDSM Practice",
  description:
    "Guides to non-sexual BDSM rituals, mindful devotion, and the architecture of spiritual submission.",
  path: `${PRACTICE_BASE}/guides`,
  keywords: [
    "BDSM rituals guide",
    "nonsexual BDSM",
    "spiritual domination",
    "devotional BDSM",
  ],
});

function GuideDescription({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: Array<{ type: "p"; text: string } | { type: "ul"; items: string[] }> = [];
  let currentList: string[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (currentList.length) {
        blocks.push({ type: "ul", items: currentList });
        currentList = [];
      }
      continue;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      currentList.push(line.slice(2).trim());
    } else {
      if (currentList.length) {
        blocks.push({ type: "ul", items: currentList });
        currentList = [];
      }
      blocks.push({ type: "p", text: line });
    }
  }
  if (currentList.length) {
    blocks.push({ type: "ul", items: currentList });
  }

  return (
    <div className="guide-product-desc">
      {blocks.map((block, i) =>
        block.type === "ul" ? (
          <ul key={i} className="guide-product-list">
            {block.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{block.text}</p>
        ),
      )}
    </div>
  );
}

function GuideProductCard({ guide }: { guide: GuideProduct }) {
  const href = guide.actionType === "file" ? guide.fileUrl : guide.buyUrl;
  const isFileDownload = guide.actionType === "file" && Boolean(guide.fileUrl);
  const defaultLabel = guide.isFree
    ? isFileDownload
      ? "Free — Download ▷"
      : "Free ▷"
    : `${guide.price ? `${guide.price} ` : ""}Buy ▷`;
  const buttonText = guide.buttonLabel
    ? guide.isFree
      ? `Free — ${guide.buttonLabel} ▷`
      : `${guide.price ? `${guide.price} ` : ""}${guide.buttonLabel} ▷`
    : defaultLabel;

  return (
    <article className="guide-product-card">
      {guide.coverImage ? (
        <div className="guide-product-cover">
          <img src={guide.coverImage} alt={guide.title} />
        </div>
      ) : null}
      <div className="guide-product-body">
        <h2 className="guide-product-title">{guide.title}</h2>
        {guide.description ? <GuideDescription text={guide.description} /> : null}
        {href ? (
          <a
            className="buy-button"
            href={href}
            {...(isFileDownload
              ? { download: guide.fileName || true }
              : { target: "_blank", rel: "noreferrer" })}
          >
            {buttonText}
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default async function PracticeGuidesPage() {
  const [sections, site, guideProducts] = await Promise.all([
    getNavSections(),
    getSiteMeta(),
    getPublishedGuides(),
  ]);

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice/guides"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <PracticeIndex
        title="Guides & Rituals"
        intro="Practice notes for structure, protocol, and sacred stillness—domination composed as ritual rather than spectacle."
        items={getPracticeGuides()}
      />

      {guideProducts.length > 0 ? (
        <section className="guide-products-section" aria-label="Digital Guides">
          {guideProducts.map((guide) => (
            <GuideProductCard key={guide.id} guide={guide} />
          ))}
        </section>
      ) : null}
    </SiteShell>
  );
}
