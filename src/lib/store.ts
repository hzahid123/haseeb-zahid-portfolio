import { list, put } from "@vercel/blob";
import { seedContent, type SiteContent } from "./content";

const BLOB_PATH = "portfolio-content.json";

// Content lives in one JSON document in Vercel Blob (persistent across
// deploys). If Blob is not configured (local dev), the seeded content is
// served read-only so the site always renders.
export async function getContent(): Promise<SiteContent> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return seedContent;
  try {
    const { blobs } = await list({ prefix: BLOB_PATH, limit: 1 });
    if (!blobs.length) return seedContent;
    const res = await fetch(blobs[0].url, { cache: "no-store" });
    if (!res.ok) return seedContent;
    const data = (await res.json()) as SiteContent;
    if (!Array.isArray(data.services) || !Array.isArray(data.projects) || !Array.isArray(data.posts)) {
      return seedContent;
    }
    return data;
  } catch {
    return seedContent;
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("Storage is not configured on this deployment.");
  }
  await put(BLOB_PATH, JSON.stringify(content), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}
