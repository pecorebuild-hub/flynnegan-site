import type { Metadata } from "next";
import { FeedbackEmbed } from "@/components/FeedbackEmbed";
import { buildPageMetadata } from "@/lib/seo";
import {
  MUSIC_SITE_NAME,
  MUSIC_SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Feedback",
  description: `Send feedback to ${MUSIC_SITE_NAME}.`,
  path: "/feedback",
  baseUrl: MUSIC_SITE_URL,
  siteName: MUSIC_SITE_NAME,
  noIndex: true,
});

export default function MusicFeedbackPage() {
  return <FeedbackEmbed />;
}
