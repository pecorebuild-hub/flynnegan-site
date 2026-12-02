"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArticleSubscribe } from "@/components/ArticleSubscribe";
import { WorkImage } from "@/components/WorkImage";
import {
  QUIZ_META,
  QUIZ_QUESTIONS,
  QUIZ_RESULTS,
  scoreQuiz,
  type QuizLetter,
  type ResolvedArtwork,
} from "@/lib/quiz";

type ResolvedOption = {
  letter: QuizLetter;
  text: string;
  artwork: ResolvedArtwork | null;
};

type ResolvedQuestion = {
  id: number;
  prompt: string;
  options: ResolvedOption[];
};

type Props = {
  questions: ResolvedQuestion[];
  resultArt: Record<QuizLetter, ResolvedArtwork | null>;
};

type Phase = "intro" | "questions" | "result";

export function ArchetypeQuiz({ questions, resultArt }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizLetter[]>([]);

  const result = useMemo(
    () => (answers.length === questions.length ? scoreQuiz(answers) : null),
    [answers, questions.length],
  );

  function start() {
    setPhase("questions");
    setIndex(0);
    setAnswers([]);
  }

  function choose(letter: QuizLetter) {
    const next = [...answers.slice(0, index), letter];
    setAnswers(next);
    if (index + 1 >= questions.length) {
      setPhase("result");
    } else {
      setIndex(index + 1);
    }
  }

  function retake() {
    setPhase("intro");
    setIndex(0);
    setAnswers([]);
  }

  if (phase === "intro") {
    return (
      <div className="quiz">
        <header className="article-header">
          <p className="article-kicker">Quiz</p>
          <h1 className="page-heading">{QUIZ_META.headline}</h1>
        </header>
        <p className="lede">{QUIZ_META.intro}</p>
        <button type="button" className="quiz-start" onClick={start}>
          Begin the study
        </button>
      </div>
    );
  }

  if (phase === "result" && result) {
    const art = resultArt[result.letter];
    return (
      <div className="quiz quiz-result">
        <header className="article-header">
          <p className="article-kicker">Your archetype</p>
          <h1 className="page-heading">{result.title}</h1>
        </header>

        {art ? (
          <figure className="quiz-result-figure">
            <Link href={art.href}>
              <WorkImage
                src={art.src}
                alt={art.alt}
                className="quiz-result-image"
                sizes="(max-width: 860px) 100vw, 42rem"
                priority
              />
            </Link>
            <figcaption>{art.caption}</figcaption>
          </figure>
        ) : null}

        <h2>Your Archetype</h2>
        <p>{result.archetype}</p>

        <h2>Your Next Step</h2>
        <p>{result.cta}</p>

        {result.ctaLinks?.length ? (
          <p className="quiz-result-links">
            {result.ctaLinks.map((link, i) => (
              <span key={link.href}>
                {i > 0 ? " · " : null}
                <Link href={link.href}>{link.label}</Link>
              </span>
            ))}
          </p>
        ) : null}

        <hr className="rule" />

        <ArticleSubscribe source={`quiz:${result.id}`} />

        <p className="quiz-result-note">
          Prefer a direct introduction?{" "}
          <Link
            href={`/contact?result=${encodeURIComponent(result.title)}`}
          >
            Write with your quiz result
          </Link>
          .
        </p>

        <button type="button" className="quiz-retake" onClick={retake}>
          Retake the quiz
        </button>
      </div>
    );
  }

  const question = questions[index];
  const progress = `${index + 1} / ${questions.length}`;

  return (
    <div className="quiz">
      <div className="quiz-progress" aria-live="polite">
        Question {progress}
      </div>
      <h1 className="quiz-question">{question.prompt}</h1>

      <div className="quiz-options" role="list">
        {question.options.map((option) => (
          <button
            key={option.letter}
            type="button"
            className="quiz-option"
            role="listitem"
            onClick={() => choose(option.letter)}
          >
            {option.artwork ? (
              <span className="quiz-option-art">
                <WorkImage
                  src={option.artwork.src}
                  alt={option.artwork.alt}
                  className="quiz-option-image"
                  sizes="(max-width: 860px) 42vw, 11rem"
                />
              </span>
            ) : null}
            <span className="quiz-option-body">
              <span className="quiz-option-letter">{option.letter}</span>
              <span className="quiz-option-text">{option.text}</span>
              {option.artwork ? (
                <span className="quiz-option-caption">
                  {option.artwork.caption}
                </span>
              ) : null}
            </span>
          </button>
        ))}
      </div>

      {index > 0 ? (
        <button
          type="button"
          className="quiz-back"
          onClick={() => {
            setIndex(index - 1);
            setAnswers((prev) => prev.slice(0, index));
          }}
        >
          Previous
        </button>
      ) : null}
    </div>
  );
}

/** Expose result titles for JSON-LD builders. */
export const QUIZ_RESULT_TITLES = Object.values(QUIZ_RESULTS).map((r) => r.title);
