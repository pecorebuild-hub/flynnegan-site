import { headers } from "next/headers";
import { JsonLd } from "@/components/JsonLd";
import {
  musicGroupJsonLd,
  musicSiteJsonLd,
  personJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

const MUSIC_HOST_PREFIX = "falseequivalence.";

/** Emits the right schema.org graph depending on which host served the page. */
export async function HostJsonLd() {
  const host = (await headers()).get("host") || "";
  if (host.startsWith(MUSIC_HOST_PREFIX)) {
    return (
      <>
        <JsonLd data={musicGroupJsonLd()} />
        <JsonLd data={musicSiteJsonLd()} />
      </>
    );
  }
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
    </>
  );
}
