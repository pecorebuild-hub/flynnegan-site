"use client";

import { useState } from "react";

const CONSENT =
  "By subscribing, you consent to receive occasional email updates from Flynn Egan.";

type Props = {
  source?: string;
};

export function ArticleSubscribe({ source = "article" }: Props) {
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
        setMessage(data.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="article-subscribe">
      <p className="article-subscribe-label">Stay In Touch</p>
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
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              aria-label="Email address"
            />
            <button
              className="nav-substack-btn"
              type="submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "..." : "Subscribe"}
            </button>
          </div>
          <p className="nav-substack-legal">{CONSENT}</p>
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
