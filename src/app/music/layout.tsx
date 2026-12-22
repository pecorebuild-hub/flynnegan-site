import type { Metadata } from "next";
import {
  MUSIC_SITE_DESCRIPTION,
  MUSIC_SITE_NAME,
  MUSIC_SITE_TAGLINE,
  MUSIC_SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(MUSIC_SITE_URL),
  title: {
    default: `${MUSIC_SITE_NAME} — ${MUSIC_SITE_TAGLINE}`,
    template: `%s | ${MUSIC_SITE_NAME}`,
  },
  description: MUSIC_SITE_DESCRIPTION,
  alternates: { canonical: MUSIC_SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: MUSIC_SITE_URL,
    siteName: MUSIC_SITE_NAME,
    title: `${MUSIC_SITE_NAME} — ${MUSIC_SITE_TAGLINE}`,
    description: MUSIC_SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: `${MUSIC_SITE_NAME} — ${MUSIC_SITE_TAGLINE}`,
    description: MUSIC_SITE_DESCRIPTION,
  },
};

export default function MusicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
