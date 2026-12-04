"use client";

import { upload } from "@vercel/blob/client";
import { useState } from "react";
import type { RitualPack } from "@/lib/types";

type CardItem = { tabName: string; image: string };
type DownloadItem = { label: string; file: string };
type KitItem = { title: string; note: string; url: string };

type RitualFormState = {
  title: string;
  subtitle: string;
  aboutIntro: string;
  aboutBackground: string;
  affirmation: string;
  safetyRulesText: string;
  cards: CardItem[];
  videoFile: string;
  downloads: DownloadItem[];
  kit: KitItem[];
  website: string;
  fetlife: string;
  fetlifeQr: string;
  quiz: string;
  taskWheel: string;
  donate: string;
};

const EMPTY_FORM: RitualFormState = {
  title: "",
  subtitle: "",
  aboutIntro: "",
  aboutBackground: "",
  affirmation: "",
  safetyRulesText:
    "Zero self-bondage or breath restriction when practicing alone.\nSet a soft timer (25–45 minutes) before entering ritual headspace.\nClose with water, warmth, and three minutes of quiet grounding.",
  cards: [{ tabName: "Preparation", image: "" }],
  videoFile: "",
  downloads: [{ label: "The Daily Canon (PDF)", file: "" }],
  kit: [],
  website: "https://gayart.studio",
  fetlife: "https://fetlife.com/Maitre_Flynn",
  fetlifeQr: "/assets/fetlife-qr.jpg",
  quiz: "https://www.gayart.studio/archetype",
  taskWheel: "#",
  donate: "https://throne.com/flynnegan",
};

function toFormState(r: RitualPack): RitualFormState {
  return {
    title: r.title,
    subtitle: r.subtitle ?? "",
    aboutIntro: r.aboutIntro ?? "",
    aboutBackground: r.aboutBackground ?? "",
    affirmation: r.affirmation ?? "",
    safetyRulesText: r.safetyRules.join("\n"),
    cards: r.cards.length ? r.cards : [{ tabName: "Preparation", image: "" }],
    videoFile: r.videoFile,
    downloads: r.downloads.length
      ? r.downloads
      : [{ label: "The Daily Canon (PDF)", file: "" }],
    kit: (r.kit ?? []).map((k) => ({
      title: k.title,
      note: k.note ?? "",
      url: k.url,
    })),
    website: r.links.website,
    fetlife: r.links.fetlife,
    fetlifeQr: r.links.fetlifeQr ?? "/assets/fetlife-qr.jpg",
    quiz: r.links.quiz ?? "https://www.gayart.studio/archetype",
    taskWheel: r.links.taskWheel ?? "#",
    donate: r.links.donate ?? "https://throne.com/flynnegan",
  };
}

