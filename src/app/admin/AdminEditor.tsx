"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteContent, Service, Project, BlogPost } from "@/lib/content";

type Tab = "services" | "projects" | "posts";
const uid = () => Math.random().toString(36).slice(2, 10);
const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function AdminEditor({ initial }: { initial: SiteContent }) {
  const [content, setContent] = useState<SiteContent>(initial);
  const [tab, setTab] = useState<Tab>("services");
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function save() {
    setSaving(true);
    setNotice(null);
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setSaving(false);
    if (res.ok) setNotice({ kind: "ok", text: "Saved. Your live website is updated." });
    else {
      const d = await res.json().catch(() => ({}));
      setNotice({ kind: "err", text: d.error || "Save failed. Please try again." });
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const patch = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) =>
    setContent((c) => ({ ...c, [key]: value }));

  return (
    <div>
      <div className="admin-tabs" role="tablist">
        <button className={tab === "services" ? "active" : ""} onClick={() => setTab("services")}>Services ({content.services.length})</button>
        <button className={tab === "projects" ? "active" : ""} onClick={() => setTab("projects")}>Portfolio ({content.projects.length})</button>
        <button className={tab === "posts" ? "active" : ""} onClick={() => setTab("posts")}>Blog Posts ({content.posts.length})</button>
        <span style={{ flex: 1 }} />
        <button onClick={logout}>Log Out</button>
        <button className="active" onClick={save} disabled={saving}>{saving ? "Saving…" : "💾 Save Changes"}</button>
      </div>

      {notice && <div className={`notice ${notice.kind}`}>{notice.text}</div>}

      <div className="admin-card">
        {tab === "services" && (
          <>
            {content.services.map((s, i) => (
              <ServiceForm key={s.id} value={s}
                onChange={(v) => patch("services", content.services.map((x, j) => (j === i ? v : x)))}
                onDelete={() => patch("services", content.services.filter((_, j) => j !== i))} />
            ))}
            <button className="btn btn-ghost" onClick={() => patch("services", [...content.services, { id: uid(), title: "New Service", description: "", features: [], icon: "◆", priceNote: "" }])}>
              + Add Service
            </button>
          </>
        )}

        {tab === "projects" && (
          <>
            {content.projects.map((p, i) => (
              <ProjectForm key={p.id} value={p}
                onChange={(v) => patch("projects", content.projects.map((x, j) => (j === i ? v : x)))}
                onDelete={() => patch("projects", content.projects.filter((_, j) => j !== i))} />
            ))}
            <button className="btn btn-ghost" onClick={() => patch("projects", [...content.projects, { id: uid(), title: "New Project", category: "", description: "", tech: [], link: "", image: "" }])}>
              + Add Project
            </button>
          </>
        )}

        {tab === "posts" && (
          <>
            {content.posts.map((p, i) => (
              <PostForm key={p.id} value={p}
                onChange={(v) => patch("posts", content.posts.map((x, j) => (j === i ? v : x)))}
                onDelete={() => patch("posts", content.posts.filter((_, j) => j !== i))} />
            ))}
            <button className="btn btn-ghost" onClick={() => patch("posts", [...content.posts, { id: uid(), slug: "", title: "New Blog Post", excerpt: "", body: "", date: new Date().toISOString().slice(0, 10), tags: [], published: false }])}>
              + Add Blog Post
            </button>
          </>
        )}
      </div>

      <div className="admin-row">
        <button className="btn" onClick={save} disabled={saving}>{saving ? "Saving…" : "💾 Save Changes"}</button>
        <a className="btn btn-ghost" href="/" target="_blank" rel="noopener noreferrer">View Live Website</a>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

function ServiceForm({ value, onChange, onDelete }: { value: Service; onChange: (v: Service) => void; onDelete: () => void }) {
  const set = (k: keyof Service, v: string | string[]) => onChange({ ...value, [k]: v });
  return (
    <div className="admin-item">
      <Field label="Service title"><input value={value.title} onChange={(e) => set("title", e.target.value)} /></Field>
      <Field label="Description"><textarea value={value.description} onChange={(e) => set("description", e.target.value)} /></Field>
      <div className="grid grid-2">
        <Field label="Icon (emoji)"><input value={value.icon} onChange={(e) => set("icon", e.target.value)} /></Field>
        <Field label="Price note"><input value={value.priceNote ?? ""} onChange={(e) => set("priceNote", e.target.value)} placeholder="e.g. Custom quote" /></Field>
      </div>
      <Field label="Features (one per line)">
        <textarea value={value.features.join("\n")} onChange={(e) => set("features", e.target.value.split("\n").filter(Boolean))} />
      </Field>
      <button className="btn btn-danger btn-small" onClick={onDelete}>Delete service</button>
    </div>
  );
}

function ProjectForm({ value, onChange, onDelete }: { value: Project; onChange: (v: Project) => void; onDelete: () => void }) {
  const set = (k: keyof Project, v: string | string[]) => onChange({ ...value, [k]: v });
  return (
    <div className="admin-item">
      <Field label="Project title"><input value={value.title} onChange={(e) => set("title", e.target.value)} /></Field>
      <div className="grid grid-2">
        <Field label="Category"><input value={value.category} onChange={(e) => set("category", e.target.value)} placeholder="E-Commerce" /></Field>
        <Field label="Live link"><input value={value.link} onChange={(e) => set("link", e.target.value)} placeholder="https://…" /></Field>
      </div>
      <Field label="Description"><textarea value={value.description} onChange={(e) => set("description", e.target.value)} /></Field>
      <div className="grid grid-2">
        <Field label="Technologies (comma separated)">
          <input value={value.tech.join(", ")} onChange={(e) => set("tech", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
        </Field>
        <Field label="Image URL (optional)"><input value={value.image ?? ""} onChange={(e) => set("image", e.target.value)} placeholder="https://…" /></Field>
      </div>
      <button className="btn btn-danger btn-small" onClick={onDelete}>Delete project</button>
    </div>
  );
}

function PostForm({ value, onChange, onDelete }: { value: BlogPost; onChange: (v: BlogPost) => void; onDelete: () => void }) {
  const set = (k: keyof BlogPost, v: string | string[] | boolean) => onChange({ ...value, [k]: v });
  return (
    <div className="admin-item">
      <Field label="Post title">
        <input value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value, slug: value.slug || slugify(e.target.value) })} />
      </Field>
      <div className="grid grid-2">
        <Field label="URL slug"><input value={value.slug} onChange={(e) => set("slug", slugify(e.target.value))} /></Field>
        <Field label="Date"><input type="date" value={value.date} onChange={(e) => set("date", e.target.value)} /></Field>
      </div>
      <Field label="Short excerpt"><textarea value={value.excerpt} onChange={(e) => set("excerpt", e.target.value)} /></Field>
      <Field label="Article body (blank line = new paragraph)">
        <textarea style={{ minHeight: 180 }} value={value.body} onChange={(e) => set("body", e.target.value)} />
      </Field>
      <div className="grid grid-2">
        <Field label="Tags (comma separated)">
          <input value={value.tags.join(", ")} onChange={(e) => set("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))} />
        </Field>
        <Field label="Published">
          <select value={value.published ? "yes" : "no"} onChange={(e) => set("published", e.target.value === "yes")}>
            <option value="yes">Yes — visible on website</option>
            <option value="no">No — draft</option>
          </select>
        </Field>
      </div>
      <button className="btn btn-danger btn-small" onClick={onDelete}>Delete post</button>
    </div>
  );
}
