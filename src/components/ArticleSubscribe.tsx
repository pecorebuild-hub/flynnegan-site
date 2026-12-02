"use client";

import { useState } from "react";
import type { ArticleLocale } from "@/lib/articles";

const COPY = {
  en: {
    label: "Stay In Touch",
    placeholder: "Enter your email",
    button: "Subscribe",
    consent:
      "By subscribing, you consent to receive occasional email updates from Flynn Egan.",
    success: "Thank you for subscribing!",
    error: "Something went wrong. Please try again.",
  },
  fr: {
    label: "Rester en contact",
    placeholder: "Votre email",
    button: "S'abonner",
    consent:
      "En vous inscrivant, vous consentez à recevoir occasionnellement des emails de Flynn Egan.",
    success: "Merci pour votre inscription !",
    error: "Une erreur est survenue. Veuillez réessayer.",
  },
} as const;

type Props = {
  source?: string;
  locale?: ArticleLocale;
};

export function ArticleSubscribe({
  source = "article",
  locale = "en",
}: Props) {
  const copy = COPY[locale];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setMessage(data.message || copy.success);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || copy.error);
      }
    } catch {
      setStatus("error");
      setMessage(copy.error);
    }
  }

  return (
    <div className="article-subscribe">
      <p className="article-subscribe-label">{copy.label}</p>
      {status === "success" ? (
        <p className="nav-substack-done" role="status">
          {message}
        </p>
      ) : (
        <form className="nav-substack-form" onSubmit={handleSubmit}>
          <div className="nav-substack-row">
            <input
              className="nav-substack-input"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder={copy.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              aria-label={copy.placeholder}
            />
            <button
              className="nav-substack-btn"
              type="submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "..." : copy.button}
            </button>
          </div>
          <p className="article-subscribe-legal">{copy.consent}</p>
          {status === "error" && message ? (
            <p
              role="alert"
              style={{
                margin: "0.25rem 0 0",
                color: "#f87171",
                fontSize: "0.8rem",
              }}
            >
              {message}
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}
