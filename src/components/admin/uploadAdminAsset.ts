"use client";

import { upload } from "@vercel/blob/client";

export async function uploadAdminAsset(file: File): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const pathname = `uploads/${Date.now()}-${safeName}`;

  try {
    const blob = await upload(pathname, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
    });
    return blob.url;
  } catch {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const data = (await response.json().catch(() => ({}))) as {
      url?: unknown;
      error?: unknown;
    };
    if (!response.ok) {
      throw new Error(
        typeof data.error === "string" ? data.error : "Upload failed.",
      );
    }
    if (typeof data.url !== "string" || !data.url) {
      throw new Error("The upload server returned no file URL.");
    }
    return data.url;
  }
}
