"use client";

import { useState } from "react";
import {
  MAX_EDGING_GAME_IMAGES,
  MIN_EDGING_GAME_IMAGES,
} from "@/lib/edging-game-rules";
import type { EdgingGame } from "@/lib/types";

type EdgingGameForm = {
  name: string;
  description: string;
  images: string[];
  audioUrl: string;
};

const DEFAULT_DESCRIPTION = [
  "Hands to the Desk! is the second nocturnal interactive game created by Maitre Flynn.",
  "Rub away the mist and blur to uncover what lies beneath—but push your tension too far, or linger too long, and Maitre Flynn will lock your hands away from the glass until he decides whether you earn release.",
].join("\n\n");

function createEmptyForm(): EdgingGameForm {
  return {
    name: "Hands to the Desk!",
    description: DEFAULT_DESCRIPTION,
    images: Array.from({ length: MIN_EDGING_GAME_IMAGES }, () => ""),
    audioUrl: "",
  };
}

function toFormState(game: EdgingGame): EdgingGameForm {
  return {
    name: game.name,
    description: game.description,
    images: [...game.images],
    audioUrl: game.audioUrl ?? "",
  };
}

function getErrorMessage(data: unknown, fallback: string): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }
  return fallback;
}

export function EdgingGamesManager({
  initialEdgingGames,
}: {
  initialEdgingGames: EdgingGame[];
}) {
  const [edgingGames, setEdgingGames] = useState(initialEdgingGames);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);
  const [form, setForm] = useState<EdgingGameForm>(createEmptyForm);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  function update<K extends keyof EdgingGameForm>(
    key: K,
    value: EdgingGameForm[K],
  ) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function updateImage(index: number, imageUrl: string) {
    const images = [...form.images];
    images[index] = imageUrl;
    update("images", images);
  }

  async function uploadToR2(file: File): Promise<string | null> {
    setStatus(null);
    try {
      const presignResponse = await fetch(
        "/api/admin/edging-games/upload/presign",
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
        throw new Error(presignData.error || "Could not prepare upload.");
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
      return presignData.publicUrl;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed.");
      return null;
    }
  }

  async function uploadFile(file: File, key: string): Promise<string | null> {
    setUploadingKey(key);
    try {
      return await uploadToR2(file);
    } finally {
      setUploadingKey(null);
    }
  }

  async function uploadImages(files: File[]) {
    if (files.length === 0) return;
    let images = [...form.images];
    let uploaded = 0;
    setUploadingKey("images");
    setStatus(null);

    try {
      for (const file of files) {
        const emptyIndex = images.findIndex((imageUrl) => !imageUrl.trim());
        if (emptyIndex === -1 && images.length >= MAX_EDGING_GAME_IMAGES) {
          break;
        }
        const url = await uploadToR2(file);
        if (!url) {
          update("images", images);
          return;
        }
        if (emptyIndex === -1) images = [...images, url];
        else {
          images = [...images];
          images[emptyIndex] = url;
        }
        uploaded += 1;
        update("images", images);
      }

      const skipped = files.length - uploaded;
      if (skipped > 0) {
        setStatus(
          `Uploaded ${uploaded} image${uploaded === 1 ? "" : "s"}. ${skipped} skipped because an edging game holds at most ${MAX_EDGING_GAME_IMAGES}.`,
        );
      }
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const response = await fetch(
        editingId
          ? `/api/admin/edging-games/${encodeURIComponent(editingId)}`
          : "/api/admin/edging-games",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = (await response.json().catch(() => ({}))) as {
        edgingGame?: EdgingGame;
        error?: string;
      };
      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Could not save edging game."));
      }
      if (!data.edgingGame) {
        throw new Error("The server returned no edging game.");
      }
      const savedGame = data.edgingGame;

      if (editingId) {
        setEdgingGames((previous) =>
          previous.map((game) => (game.id === editingId ? savedGame : game)),
        );
        setStatus("Edging game updated.");
      } else {
        setEdgingGames((previous) => [savedGame, ...previous]);
        setStatus("Edging game created.");
      }
      setEditingId(null);
      setForm(createEmptyForm());
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not save edging game.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(game: EdgingGame) {
    if (!confirm(`Delete "${game.name}"?`)) return;
    setStatus(null);
    try {
      const response = await fetch(
        `/api/admin/edging-games/${encodeURIComponent(game.id)}`,
        { method: "DELETE" },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Could not delete edging game."));
      }
      setEdgingGames((previous) =>
        previous.filter((item) => item.id !== game.id),
      );
      if (editingId === game.id) {
        setEditingId(null);
        setForm(createEmptyForm());
      }
      setStatus("Edging game deleted.");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not delete edging game.",
      );
    }
  }

  async function handleDuplicate(game: EdgingGame) {
    setDuplicatingId(game.id);
    setStatus(null);
    try {
      const suffix = " (Copy)";
      const name =
        game.name.length + suffix.length <= 120
          ? `${game.name}${suffix}`
          : `${game.name.slice(0, 120 - suffix.length)}${suffix}`;
      const response = await fetch("/api/admin/edging-games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description: game.description,
          images: game.images,
          audioUrl: game.audioUrl ?? "",
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        edgingGame?: EdgingGame;
        error?: string;
      };
      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Could not duplicate edging game."));
      }
      if (!data.edgingGame) {
        throw new Error("The server returned no duplicated edging game.");
      }
      setEdgingGames((previous) => [data.edgingGame as EdgingGame, ...previous]);
      setStatus(`Created copy: ${data.edgingGame.name}`);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not duplicate edging game.",
      );
    } finally {
      setDuplicatingId(null);
    }
  }

  function editGame(game: EdgingGame) {
    setEditingId(game.id);
    setForm(toFormState(game));
    setStatus(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(createEmptyForm());
    setStatus(null);
  }

  const busy = saving || uploadingKey !== null || duplicatingId !== null;

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2 style={{ marginTop: 0 }}>
          {editingId ? "Edit Edging Game" : "Create Edging Game"}
        </h2>
        <div className="admin-field">
          <label htmlFor="edging-game-name">Name</label>
          <input
            id="edging-game-name"
            type="text"
            maxLength={120}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            required
          />
        </div>
        <div className="admin-field">
          <label htmlFor="edging-game-description">Description</label>
          <textarea
            id="edging-game-description"
            rows={5}
            maxLength={3000}
            value={form.description}
            onChange={(event) => update("description", event.target.value)}
            required
          />
          <p className="admin-help">
            Shown in the About window. A blank line starts a new paragraph.
          </p>
        </div>

        <div className="admin-field">
          <label htmlFor="edging-game-audio-url">Audio</label>
          <p className="admin-help">
            Leave empty to use the built-in ambient sound. Upload a file to
            replace it.
          </p>
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <input
              id="edging-game-audio-url"
              type="text"
              value={form.audioUrl}
              onChange={(event) => update("audioUrl", event.target.value)}
              placeholder="Default ambient sound"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingKey === "audio" ? "Uploading..." : "Upload audio"}
              <input
                type="file"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/flac,.mp3,.wav,.ogg,.flac"
                hidden
                disabled={busy}
                onChange={async (event) => {
                  const input = event.currentTarget;
                  const file = input.files?.[0];
                  input.value = "";
                  if (!file) return;
                  const url = await uploadFile(file, "audio");
                  if (url) update("audioUrl", url);
                }}
              />
            </label>
            {form.audioUrl && (
              <button
                className="admin-btn secondary"
                type="button"
                disabled={busy}
                onClick={() => update("audioUrl", "")}
              >
                Use default audio
              </button>
            )}
          </div>
        </div>

        <hr className="admin-divider" />
        <h3 className="admin-subheading">
          Images ({form.images.length}/{MAX_EDGING_GAME_IMAGES})
        </h3>
        <p className="admin-help">
          Add {MIN_EDGING_GAME_IMAGES}–{MAX_EDGING_GAME_IMAGES} images. They are
          stored on Cloudflare R2 and linked from the downloaded game.
        </p>
        <label className="admin-file-btn">
          {uploadingKey === "images" ? "Uploading..." : "Upload images"}
          <input
            type="file"
            accept="image/*"
            multiple
            hidden
            disabled={busy}
            onChange={async (event) => {
              const input = event.currentTarget;
              const files = input.files ? Array.from(input.files) : [];
              input.value = "";
              await uploadImages(files);
            }}
          />
        </label>

        <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
          {form.images.map((imageUrl, index) => (
            <fieldset
              key={index}
              style={{
                minWidth: 0,
                margin: 0,
                padding: "1rem 0 0",
                border: 0,
                borderTop: "1px solid #ddd",
              }}
            >
              <legend style={{ padding: "0 0.5rem 0 0", fontWeight: 600 }}>
                Image {index + 1}
              </legend>
              <div className="admin-field">
                <label htmlFor={`edging-image-${index}`}>Image URL</label>
                <div
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    id={`edging-image-${index}`}
                    type="text"
                    value={imageUrl}
                    onChange={(event) => updateImage(index, event.target.value)}
                    placeholder="Image URL or upload"
                    style={{ flex: 1, minWidth: "220px" }}
                    required
                  />
                  <label className="admin-file-btn">
                    {uploadingKey === `image-${index}`
                      ? "Uploading..."
                      : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={busy}
                      onChange={async (event) => {
                        const input = event.currentTarget;
                        const file = input.files?.[0];
                        input.value = "";
                        if (!file) return;
                        const url = await uploadFile(file, `image-${index}`);
                        if (url) updateImage(index, url);
                      }}
                    />
                  </label>
                  {form.images.length > MIN_EDGING_GAME_IMAGES && (
                    <button
                      className="admin-btn secondary"
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        update(
                          "images",
                          form.images.filter(
                            (_, imageIndex) => imageIndex !== index,
                          ),
                        )
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
                {imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl}
                    alt={`Image ${index + 1} preview`}
                    style={{
                      width: 96,
                      height: 128,
                      marginTop: "0.6rem",
                      objectFit: "cover",
                      border: "1px solid #ccc",
                    }}
                  />
                )}
              </div>
            </fieldset>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <button
            className="admin-btn secondary"
            type="button"
            disabled={form.images.length >= MAX_EDGING_GAME_IMAGES || busy}
            onClick={() => update("images", [...form.images, ""])}
          >
            Add image
          </button>
        </div>

        {status && (
          <p role="status" style={{ margin: "1rem 0 0" }}>
            {status}
          </p>
        )}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginTop: "1rem",
          }}
        >
          <button className="admin-btn" type="submit" disabled={busy}>
            {saving
              ? "Saving..."
              : editingId
                ? "Update Edging Game"
                : "Save Edging Game"}
          </button>
          {editingId && (
            <button
              className="admin-btn secondary"
              type="button"
              disabled={busy}
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section aria-label="Saved edging games">
        <h2>Saved Edging Games</h2>
        {edgingGames.length === 0 ? (
          <p className="admin-card">
            No edging games yet. Create one above with at least{" "}
            {MIN_EDGING_GAME_IMAGES} images.
          </p>
        ) : (
          edgingGames.map((game) => (
            <article className="admin-card" key={game.id}>
              <h3 style={{ marginTop: 0 }}>{game.name}</h3>
              <p>{game.description}</p>
              <p>
                {game.images.length} images
                {game.audioUrl ? " · custom audio" : " · default audio"}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                <a
                  className="admin-btn"
                  href={`/api/admin/edging-games/${encodeURIComponent(game.id)}/download`}
                >
                  Download HTML
                </a>
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={busy}
                  onClick={() => void handleDuplicate(game)}
                >
                  {duplicatingId === game.id ? "Duplicating..." : "Duplicate"}
                </button>
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={busy}
                  onClick={() => editGame(game)}
                >
                  Edit
                </button>
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={busy}
                  onClick={() => void handleDelete(game)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
