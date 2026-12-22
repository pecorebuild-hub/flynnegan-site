import Link from "next/link";
import { BackLink } from "./BackLink";
import { TextBlocks } from "./TextBlocks";
import { WorkImage } from "./WorkImage";
import type { SiteWork } from "@/lib/types";
import { workHasAltFormat } from "@/lib/types";

type Props = {
  work: SiteWork;
  /** When true, an embed replaces the cover image (music catalog). */
  preferEmbed?: boolean;
};

function priceLabel(price: string | null) {
  if (!price) return null;
  return price.startsWith("$") ? price : `$${price}`;
}

export function actionLabel(work: SiteWork): string | null {
  if (work.linkLabel) return work.linkLabel;
  const price = priceLabel(work.price);
  return price ? `${price} Buy ▷` : null;
}

export function EmbedCode({ code }: { code: string | null }) {
  if (!code) return null;
  return (
    <div
      className="release-embed"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}

export function WorkCard({ work, preferEmbed = false }: Props) {
  const cover = [...work.images].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const href = `/${work.sectionSlug}/${work.slug}`;
  const altPrice = priceLabel(work.altPrice);
  const showAlt = workHasAltFormat(work);

  return (
    <article className="work-card">
      <div className="work-header">
        <h2 className="work-title">
          <Link href={href}>{work.title}</Link>
        </h2>
        <h2 className="work-index">
          <BackLink href="/" />
        </h2>
      </div>

      <div className="work-meta">
        <TextBlocks text={work.description} />
        {work.year ? <p className="work-meta-dim">{work.year}</p> : null}
        {work.edition ? <p className="work-meta-dim">{work.edition}</p> : null}
        {work.buyUrl && actionLabel(work) ? (
          <a
            className="buy-button"
            href={work.buyUrl}
            target="_blank"
            rel="noreferrer"
          >
            {actionLabel(work)}
          </a>
        ) : null}
        {showAlt ? (
          <>
            {work.altLabel ? (
              <p className="work-alt-inline-label">{work.altLabel}</p>
            ) : null}
            <TextBlocks text={work.altDescription} />
            {work.altEdition ? (
              <p className="work-meta-dim">{work.altEdition}</p>
            ) : null}
            {work.altBuyUrl && altPrice ? (
              <a
                className="buy-button"
                href={work.altBuyUrl}
                target="_blank"
                rel="noreferrer"
              >
                {altPrice} Buy ▷
              </a>
            ) : null}
          </>
        ) : null}
      </div>

      {cover && !(preferEmbed && work.embedCode) ? (
        <Link href={href} className="work-card-cover">
          <WorkImage
            src={cover.url}
            alt={cover.caption || work.title}
            sizes="(max-width: 860px) 92vw, 45vw"
            quality={72}
          />
        </Link>
      ) : null}

      <EmbedCode code={work.embedCode} />
    </article>
  );
}
