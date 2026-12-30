import { list, put } from "@vercel/blob";
import { defaultSite, seedContent, type SiteContent, type SiteSettings } from "./content";

const BLOB_PATH = "portfolio-content.json";

// Deep-merge saved settings over defaults so older saved content (without
// newer sections) keeps rendering with current text, and any field the
// admin has not touched stays exactly as it was.
function merge<T>(defaults: T, saved: unknown): T {
  if (Array.isArray(defaults)) return (Array.isArray(saved) ? saved : defaults) as T;
  if (defaults && typeof defaults === "object") {
    const out: Record<string, unknown> = { ...(defaults as Record<string, unknown>) };
    if (saved && typeof saved === "object") {
      for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
        if (v === undefined || v === null) continue;
        out[k] = k in out ? merge(out[k], v) : v;
      }
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? defaults : saved) as T;
}

export function normalizeContent(data: Partial<SiteContent> | null | undefined): SiteContent {
  if (!data || !Array.isArray(data.services) || !Array.isArray(data.projects) || !Array.isArray(data.posts)) {
    return seedContent;
  }
  return {
    services: data.services,
    projects: data.projects,
    posts: data.posts,
    site: merge<SiteSettings>(defaultSite, data.site),
  };
}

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
    return normalizeContent((await res.json()) as Partial<SiteContent>);
  } catch {
    return seedContent;
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("Storage is not configured on this deployment.");
  }
  await put(BLOB_PATH, JSON.stringify(normalizeContent(content)), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}

export function whatsappLink(site: SiteSettings, message?: string): string {
  const text = message ?? site.contact.whatsappMessage;
  return text ? `${site.contact.whatsappUrl}?text=${encodeURIComponent(text)}` : site.contact.whatsappUrl;
}
