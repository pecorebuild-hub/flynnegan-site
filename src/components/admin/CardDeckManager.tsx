"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MAX_CARD_DECK_CARDS,
  MIN_CARD_DECK_CARDS,
} from "@/lib/card-deck-rules";
import type { CardDeck, CardDeckCard } from "@/lib/types";

type CardDeckForm = {
  name: string;
  description: string;
  cards: CardDeckCard[];
  cardBackUrl: string;
  audioUrl: string;
};

const DEFAULT_AUDIO_URL = "/assets/card-deck/ambient.mp3";

const DEFAULT_CARD_TASKS = [
  {
    task: "Run the tip of your tongue slowly along your lower lip, stroke your collarbone, then lightly bite your own finger while holding eye contact with the screen as if waiting for the bite.",
    softTask:
      "Rest two fingertips lightly against your neck for 20 seconds and breathe slowly without looking away.",
  },
  {
    task: "Trace one slow, deliberate hand down your own body from chest to stomach or thigh moving as if vampire venom is making your skin burn.",
    softTask:
      "Let your hand rest warm over your chest and take three deep, unhurried breaths.",
  },
  {
    task: "Put on stockings, lace, or a choker and adjust it with slow, deliberately sensual movements without taking your eyes off the screen.",
    softTask:
      "Smooth down whatever soft fabric you are wearing right now with slow, attentive hands.",
  },
  {
    task: "Press your palm against your neck or chest to feel your racing pulse, part your lips slightly, and hold completely still for 30 seconds.",
    softTask:
      "Hold your wrist with your opposite hand and count ten steady heartbeats in silence.",
  },
  {
    task: "Whisper aloud into the quiet room: “Yes, Master” or “I’m yours” in the softest, most breathy voice you can manage.",
    softTask:
      "Mouth the words “I’m yours” silently in the dark without breaking posture.",
  },
  {
    task: "Run your fingers along your neck and collar line as if checking the mark of a bite, then shift into a more open, submissive posture.",
    softTask:
      "Tilt your head slightly to expose your throat for 15 seconds in quiet stillness.",
  },
  {
    task: "Remain in your chosen outfit and posture for one full minute after the sound fades, slowly tracing your fingertips along your thigh.",
    softTask:
      "Stay motionless for 30 seconds with your eyes half-closed, letting the tension settle.",
  },
  {
    task: "Kneel or sit openly in your chosen lace or choker, place both hands on your thighs, whisper “Take whatever you want, Master,” and hold the pose for a full 30-second count.",
    softTask:
      "Keep your hands resting openly on your thighs and hold a steady, submissive gaze for 30 seconds.",
  },
];

function createNewCardDeckForm(): CardDeckForm {
  return {
    name: "The Blood Deck: Vol. I",
    description:
      "A nocturnal interactive card oracle created by Master Flynn blending dark romanticism, aesthetic sissification, and sensual obedience.",
    cards: DEFAULT_CARD_TASKS.map((card) => ({ imageUrl: "", ...card })),
    cardBackUrl: "",
    audioUrl: DEFAULT_AUDIO_URL,
  };
}

