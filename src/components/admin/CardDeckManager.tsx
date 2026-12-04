"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MAX_CARD_DECK_CARDS,
  MIN_CARD_DECK_CARDS,
} from "@/lib/card-deck-rules";
import type { CardDeck, CardDeckCard } from "@/lib/types";
import { uploadAdminAsset } from "@/components/admin/uploadAdminAsset";

type CardDeckForm = {
  name: string;
  description: string;
  cards: CardDeckCard[];
  cardBackUrl: string;
  audioUrl: string;
};

function createEmptyCards(): CardDeckCard[] {
  return Array.from({ length: MIN_CARD_DECK_CARDS }, () => ({
    imageUrl: "",
    task: "",
    softTask: "",
  }));
}

const EMPTY_FORM: CardDeckForm = {
  name: "",
  description: "",
  cards: createEmptyCards(),
  cardBackUrl: "",
  audioUrl: "",
};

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
  const [form, setForm] = useState<CardDeckForm>(EMPTY_FORM);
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

  async function uploadAsset(file: File, key: string): Promise<string | null> {
    setUploadingKey(key);
    setStatus(null);
    try {
      return await uploadAdminAsset(file);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed.");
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
      setForm({ ...EMPTY_FORM, cards: createEmptyCards() });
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
        setForm({ ...EMPTY_FORM, cards: createEmptyCards() });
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
    setForm({ ...EMPTY_FORM, cards: createEmptyCards() });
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
                  const url = await uploadAsset(file, "cardBack");
                  if (url) update("cardBackUrl", url);
                }}
              />
            </label>
          </div>
        </div>

        <div className="admin-field">
          <label htmlFor="card-deck-audio-url">Audio track (optional)</label>
          <p className="admin-help">
            Leave empty to use the current ambient track.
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
                  const url = await uploadAsset(file, "audio");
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
                        const url = await uploadAsset(file, `card-${index}`);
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
                {!cardDeck.audioUrl && " · default audio"}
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
