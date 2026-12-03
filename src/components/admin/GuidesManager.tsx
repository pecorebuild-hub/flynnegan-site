"use client";

import { upload } from "@vercel/blob/client";
import { useState } from "react";
import type { GuideProduct } from "@/lib/types";

type GuideFormState = {
  title: string;
  coverImage: string;
  description: string;
  price: string;
  isFree: boolean;
  actionType: "link" | "file";
  buyUrl: string;
  fileUrl: string;
  fileName: string;
  buttonLabel: string;
  published: boolean;
};

const EMPTY_FORM: GuideFormState = {
  title: "",
  coverImage: "",
  description: "",
  price: "",
  isFree: false,
  actionType: "link",
  buyUrl: "",
  fileUrl: "",
  fileName: "",
  buttonLabel: "",
  published: true,
};

function toFormState(guide: GuideProduct): GuideFormState {
  return {
    title: guide.title,
    coverImage: guide.coverImage,
    description: guide.description,
    price: guide.isFree ? "" : guide.price,
    isFree: guide.isFree,
    actionType: guide.actionType,
    buyUrl: guide.buyUrl ?? "",
    fileUrl: guide.fileUrl ?? "",
    fileName: guide.fileName ?? "",
    buttonLabel: guide.buttonLabel ?? "",
    published: guide.published,
  };
}

