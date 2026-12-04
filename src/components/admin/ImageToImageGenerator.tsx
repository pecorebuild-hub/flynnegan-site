"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";

const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_REFERENCE_BYTES = 4 * 1024 * 1024;

type ReferenceImage = {
  id: string;
  file: File;
  preview: string;
};

type GenerationResult = {
  image: string;
  fileName: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function ImageToImageGenerator() {
  const [references, setReferences] = useState<ReferenceImage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrls = useRef(new Set<string>());
  const referenceId = useRef(0);

  function createReferenceId() {
    referenceId.current += 1;
    return `reference-${referenceId.current}`;
  }

  useEffect(
    () => () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
    },
    [],
  );

  function revokePreview(reference: ReferenceImage) {
    if (reference.preview.startsWith("blob:")) {
      URL.revokeObjectURL(reference.preview);
      previewUrls.current.delete(reference.preview);
    }
  }

  function addFiles(fileList: FileList | File[]) {
    const next = [...references];
    let message: string | null = null;

    for (const file of Array.from(fileList)) {
      if (!ACCEPTED_TYPES.has(file.type)) {
        message = `${file.name}: use PNG, JPEG, or WebP images.`;
        continue;
      }
      if (file.size === 0) {
        message = `${file.name}: the file is empty.`;
        continue;
      }
      if (next.length >= 2) {
        message = "You can use up to two reference images.";
        break;
      }
      const currentSize = next.reduce((total, item) => total + item.file.size, 0);
      if (currentSize + file.size > MAX_REFERENCE_BYTES) {
        message = "The combined size of reference images must be 4 MB or less.";
        continue;
      }

      const preview = URL.createObjectURL(file);
      previewUrls.current.add(preview);
      next.push({
        id: createReferenceId(),
        file,
        preview,
      });
    }

    setReferences(next);
    setError(message);
    setResult(null);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.files) addFiles(event.currentTarget.files);
    event.currentTarget.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
  }

  function handleDropzoneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (canAddReferences && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      inputRef.current?.click();
    }
  }

  function removeReference(reference: ReferenceImage) {
    revokePreview(reference);
    setReferences((current) => current.filter((item) => item.id !== reference.id));
    setError(null);
  }

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setResult(null);

    if (!prompt.trim()) {
      setError("Enter a prompt before generating.");
      return;
    }
    if (references.length < 1 || references.length > 2) {
      setError("Add one or two reference images.");
      return;
    }

    setGenerating(true);
    try {
      const formData = new FormData();
      formData.set("prompt", prompt.trim());
      formData.set("aspect_ratio", aspectRatio);
      references.forEach((reference) => {
        formData.append("references", reference.file, reference.file.name);
      });

      const response = await fetch("/api/admin/image-to-image", {
        method: "POST",
        body: formData,
      });
      const responseText = await response.text();
      let payload: unknown;
      try {
        payload = JSON.parse(responseText);
      } catch {
        throw new Error(
          response.ok
            ? "The server returned an invalid response."
            : `Image generation failed (${response.status}).`,
        );
      }
      const responseData = isRecord(payload) ? payload : {};
      if (!response.ok) {
        throw new Error(
          typeof responseData.error === "string"
            ? responseData.error
            : `Image generation failed (${response.status}).`,
        );
      }
      if (
        typeof responseData.image !== "string" ||
        typeof responseData.fileName !== "string"
      ) {
        throw new Error("The server response did not contain a generated image.");
      }
      setResult({ image: responseData.image, fileName: responseData.fileName });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Image generation failed. Please try again.",
      );
    } finally {
      setGenerating(false);
    }
  }

  async function useResultAsReference() {
    if (!result) return;

    try {
      const imageResponse = await fetch(result.image);
      if (!imageResponse.ok) throw new Error("Could not read the generated image.");
      const blob = await imageResponse.blob();
      const nextReferences = references.slice(1);
      const currentSize = nextReferences.reduce(
        (total, reference) => total + reference.file.size,
        0,
      );
      if (blob.size + currentSize > MAX_REFERENCE_BYTES) {
        throw new Error(
          "The generated image and remaining references exceed the 4 MB upload limit. Remove the other reference and try again.",
        );
      }

      if (references[0]) revokePreview(references[0]);
      const extension =
        blob.type === "image/png"
          ? "png"
          : blob.type === "image/webp"
            ? "webp"
            : "jpg";
      const file = new File([blob], `generated-reference.${extension}`, {
        type: blob.type || "image/jpeg",
      });
      setReferences([
        {
          id: createReferenceId(),
          file,
          preview: result.image,
        },
        ...nextReferences,
      ]);
      setResult(null);
      setError(null);
    } catch (referenceError) {
      setError(
        referenceError instanceof Error
          ? referenceError.message
          : "Could not use the generated image as a reference.",
      );
    }
  }

  const canAddReferences = references.length < 2;

  return (
    <div className="image-to-image-form" aria-busy={generating}>
      <section className="admin-card">
        <h2>Reference images</h2>
        <p>Choose one or two PNG, JPEG, or WebP images. Combined limit: 4 MB.</p>

        {references.length > 0 && (
          <div className="image-reference-grid">
            {references.map((reference, index) => (
              <div className="image-reference-card" key={reference.id}>
                <Image
                  src={reference.preview}
                  alt={`Reference ${index + 1}: ${reference.file.name}`}
                  width={720}
                  height={540}
                  unoptimized
                />
                <p>
                  {reference.file.name} ({(reference.file.size / 1024 / 1024).toFixed(2)} MB)
                </p>
                <button
                  className="admin-btn secondary"
                  type="button"
                  aria-label={`Remove reference ${index + 1}`}
                  onClick={() => removeReference(reference)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          className="image-to-image-dropzone"
          role="button"
          tabIndex={0}
          aria-disabled={!canAddReferences}
          aria-label="Choose or drop reference images"
          onClick={() => {
            if (canAddReferences) inputRef.current?.click();
          }}
          onKeyDown={handleDropzoneKeyDown}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            const relatedTarget = event.relatedTarget;
            if (
              !(relatedTarget instanceof Node) ||
              !event.currentTarget.contains(relatedTarget)
            ) {
              setDragging(false);
            }
          }}
          onDrop={handleDrop}
          style={{
            borderColor: dragging ? "#111" : undefined,
            background: dragging ? "#eee" : undefined,
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            hidden
            onChange={handleFileChange}
          />
          <strong>
            {canAddReferences
              ? dragging
                ? "Drop images here"
                : "Drop images here or choose from disk"
              : "Two references added"}
          </strong>
          <span>{canAddReferences ? "Up to two images" : "Remove an image to replace it"}</span>
        </div>
      </section>

      <form className="admin-card" onSubmit={handleGenerate}>
        <div className="admin-field">
          <label htmlFor="image-prompt">Prompt</label>
          <textarea
            id="image-prompt"
            rows={5}
            maxLength={10000}
            required
            value={prompt}
            onChange={(event) => setPrompt(event.currentTarget.value)}
            placeholder="Describe the image you want to create or how the references should be transformed."
          />
        </div>

        <fieldset className="image-to-image-ratios">
          <legend>Aspect ratio</legend>
          <label className="image-to-image-ratio">
            <input
              type="radio"
              name="aspect-ratio"
              value="16:9"
              checked={aspectRatio === "16:9"}
              onChange={() => setAspectRatio("16:9")}
            />
            16:9 · Landscape
          </label>
          <label className="image-to-image-ratio">
            <input
              type="radio"
              name="aspect-ratio"
              value="9:16"
              checked={aspectRatio === "9:16"}
              onChange={() => setAspectRatio("9:16")}
            />
            9:16 · Portrait
          </label>
        </fieldset>

        {error && (
          <p className="image-to-image-error" role="alert">
            {error}
          </p>
        )}

        <button
          className="admin-btn"
          type="submit"
          disabled={generating || !prompt.trim() || references.length === 0}
        >
          {generating ? "Generating…" : "Generate"}
        </button>
      </form>

      {result && (
        <section className="admin-card image-to-image-result">
          <h2>Generated image</h2>
          <Image
            src={result.image}
            alt="Generated result"
            width={aspectRatio === "16:9" ? 1600 : 900}
            height={aspectRatio === "16:9" ? 900 : 1600}
            unoptimized
          />
          <div className="image-to-image-actions">
            <a className="admin-btn" href={result.image} download={result.fileName}>
              Download
            </a>
            <button
              className="admin-btn secondary"
              type="button"
              onClick={useResultAsReference}
            >
              Use as reference
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