export function RitualsManager({
  initialRituals,
}: {
  initialRituals: RitualPack[];
}) {
  const [rituals, setRituals] = useState<RitualPack[]>(initialRituals);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RitualFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  function update<K extends keyof RitualFormState>(
    key: K,
    value: RitualFormState[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function uploadAsset(file: File, key: string): Promise<string | null> {
    setUploadingKey(key);
    setStatus(null);
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const pathname = `uploads/${Date.now()}-${safeName}`;
      try {
        const blob = await upload(pathname, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload",
        });
        return blob.url;
      } catch {
        // Fallback to local multipart upload when BLOB_READ_WRITE_TOKEN is not set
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
    } finally {
      setUploadingKey(null);
    }
  }

  async function uploadVideoToR2(file: File) {
    setUploadingKey("video");
    setStatus(null);
    try {
      const presignResponse = await fetch(
        "/api/admin/rituals/video-upload/presign",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            contentType: file.type,
            size: file.size,
          }),
        },
      );
      const presignData = (await presignResponse.json().catch(() => ({}))) as {
        putUrl?: unknown;
        publicUrl?: unknown;
        contentType?: unknown;
        error?: string;
      };
      if (!presignResponse.ok) {
        throw new Error(presignData.error || "Could not prepare video upload.");
      }
      if (
        typeof presignData.putUrl !== "string" ||
        typeof presignData.publicUrl !== "string" ||
        typeof presignData.contentType !== "string"
      ) {
        throw new Error("The server returned an invalid R2 upload response.");
      }

      let uploadResponse: Response;
      try {
        uploadResponse = await fetch(presignData.putUrl, {
          method: "PUT",
          headers: { "Content-Type": presignData.contentType },
          body: file,
        });
      } catch {
        throw new Error(
          "Could not reach Cloudflare R2. Check that bucket CORS allows PUT from this admin origin with the Content-Type header.",
        );
      }
      if (!uploadResponse.ok) {
        throw new Error(
          `Cloudflare R2 upload failed (HTTP ${uploadResponse.status}). Check the bucket CORS settings.`,
        );
      }
      update("videoFile", presignData.publicUrl);
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Video upload failed.",
      );
    } finally {
      setUploadingKey(null);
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
        title: form.title,
        subtitle: form.subtitle,
        aboutIntro: form.aboutIntro,
        aboutBackground: form.aboutBackground,
        affirmation: form.affirmation,
        safetyRules: form.safetyRulesText
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean),
        cards: form.cards.filter((c) => c.tabName.trim() || c.image.trim()),
        videoFile: form.videoFile,
        downloads: form.downloads.filter((d) => d.label.trim() || d.file.trim()),
        kit: form.kit.filter((k) => k.title.trim() && k.url.trim()),
        links: {
          website: form.website,
          fetlife: form.fetlife,
          fetlifeQr: form.fetlifeQr,
          quiz: form.quiz,
          taskWheel: form.taskWheel,
          donate: form.donate,
        },
      };

      const res = await fetch(
        editingId ? `/api/admin/rituals/${editingId}` : "/api/admin/rituals",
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
        setRituals((prev) =>
          prev.map((r) => (r.id === editingId ? data.ritual : r)),
        );
        setStatus("Ritual updated");
      } else {
        setRituals((prev) => [data.ritual, ...prev]);
        setStatus("Ritual created");
      }
      setEditingId(null);
      setForm(EMPTY_FORM);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this ritual?")) return;
    const res = await fetch(`/api/admin/rituals/${id}`, { method: "DELETE" });
    if (res.ok) {
      setRituals((prev) => prev.filter((r) => r.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
    }
  }

  async function handleDuplicate(ritual: RitualPack) {
    setDuplicatingId(ritual.id);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/rituals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${ritual.title} (Copy)`,
          subtitle: ritual.subtitle,
          aboutIntro: ritual.aboutIntro,
          aboutBackground: ritual.aboutBackground,
          affirmation: ritual.affirmation,
          safetyRules: ritual.safetyRules,
          cards: ritual.cards,
          videoFile: ritual.videoFile,
          downloads: ritual.downloads,
          kit: ritual.kit,
          links: ritual.links,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ritual?: RitualPack;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Could not duplicate ritual.");
      }
      if (!data.ritual) {
        throw new Error("The server returned no duplicated ritual.");
      }

      const duplicated = data.ritual;
      setRituals((prev) => [duplicated, ...prev]);
      setStatus(`Created copy: ${duplicated.title}`);
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not duplicate ritual.",
      );
    } finally {
      setDuplicatingId(null);
    }
  }

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2 style={{ marginTop: 0 }}>
          {editingId ? "Edit Ritual" : "Create Ritual"}
        </h2>

        <div className="admin-field">
          <label>Ritual Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. Rite I: Stripping the Armor"
            required
          />
        </div>

        <div className="admin-field">
          <label>Subtitle</label>
          <input
            type="text"
            value={form.subtitle}
            onChange={(e) => update("subtitle", e.target.value)}
            placeholder="e.g. Surrender begins by letting go of hardness."
          />
        </div>

        <div className="admin-field">
          <label>About Intro</label>
          <textarea
            rows={3}
            value={form.aboutIntro}
            onChange={(e) => update("aboutIntro", e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label>About Background Image (optional)</label>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              value={form.aboutBackground}
              onChange={(e) => update("aboutBackground", e.target.value)}
              placeholder="Image URL or upload"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingKey === "aboutBg" ? "Uploading..." : "Upload BG"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const url = await uploadAsset(f, "aboutBg");
                  if (url) update("aboutBackground", url);
                }}
              />
            </label>
          </div>
        </div>

        <div className="admin-field">
          <label>Affirmation Quote</label>
          <textarea
            rows={2}
            value={form.affirmation}
            onChange={(e) => update("affirmation", e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label>Solo Safety Rules (one per line)</label>
          <textarea
            rows={3}
            value={form.safetyRulesText}
            onChange={(e) => update("safetyRulesText", e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label>Cards (9:16 images with tab names)</label>
          <div style={{ display: "grid", gap: "0.6rem" }}>
            {form.cards.map((card, idx) => (
              <div
                key={idx}
                style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}
              >
                <input
                  type="text"
                  value={card.tabName}
                  onChange={(e) => {
                    const next = [...form.cards];
                    next[idx] = { ...next[idx], tabName: e.target.value };
                    update("cards", next);
                  }}
                  placeholder="Tab name (e.g. Preparation)"
                  style={{ width: "180px" }}
                />
                <input
                  type="text"
                  value={card.image}
                  onChange={(e) => {
                    const next = [...form.cards];
                    next[idx] = { ...next[idx], image: e.target.value };
                    update("cards", next);
                  }}
                  placeholder="Image URL"
                  style={{ flex: 1, minWidth: "180px" }}
                />
                <label className="admin-file-btn">
                  {uploadingKey === `card-${idx}` ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAsset(f, `card-${idx}`);
                      if (url) {
                        const next = [...form.cards];
                        next[idx] = { ...next[idx], image: url };
                        update("cards", next);
                      }
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="admin-btn secondary"
                  onClick={() =>
                    update(
                      "cards",
                      form.cards.filter((_, i) => i !== idx),
                    )
                  }
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="admin-btn secondary"
            style={{ marginTop: "0.5rem" }}
            onClick={() =>
              update("cards", [...form.cards, { tabName: "", image: "" }])
            }
          >
            + Add Card
          </button>
        </div>

        <div className="admin-field">
          <label>Ritual Video (MP4 / WebM)</label>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              value={form.videoFile}
              onChange={(e) => update("videoFile", e.target.value)}
              placeholder="Video URL or upload"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingKey === "video" ? "Uploading..." : "Upload Video"}
              <input
                type="file"
                accept="video/*"
                hidden
                disabled={uploadingKey === "video"}
                onChange={async (e) => {
                  const input = e.currentTarget;
                  const f = e.target.files?.[0];
                  input.value = "";
                  if (!f) return;
                  await uploadVideoToR2(f);
                }}
              />
            </label>
          </div>
        </div>

        <div className="admin-field">
          <label>Downloads (PDF / MP3)</label>
          <div style={{ display: "grid", gap: "0.6rem" }}>
            {form.downloads.map((dl, idx) => (
              <div
                key={idx}
                style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}
              >
                <input
                  type="text"
                  value={dl.label}
                  onChange={(e) => {
                    const next = [...form.downloads];
                    next[idx] = { ...next[idx], label: e.target.value };
                    update("downloads", next);
                  }}
                  placeholder="Label (e.g. Daily Canon PDF)"
                  style={{ width: "220px" }}
                />
                <input
                  type="text"
                  value={dl.file}
                  onChange={(e) => {
                    const next = [...form.downloads];
                    next[idx] = { ...next[idx], file: e.target.value };
                    update("downloads", next);
                  }}
                  placeholder="File URL"
                  style={{ flex: 1, minWidth: "180px" }}
                />
                <label className="admin-file-btn">
                  {uploadingKey === `dl-${idx}` ? "..." : "Upload"}
                  <input
                    type="file"
                    accept=".pdf,.mp3,.zip,.epub"
                    hidden
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAsset(f, `dl-${idx}`);
                      if (url) {
                        const next = [...form.downloads];
                        next[idx] = { ...next[idx], file: url };
                        update("downloads", next);
                      }
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="admin-btn secondary"
                  onClick={() =>
                    update(
                      "downloads",
                      form.downloads.filter((_, i) => i !== idx),
                    )
                  }
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="admin-btn secondary"
            style={{ marginTop: "0.5rem" }}
            onClick={() =>
              update("downloads", [...form.downloads, { label: "", file: "" }])
            }
          >
            + Add File
          </button>
        </div>

        <div className="admin-field">
          <label>Task Wheel URL</label>
          <input
            type="text"
            value={form.taskWheel}
            onChange={(e) => update("taskWheel", e.target.value)}
            placeholder="https://..."
          />
        </div>

        {status ? (
          <p style={{ marginBottom: "0.75rem", fontSize: "0.9rem" }}>{status}</p>
        ) : null}

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="admin-btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Save Ritual" : "Create Ritual"}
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
        <h2 style={{ marginTop: 0 }}>Saved Rituals ({rituals.length})</h2>
        {rituals.length === 0 ? (
          <p style={{ opacity: 0.7 }}>No rituals created yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {rituals.map((ritual) => (
              <div
                key={ritual.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.75rem",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "4px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <strong>{ritual.title}</strong>
                  <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>
                    {ritual.cards.length} cards · {ritual.downloads.length} files
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <a
                    className="admin-btn"
                    href={`/api/admin/rituals/${ritual.id}/download`}
                  >
                    Download HTML
                  </a>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    disabled={duplicatingId !== null}
                    onClick={() => handleDuplicate(ritual)}
                  >
                    {duplicatingId === ritual.id ? "Duplicating..." : "Duplicate"}
                  </button>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    onClick={() => {
                      setEditingId(ritual.id);
                      setForm(toFormState(ritual));
                      setStatus(null);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="admin-btn secondary"
                    type="button"
                    onClick={() => handleDelete(ritual.id)}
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