function toFormState(cardDeck: CardDeck): CardDeckForm {
  return {
    name: cardDeck.name,
    description: cardDeck.description,
    cards: cardDeck.cards.map((card) => ({ ...card })),
    cardBackUrl: cardDeck.cardBackUrl ?? "",
    audioUrl: cardDeck.audioUrl ?? "",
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

export function CardDeckManager({
  initialCardDecks,
}: {
  initialCardDecks: CardDeck[];
}) {
  const [cardDecks, setCardDecks] = useState(initialCardDecks);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CardDeckForm>(createNewCardDeckForm);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  function update<K extends keyof CardDeckForm>(
    key: K,
    value: CardDeckForm[K],
  ) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function updateCard(index: number, patch: Partial<CardDeckCard>) {
    const cards = [...form.cards];
    cards[index] = { ...cards[index], ...patch };
    update("cards", cards);
  }

  async function uploadToR2(file: File, key: string): Promise<string | null> {
    setUploadingKey(key);
    setStatus(null);
    try {
      const presignResponse = await fetch(
        "/api/admin/card-decks/upload/presign",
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
      setStatus(
        error instanceof Error ? error.message : "Upload failed.",
      );
      return null;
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
          ? `/api/admin/card-decks/${encodeURIComponent(editingId)}`
          : "/api/admin/card-decks",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = (await response.json().catch(() => ({}))) as {
        cardDeck?: CardDeck;
        error?: string;
      };
      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Could not save card deck."));
      }
      if (!data.cardDeck) {
        throw new Error("The server returned no card deck.");
      }
      const savedCardDeck = data.cardDeck;

      if (editingId) {
        setCardDecks((previous) =>
          previous.map((deck) =>
            deck.id === editingId ? savedCardDeck : deck,
          ),
        );
        setStatus("Card deck updated.");
      } else {
        setCardDecks((previous) => [savedCardDeck, ...previous]);
        setStatus("Card deck created.");
      }
      setEditingId(null);
      setForm(createNewCardDeckForm());
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not save card deck.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cardDeck: CardDeck) {
    if (!confirm(`Delete "${cardDeck.name}"?`)) return;
    setStatus(null);
    try {
      const response = await fetch(
        `/api/admin/card-decks/${encodeURIComponent(cardDeck.id)}`,
        { method: "DELETE" },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Could not delete card deck."));
      }
      setCardDecks((previous) =>
        previous.filter((deck) => deck.id !== cardDeck.id),
      );
      if (editingId === cardDeck.id) {
        setEditingId(null);
        setForm(createNewCardDeckForm());
      }
      setStatus("Card deck deleted.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not delete card deck.",
      );
    }
  }

  function editCardDeck(cardDeck: CardDeck) {
    setEditingId(cardDeck.id);
    setForm(toFormState(cardDeck));
    setStatus(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(createNewCardDeckForm());
    setStatus(null);
  }

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2 style={{ marginTop: 0 }}>
          {editingId ? "Edit Card Deck" : "Create Card Deck"}
        </h2>
        <div className="admin-field">
          <label htmlFor="card-deck-name">Name</label>
          <input
            id="card-deck-name"
            type="text"
            maxLength={120}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            required
          />
        </div>
        <div className="admin-field">
          <label htmlFor="card-deck-description">Description</label>
          <textarea
            id="card-deck-description"
            rows={3}
            maxLength={3000}
            value={form.description}
            onChange={(event) => update("description", event.target.value)}
            required
          />
        </div>

        <div className="admin-field">
          <label htmlFor="card-deck-back-url">Card back (optional)</label>
          <p className="admin-help">
            Leave empty to use the current card back from the game.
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
              id="card-deck-back-url"
              type="text"
              value={form.cardBackUrl}
              onChange={(event) => update("cardBackUrl", event.target.value)}
              placeholder="Image URL or upload"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingKey === "cardBack" ? "Uploading..." : "Upload image"}
              <input
                type="file"
                accept="image/*"
                hidden
                disabled={uploadingKey !== null || saving}
                onChange={async (event) => {
                  const input = event.currentTarget;
                  const file = input.files?.[0];
                  input.value = "";
                  if (!file) return;
                  const url = await uploadToR2(file, "cardBack");
                  if (url) update("cardBackUrl", url);
                }}
              />
            </label>
          </div>
        </div>

        <div className="admin-field">
          <label htmlFor="card-deck-audio-url">Audio track (optional)</label>
          <p className="admin-help">
            The default ambient track is prefilled. Replace it to use another
            track.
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
              id="card-deck-audio-url"
              type="text"
              value={form.audioUrl}
              onChange={(event) => update("audioUrl", event.target.value)}
              placeholder="Audio URL or upload"
              style={{ flex: 1, minWidth: "220px" }}
            />
            <label className="admin-file-btn">
              {uploadingKey === "audio" ? "Uploading..." : "Upload audio"}
              <input
                type="file"
                accept="audio/mpeg,.mp3"
                hidden
                disabled={uploadingKey !== null || saving}
                onChange={async (event) => {
                  const input = event.currentTarget;
                  const file = input.files?.[0];
                  input.value = "";
                  if (!file) return;
                  const url = await uploadToR2(file, "audio");
                  if (url) update("audioUrl", url);
                }}
              />
            </label>
          </div>
        </div>

        <hr className="admin-divider" />
        <h3 className="admin-subheading">
          Cards ({form.cards.length}/{MAX_CARD_DECK_CARDS})
        </h3>
        <p className="admin-help">
          Add {MIN_CARD_DECK_CARDS}–{MAX_CARD_DECK_CARDS} cards. Each needs an
          image, a task, and a softened task.
        </p>

        <div style={{ display: "grid", gap: "1rem" }}>
          {form.cards.map((card, index) => (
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
                Card {index + 1}
              </legend>
              <div className="admin-field">
                <label htmlFor={`card-${index}-image`}>Card image URL</label>
                <div
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    id={`card-${index}-image`}
                    type="text"
                    value={card.imageUrl}
                    onChange={(event) =>
                      updateCard(index, { imageUrl: event.target.value })
                    }
                    placeholder="Image URL or upload"
                    style={{ flex: 1, minWidth: "220px" }}
                    required
                  />
                  <label className="admin-file-btn">
                    {uploadingKey === `card-${index}` ? "Uploading..." : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={uploadingKey !== null || saving}
                      onChange={async (event) => {
                        const input = event.currentTarget;
                        const file = input.files?.[0];
                        input.value = "";
                        if (!file) return;
                        const url = await uploadToR2(file, `card-${index}`);
                        if (url) updateCard(index, { imageUrl: url });
                      }}
                    />
                  </label>
                </div>
                {card.imageUrl && (
                  <Image
                    src={card.imageUrl}
                    alt={`Card ${index + 1} preview`}
                    width={96}
                    height={128}
                    unoptimized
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
              <div className="admin-field">
                <label htmlFor={`card-${index}-task`}>Task</label>
                <textarea
                  id={`card-${index}-task`}
                  rows={3}
                  maxLength={5000}
                  value={card.task}
                  onChange={(event) =>
                    updateCard(index, { task: event.target.value })
                  }
                  required
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`card-${index}-soft-task`}>
                  Softened task
                </label>
                <textarea
                  id={`card-${index}-soft-task`}
                  rows={3}
                  maxLength={5000}
                  value={card.softTask}
                  onChange={(event) =>
                    updateCard(index, { softTask: event.target.value })
                  }
                  required
                />
              </div>
              {form.cards.length > MIN_CARD_DECK_CARDS && (
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={uploadingKey !== null || saving}
                  onClick={() =>
                    update(
                      "cards",
                      form.cards.filter((_, cardIndex) => cardIndex !== index),
                    )
                  }
                >
                  Remove card
                </button>
              )}
            </fieldset>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <button
            className="admin-btn secondary"
            type="button"
            disabled={
              form.cards.length >= MAX_CARD_DECK_CARDS ||
              uploadingKey !== null ||
              saving
            }
            onClick={() =>
              update("cards", [
                ...form.cards,
                { imageUrl: "", task: "", softTask: "" },
              ])
            }
          >
            Add card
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
          <button
            className="admin-btn"
            type="submit"
            disabled={saving || uploadingKey !== null}
          >
            {saving ? "Saving..." : editingId ? "Update Card Deck" : "Save Card Deck"}
          </button>
          {editingId && (
            <button
              className="admin-btn secondary"
              type="button"
              disabled={uploadingKey !== null || saving}
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section aria-label="Saved card decks">
        <h2>Saved Card Decks</h2>
        {cardDecks.length === 0 ? (
          <p className="admin-card">
            No card decks yet. Create one above with at least eight cards.
          </p>
        ) : (
          cardDecks.map((cardDeck) => (
            <article className="admin-card" key={cardDeck.id}>
              <h3 style={{ marginTop: 0 }}>{cardDeck.name}</h3>
              <p>{cardDeck.description}</p>
              <p>
                {cardDeck.cards.length} cards
                {!cardDeck.cardBackUrl && " · default card back"}
                {(!cardDeck.audioUrl ||
                  cardDeck.audioUrl === DEFAULT_AUDIO_URL) &&
                  " · default audio"}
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
                  href={`/api/admin/card-decks/${encodeURIComponent(cardDeck.id)}/download`}
                >
                  Download HTML
                </a>
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={saving || uploadingKey !== null}
                  onClick={() => editCardDeck(cardDeck)}
                >
                  Edit
                </button>
                <button
                  className="admin-btn secondary"
                  type="button"
                  disabled={saving || uploadingKey !== null}
                  onClick={() => void handleDelete(cardDeck)}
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
