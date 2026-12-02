import type { Metadata } from "next";
import { ArchetypeQuiz } from "@/components/ArchetypeQuiz";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { getNavSections, getSiteMeta, readContent } from "@/lib/content/store";
import {
  QUIZ_META,
  QUIZ_QUESTIONS,
  QUIZ_RESULTS,
  resolveQuizArtwork,
  type QuizLetter,
  type ResolvedArtwork,
} from "@/lib/quiz";
import { absoluteUrl, buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: QUIZ_META.metaTitle,
  description: QUIZ_META.metaDescription,
  path: QUIZ_META.path,
  keywords: [...QUIZ_META.keywords],
  absoluteTitle: true,
});

function quizJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: QUIZ_META.headline,
    description: QUIZ_META.metaDescription,
    url: absoluteUrl(QUIZ_META.path),
    inLanguage: "en-US",
    isAccessibleForFree: true,
    educationalLevel: "adult",
    about: QUIZ_META.keywords.map((name) => ({
      "@type": "Thing",
      name,
    })),
    author: {
      "@type": "Person",
      name: "Flynn Egan",
      url: SITE_URL,
    },
    hasPart: QUIZ_QUESTIONS.map((q) => ({
      "@type": "Question",
      name: q.prompt,
      suggestedAnswer: q.options.map((o) => ({
        "@type": "Answer",
        text: `${o.letter}. ${o.text}`,
      })),
    })),
  };
}

export default async function ArchetypePage() {
  const [sections, site, content] = await Promise.all([
    getNavSections(),
    getSiteMeta(),
    readContent(),
  ]);

  const questions = QUIZ_QUESTIONS.map((question) => ({
    id: question.id,
    prompt: question.prompt,
    options: question.options.map((option) => ({
      letter: option.letter,
      text: option.text,
      artwork: resolveQuizArtwork(content.works, option.artwork),
    })),
  }));

  const resultArt = Object.fromEntries(
    (Object.keys(QUIZ_RESULTS) as QuizLetter[]).map((letter) => [
      letter,
      resolveQuizArtwork(content.works, QUIZ_RESULTS[letter].artwork),
    ]),
  ) as Record<QuizLetter, ResolvedArtwork | null>;

  return (
    <SiteShell
      sections={sections}
      activeSection="bdsm-practice/quizzes"
      brandTitle={site.title}
      tagline={site.tagline}
    >
      <JsonLd data={quizJsonLd()} />
      <div className="page-prose article-prose">
        <ArchetypeQuiz questions={questions} resultArt={resultArt} />
      </div>
    </SiteShell>
  );
}