export function GuidesManager({
  initialGuides,
}: {
  initialGuides: GuideProduct[];
}) {
  const [guides, setGuides] = useState<GuideProduct[]>(initialGuides);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<GuideFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  function update<K extends keyof GuideFormState>(
    key: K,
    value: GuideFormState[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function uploadAsset(file: File): Promise<string | null> {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const pathname = `uploads/${Date.now()}-${safeName}`;
    try {
      const blob = await upload(pathname, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
      });
      return blob.url;
    } catch {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setStatus(err.error || "Upload failed");
        return null;
      }
      const data = await res.json();
      return data.url ?? null;
    }
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setStatus(null);
    try {
      const url = await uploadAsset(file);
      if (url) update("coverImage", url);
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    setStatus(null);
    try {
      const url = await uploadAsset(file);
      if (url) {
        update("fileUrl", url);
        update("fileName", file.name);
      }
    } finally {
      setUploadingFile(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) {
      setStatus("Title is required");
      return;
    }
    setSaving(true);
    setStatus(null);
    try {
      const payload = {
        ...form,
        price: form.isFree ? "Free" : form.price,
      };
      const res = await fetch(
        editingId ? `/api/admin/guides/${editingId}` : "/api/admin/guides",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setStatus(err.error || "Save failed");
        return;
      }
      const data = await res.json();
      if (editingId) {
        setGuides((prev) =>
          prev.map((g) => (g.id === editingId ? data.guide : g)),
        );
        setStatus("Guide updated");
      } else {
        setGuides((prev) => [...prev, data.guide]);
        setStatus("Guide added");
      }
      setEditingId(null);
      setForm(EMPTY_FORM);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this guide?")) return;
    const res = await fetch(`/api/admin/guides/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGuides((prev) => prev.filter((g) => g.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
    }
  }

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2 style={{ marginTop: 0 }}>
          {editingId ? "Edit Guide" : "Add Guide"}
        </h2>

        <div className="admin-field">
          <label>Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. The Nocturnal Feminization Grimoire"
            required
          />
        </div>

        <div className="admin-field">
          <label>Cover Image</label>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              value={form.coverImage}
              onChange={(e) => update("coverImage", e.target.value)}
              placeholder="https://... or upload below"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingCover ? "Uploading..." : "Upload Cover"}
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                hidden
              />
            </label>
          </div>
          {form.coverImage ? (
            <img
              src={form.coverImage}
              alt="Cover preview"
              style={{
                marginTop: "0.65rem",
                maxWidth: "180px",
                maxHeight: "180px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
            />
          ) : null}
        </div>

        <div className="admin-field">
          <label>
            Description (lines starting with <code>- </code> or <code>* </code> render as a bullet list)
          </label>
          <textarea
            rows={6}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder={"A 5-part self-guided ritual manual.\n- Written protocol & posture\n- Safety & solo aftercare"}
          />
        </div>

        <div className="admin-field" style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.45rem", margin: 0 }}>
            <input
              type="checkbox"
              checked={form.isFree}
              onChange={(e) => update("isFree", e.target.checked)}
            />
            Free
          </label>

          {!form.isFree ? (
            <div style={{ flex: 1, minWidth: "160px" }}>
              <input
                type="text"
                value={form.price}
                onChange={(e) => update("price", e.target.value)}
                placeholder="Price (e.g. $24 or €19)"
              />
            </div>
          ) : null}

          <div style={{ flex: 1, minWidth: "180px" }}>
            <input
              type="text"
              value={form.buttonLabel}
              onChange={(e) => update("buttonLabel", e.target.value)}
              placeholder="Button label (optional, e.g. Buy or Download)"
            />
          </div>
        </div>

        <div className="admin-field">
          <label>Button Action</label>
          <div style={{ display: "flex", gap: "1.25rem", marginBottom: "0.65rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", margin: 0 }}>
              <input
                type="radio"
                name="actionType"
                checked={form.actionType === "link"}
                onChange={() => update("actionType", "link")}
              />
              External / Internal Link
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", margin: 0 }}>
              <input
                type="radio"
                name="actionType"
                checked={form.actionType === "file"}
                onChange={() => update("actionType", "file")}
              />
              Attach Downloadable File
            </label>
          </div>

          {form.actionType === "link" ? (
            <input
              type="text"
              value={form.buyUrl}
              onChange={(e) => update("buyUrl", e.target.value)}
              placeholder="https://... (checkout or external link)"
            />
          ) : (
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
              <input
                type="text"
                value={form.fileUrl}
                onChange={(e) => update("fileUrl", e.target.value)}
                placeholder="File URL or upload a file"
                style={{ flex: 1, minWidth: "220px" }}
              />
              <label className="admin-file-btn">
                {uploadingFile ? "Uploading..." : "Upload File"}
                <input
                  type="file"
                  accept=".pdf,.epub,.zip,.txt,.docx"
                  onChange={handleFileUpload}
                  hidden
                />
              </label>
              {form.fileName ? (
                <span style={{ fontSize: "0.85rem", opacity: 0.8 }}>
                  {form.fileName}
                </span>
              ) : null}
            </div>
          )}
        </div>

        <div className="admin-field">
          <label style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => update("published", e.target.checked)}
            />
            Published
          </label>
        </div>

        {status ? (
          <p style={{ marginBottom: "0.75rem", fontSize: "0.9rem" }}>{status}</p>
        ) : null}

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="admin-btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Save Changes" : "Add Guide"}
          </button>
          {editingId ? (
            <button
              className="admin-btn secondary"
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="admin-card">
        <h2 style={{ marginTop: 0 }}>Guides ({guides.length})</h2>
        {guides.length === 0 ? (
          <p style={{ opacity: 0.7 }}>No guides added yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {guides.map((guide) => (
              <div
                key={guide.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.75rem",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "4px",
                }}
              >
                <div style={{ display: "flex", gap: "0.85rem", alignItems: "center" }}>
                  {guide.coverImage ? (
                    <img
                      src={guide.coverImage}
                      alt={guide.title}
                      style={{
                        width: "56px",
                        height: "56px",
                        objectFit: "cover",
                        borderRadius: "3px",
                      }}
                    />
                  ) : null}
                  <div>
                    <strong>{guide.title}</strong>
                    <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>
                      {guide.isFree ? "Free" : guide.price || "No price"} ·{" "}
                      {guide.actionType === "file" ? "File download" : "Link"} ·{" "}
                      {guide.published ? "Published" : "Draft"}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    onClick={() => {
                      setEditingId(guide.id);
                      setForm(toFormState(guide));
                      setStatus(null);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    onClick={() => handleDelete(guide.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
