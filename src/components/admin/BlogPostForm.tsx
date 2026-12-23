"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { uploadAdminImage } from "@/lib/admin-upload";

type Props = {
  initial?: {
    id: number;
    title: string;
    slug: string;
    body: string;
    coverImage: string;
    buttonLabel: string;
    buttonUrl: string;
    published: boolean;
    date: string;
  };
};

const empty = {
  title: "",
  slug: "",
  body: "",
  coverImage: "",
  buttonLabel: "",
  buttonUrl: "",
  published: true,
};

export function BlogPostForm({ initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({ ...empty, ...initial });
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onCoverUpload(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    setUploadProgress(0);
    try {
      const url = await uploadAdminImage(file, setUploadProgress);
      update("coverImage", url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const payload = {
      title: form.title,
      slug: form.slug || undefined,
      body: form.body,
      coverImage: form.coverImage || null,
      buttonLabel: form.buttonLabel || null,
      buttonUrl: form.buttonUrl || null,
      published: form.published,
    };

    const response = await fetch(
      initial?.id ? `/api/admin/posts/${initial.id}` : "/api/admin/posts",
      {
        method: initial?.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Save failed");
      return;
    }
    router.push("/admin/blog");
    router.refresh();
  }

  return (
    <form className="admin-form admin-card" onSubmit={onSubmit}>
      <label>
        Title
        <input
          required
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </label>

      <label>
        Slug <span style={{ color: "var(--muted)" }}>(optional, auto from title)</span>
        <input
          value={form.slug}
          onChange={(e) => update("slug", e.target.value)}
          placeholder="auto"
        />
      </label>

      {initial ? (
        <p style={{ color: "var(--muted)", margin: 0 }}>
          Date: {new Date(initial.date).toLocaleString()} (set automatically)
        </p>
      ) : null}

      <label>
        Body <span style={{ color: "var(--muted)" }}>(Markdown + HTML)</span>
        <textarea
          rows={18}
          value={form.body}
          onChange={(e) => update("body", e.target.value)}
          placeholder={
            "## Heading\n\nParagraph with [a link](https://example.com).\n\n- list item\n- another item\n\n> quote"
          }
          style={{ fontFamily: "monospace", fontSize: "0.9rem" }}
        />
      </label>
      <p style={{ color: "var(--muted)", margin: "-0.5rem 0 0", fontSize: "0.85rem" }}>
        Supports markdown: ## headings, - / 1. lists, [links](url), **bold**,
        *italic*, &gt; quotes, ``` code — and inline HTML.
      </p>

      <div>
        <strong>Cover image (optional)</strong>
        <label className={`admin-file${uploading ? " is-busy" : ""}`}>
          <span className="admin-file-btn">
            {uploading ? `Uploading ${uploadProgress}%` : "Choose image"}
          </span>
          <span className="admin-file-hint">
            PNG, JPG, WebP — shown on the blog list and post page
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              void onCoverUpload(e.target.files);
              e.target.value = "";
            }}
            disabled={uploading}
          />
        </label>
        {form.coverImage ? (
          <div className="admin-image-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="admin-thumb"
              src={form.coverImage}
              alt=""
              referrerPolicy="no-referrer"
            />
            <div className="admin-image-fields">
              <input
                placeholder="Image URL"
                value={form.coverImage}
                onChange={(e) => update("coverImage", e.target.value)}
              />
            </div>
            <button
              type="button"
              className="admin-btn secondary"
              onClick={() => update("coverImage", "")}
            >
              Remove
            </button>
          </div>
        ) : null}
      </div>

      <div style={{ display: "grid", gap: "0.75rem" }}>
        <strong>Button (optional)</strong>
        <label>
          Button label
          <input
            value={form.buttonLabel}
            onChange={(e) => update("buttonLabel", e.target.value)}
            placeholder="Listen on Bandcamp"
          />
        </label>
        <label>
          Button URL
          <input
            value={form.buttonUrl}
            onChange={(e) => update("buttonUrl", e.target.value)}
            placeholder="https://…"
          />
        </label>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => update("published", e.target.checked)}
        />
        Published
      </label>

      {error ? <p style={{ color: "#f66" }}>{error}</p> : null}

      <button className="admin-btn" type="submit">
        Save
      </button>
    </form>
  );
}
