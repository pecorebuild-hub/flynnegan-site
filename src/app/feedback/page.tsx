import type { Metadata } from "next";
import { FeedbackEmbed } from "@/components/FeedbackEmbed";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Feedback",
  description: "Send feedback — questions, ideas, commissions.",
  path: "/feedback",
  noIndex: true,
});

export default function FeedbackPage() {
  return <FeedbackEmbed />;
}
