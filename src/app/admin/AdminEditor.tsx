"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteContent, Service, Project, BlogPost, SiteSettings } from "@/lib/content";

type Tab = "hero" | "about" | "skills" | "timeline" | "pricing" | "contact" | "mocklab" | "learning" | "header" | "services" | "projects" | "posts";
const uid = () => Math.random().toString(36).slice(2, 10);
const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TABS: [Tab, string][] = [
  ["hero", "Hero"], ["about", "About"], ["skills", "Skills & Stack"], ["timeline", "Timeline"],
  ["pricing", "Pricing"], ["contact", "Contact & Social"], ["mocklab", "MockLab"],
  ["learning", "Learning"], ["header", "Header & Footer"],
  ["services", "Services"], ["projects", "Portfolio"], ["posts", "Blog Posts"],
];

export default function AdminEditor({ initial }: { initial: SiteContent }) {
  const [content, setContent] = useState<SiteContent>(initial);
  const [tab, setTab] = useState<Tab>("hero");
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const site = content.site;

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
  const patchSite = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) =>
    setContent((c) => ({ ...c, site: { ...c.site, [key]: value } }));

  return (
    <div>
      <div className="admin-tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>
            {label}
            {id === "services" && ` (${content.services.length})`}
            {id === "projects" && ` (${content.projects.length})`}
            {id === "posts" && ` (${content.posts.length})`}
          </button>
        ))}
        <span style={{ flex: 1 }} />
        <button onClick={logout}>Log Out</button>
        <button className="active" onClick={save} disabled={saving}>{saving ? "Saving…" : "💾 Save Changes"}</button>
      </div>

      {notice && <div className={`notice ${notice.kind}`}>{notice.text}</div>}

      <div className="admin-card">
        {tab === "hero" && <HeroTab site={site} patchSite={patchSite} />}
        {tab === "about" && <AboutTab site={site} patchSite={patchSite} />}
        {tab === "skills" && <SkillsTab site={site} patchSite={patchSite} />}
        {tab === "timeline" && <TimelineTab site={site} patchSite={patchSite} />}
        {tab === "pricing" && <PricingTab site={site} patchSite={patchSite} />}
        {tab === "contact" && <ContactTab site={site} patchSite={patchSite} />}
        {tab === "mocklab" && <MockLabTab site={site} patchSite={patchSite} />}
        {tab === "learning" && <LearningTab site={site} patchSite={patchSite} />}
        {tab === "header" && <HeaderFooterTab site={site} patchSite={patchSite} />}

        {tab === "services" && (
          <>
            <SectionHead title="Services" hint="Shown on the home page (first 3), the Services page, and each service detail page." />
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
            <SectionHead title="Portfolio Projects" hint="Shown on the home page (first 3), the Portfolio page, and each project detail page." />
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
            <SectionHead title="Blog Posts" hint="Published posts show on the home page (first 3) and the Blog page." />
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

type PatchSite = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => void;
type TabProps = { site: SiteSettings; patchSite: PatchSite };

function SectionHead({ title, hint }: { title: string; hint?: string }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: 24, marginBottom: 4 }}>{title}</h2>
      {hint && <p style={{ color: "var(--muted)", fontSize: 14 }}>{hint}</p>}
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

function Text({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <Field label={label}><input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></Field>;
}

function Area({ label, value, onChange, rows }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return <Field label={label}><textarea style={rows ? { minHeight: rows * 26 } : undefined} value={value} onChange={(e) => onChange(e.target.value)} /></Field>;
}

function Lines({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <Field label={`${label} (one per line)`}>
      <textarea value={value.join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} />
    </Field>
  );
}

function Check({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Field label={label}>
      <select value={value ? "yes" : "no"} onChange={(e) => onChange(e.target.value === "yes")}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
    </Field>
  );
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function upload(file: File) {
    setBusy(true); setErr("");
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const d = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok && d.url) onChange(d.url);
    else setErr(d.error || "Upload failed.");
  }
  return (
    <Field label={label}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        {value && <img src={value} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 12 }} />}
        <input style={{ flex: 1, minWidth: 220 }} value={value} placeholder="/haseeb.jpg or https://…"
          onChange={(e) => onChange(e.target.value)} />
        <label className="btn btn-ghost btn-small" style={{ cursor: "pointer" }}>
          {busy ? "Uploading…" : "Upload photo"}
          <input type="file" accept="image/*" hidden disabled={busy}
            onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
        </label>
      </div>
      {err && <p style={{ color: "#c0392b", fontSize: 13, marginTop: 6 }}>{err}</p>}
    </Field>
  );
}

// Generic add/delete list editor. Each item renders its own fields.
function ListEditor<T>({
  title, items, onChange, blank, addLabel, render,
}: {
  title: string; items: T[]; onChange: (v: T[]) => void; blank: () => T; addLabel: string;
  render: (item: T, set: (v: T) => void) => React.ReactNode;
}) {
  return (
    <div style={{ marginTop: 26 }}>
      <h3 style={{ fontSize: 19, marginBottom: 14 }}>{title}</h3>
      {items.map((item, i) => (
        <div className="admin-item" key={i}>
          {render(item, (v) => onChange(items.map((x, j) => (j === i ? v : x))))}
          <button className="btn btn-danger btn-small" onClick={() => onChange(items.filter((_, j) => j !== i))}>
            Delete
          </button>
        </div>
      ))}
      <button className="btn btn-ghost btn-small" onClick={() => onChange([...items, blank()])}>{addLabel}</button>
    </div>
  );
}

function HeadingFields({ value, onChange }: { value: { eyebrow: string; title: string; highlight: string; intro: string }; onChange: (v: any) => void }) {
  const set = (k: string, v: string) => onChange({ ...value, [k]: v });
  return (
    <>
      <div className="grid grid-2">
        <Text label="Small label (eyebrow)" value={value.eyebrow} onChange={(v) => set("eyebrow", v)} />
        <Text label="Heading" value={value.title} onChange={(v) => set("title", v)} />
      </div>
      <Text label="Heading highlighted part (blue)" value={value.highlight} onChange={(v) => set("highlight", v)} />
      <Area label="Intro text under heading" value={value.intro} onChange={(v) => set("intro", v)} />
    </>
  );
}


function HeroTab({ site, patchSite }: TabProps) {
  const h = site.hero;
  const set = (patch: Partial<typeof h>) => patchSite("hero", { ...h, ...patch });
  return (
    <>
      <SectionHead title="Hero (top of home page)" hint="Name, rotating roles, intro, buttons, badges, photo and the 3 feature cards." />
      <div className="grid grid-2">
        <Text label="Small label (eyebrow)" value={h.eyebrow} onChange={(v) => set({ eyebrow: v })} />
        <Text label="Greeting" value={h.greeting} onChange={(v) => set({ greeting: v })} />
      </div>
      <Text label="Your name (big heading)" value={h.name} onChange={(v) => set({ name: v })} />
      <Lines label="Rotating roles" value={h.roles} onChange={(v) => set({ roles: v.filter(Boolean) })} />
      <Area label="Intro paragraph" value={h.lead} onChange={(v) => set({ lead: v })} rows={4} />
      <div className="grid grid-2">
        <Text label="Main button (WhatsApp)" value={h.primaryButton} onChange={(v) => set({ primaryButton: v })} />
        <Text label="Second button" value={h.secondaryButton} onChange={(v) => set({ secondaryButton: v })} />
      </div>
      <Text label="Second button link" value={h.secondaryHref} onChange={(v) => set({ secondaryHref: v })} />
      <Lines label="Proof points under buttons" value={h.proof} onChange={(v) => set({ proof: v.filter(Boolean) })} />
      <ImageField label="Hero photo" value={h.photo} onChange={(v) => set({ photo: v })} />
      <div className="grid grid-2">
        <Text label="Photo alt text" value={h.photoAlt} onChange={(v) => set({ photoAlt: v })} />
        <Text label="Badge on photo (top)" value={h.badgeA} onChange={(v) => set({ badgeA: v })} />
      </div>
      <Text label="Badge on photo (bottom)" value={h.badgeB} onChange={(v) => set({ badgeB: v })} />
      <ListEditor title="Feature cards under hero" items={h.features} addLabel="+ Add card"
        blank={() => ({ icon: "sparkles", title: "New Card", text: "" })}
        onChange={(v) => set({ features: v })}
        render={(f, setF) => (
          <>
            <div className="grid grid-2">
              <Text label="Card title" value={f.title} onChange={(v) => setF({ ...f, title: v })} />
              <Field label="Icon">
                <select value={f.icon} onChange={(e) => setF({ ...f, icon: e.target.value })}>
                  {["layers", "monitor", "shopping", "code", "rocket", "shield", "wrench", "sparkles"].map((i) =>
                    <option key={i} value={i}>{i}</option>)}
                </select>
              </Field>
            </div>
            <Area label="Card text" value={f.text} onChange={(v) => setF({ ...f, text: v })} />
          </>
        )} />
      <div style={{ marginTop: 34 }}>
        <SectionHead title="Recent Work section (home)" hint="Use {projects} in a stat value to show the live project count automatically." />
        <HeadingFields value={site.recentWork} onChange={(v) => patchSite("recentWork", { ...site.recentWork, ...v })} />
        <ListEditor title="Stats" items={site.recentWork.stats} addLabel="+ Add stat"
          blank={() => ({ value: "0", label: "Label" })}
          onChange={(v) => patchSite("recentWork", { ...site.recentWork, stats: v })}
          render={(s, setS) => (
            <div className="grid grid-2">
              <Text label="Value" value={s.value} onChange={(v) => setS({ ...s, value: v })} />
              <Text label="Label" value={s.label} onChange={(v) => setS({ ...s, label: v })} />
            </div>
          )} />
        <div style={{ marginTop: 18 }}>
          <Text label="View More button" value={site.recentWork.viewMoreLabel}
            onChange={(v) => patchSite("recentWork", { ...site.recentWork, viewMoreLabel: v })} />
        </div>
      </div>
    </>
  );
}

function AboutTab({ site, patchSite }: TabProps) {
  const a = site.about;
  const set = (patch: Partial<typeof a>) => patchSite("about", { ...a, ...patch });
  return (
    <>
      <SectionHead title="About Me" hint="Paragraphs, checkmarks, photo, badge, buttons and personal information." />
      <div className="grid grid-2">
        <Text label="Small label (eyebrow)" value={a.eyebrow} onChange={(v) => set({ eyebrow: v })} />
        <Text label="Heading" value={a.title} onChange={(v) => set({ title: v })} />
      </div>
      <Text label="Heading highlighted part (blue)" value={a.highlight} onChange={(v) => set({ highlight: v })} />
      <Area label="First paragraph" value={a.lead} onChange={(v) => set({ lead: v })} rows={4} />
      <Area label="Second paragraph" value={a.copy} onChange={(v) => set({ copy: v })} rows={5} />
      <Lines label="Checkmarks" value={a.checks} onChange={(v) => set({ checks: v.filter(Boolean) })} />
      <div className="grid grid-2">
        <Text label="Main button (WhatsApp)" value={a.primaryButton} onChange={(v) => set({ primaryButton: v })} />
        <Text label="Second button" value={a.secondaryButton} onChange={(v) => set({ secondaryButton: v })} />
      </div>
      <Text label="Second button link" value={a.secondaryHref} onChange={(v) => set({ secondaryHref: v })} />
      <ImageField label="About photo" value={a.photo} onChange={(v) => set({ photo: v })} />
      <div className="grid grid-2">
        <Text label="Photo alt text" value={a.photoAlt} onChange={(v) => set({ photoAlt: v })} />
        <Text label="Badge title" value={a.badgeTitle} onChange={(v) => set({ badgeTitle: v })} />
      </div>
      <Text label="Badge text" value={a.badgeText} onChange={(v) => set({ badgeText: v })} />
      <ListEditor title="Mini stack badges on photo" items={a.miniStack} addLabel="+ Add badge"
        blank={() => ({ label: "X", color: "#0b4f8c" })}
        onChange={(v) => set({ miniStack: v })}
        render={(m, setM) => (
          <div className="grid grid-2">
            <Text label="Label" value={m.label} onChange={(v) => setM({ ...m, label: v })} />
            <Text label="Colour (hex)" value={m.color} onChange={(v) => setM({ ...m, color: v })} />
          </div>
        )} />
      <div style={{ marginTop: 30 }}>
        <Text label="Personal information heading" value={a.personalInfoHeading} onChange={(v) => set({ personalInfoHeading: v })} />
      </div>
      <ListEditor title="Personal information rows" items={a.personalInfo} addLabel="+ Add row"
        blank={() => ({ label: "Label", value: "" })}
        onChange={(v) => set({ personalInfo: v })}
        render={(r, setR) => (
          <div className="grid grid-2">
            <Text label="Label" value={r.label} onChange={(v) => setR({ ...r, label: v })} />
            <Text label="Value" value={r.value} onChange={(v) => setR({ ...r, value: v })} />
          </div>
        )} />
    </>
  );
}

function SkillsTab({ site, patchSite }: TabProps) {
  const a = site.about;
  const st = site.stack;
  return (
    <>
      <SectionHead title="Skills & Tech Stack" hint="Skill bars in About, and the colourful tech stack cards." />
      <Text label="Skills heading" value={a.skillsHeading}
        onChange={(v) => patchSite("about", { ...a, skillsHeading: v })} />
      <ListEditor title="Skill bars" items={a.skills} addLabel="+ Add skill"
        blank={() => ({ name: "New Skill", percent: 80, color: "#0b4f8c" })}
        onChange={(v) => patchSite("about", { ...a, skills: v })}
        render={(s, setS) => (
          <div className="grid grid-2">
            <Text label="Skill name" value={s.name} onChange={(v) => setS({ ...s, name: v })} />
            <Field label="Percent (0–100)">
              <input type="number" min={0} max={100} value={s.percent}
                onChange={(e) => setS({ ...s, percent: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} />
            </Field>
            <Text label="Colour (hex)" value={s.color} onChange={(v) => setS({ ...s, color: v })} />
          </div>
        )} />
      <div style={{ marginTop: 34 }}>
        <SectionHead title="Tech Stack section" />
        <HeadingFields value={st} onChange={(v) => patchSite("stack", { ...st, ...v })} />
        <ListEditor title="Tech stack cards" items={st.items} addLabel="+ Add technology"
          blank={() => ({ name: "New Tech", note: "", color: "#0b4f8c", icon: "label", label: "NT" })}
          onChange={(v) => patchSite("stack", { ...st, items: v })}
          render={(t, setT) => (
            <>
              <div className="grid grid-2">
                <Text label="Name" value={t.name} onChange={(v) => setT({ ...t, name: v })} />
                <Text label="Note" value={t.note} onChange={(v) => setT({ ...t, note: v })} />
              </div>
              <div className="grid grid-2">
                <Field label="Brand icon">
                  <select value={t.icon} onChange={(e) => setT({ ...t, icon: e.target.value })}>
                    {["label", "dotnet", "angular", "react", "nextjs", "typescript", "javascript", "database",
                      "postgresql", "tailwind", "html5", "css", "docker", "cloud", "wordpress", "git", "github", "vercel"]
                      .map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </Field>
                <Text label="Label (when icon = label)" value={t.label} onChange={(v) => setT({ ...t, label: v })} />
              </div>
              <Text label="Brand colour (hex)" value={t.color} onChange={(v) => setT({ ...t, color: v })} />
            </>
          )} />
      </div>
    </>
  );
}

function TimelineTab({ site, patchSite }: TabProps) {
  const a = site.about;
  const renderItem = (t: any, setT: (v: any) => void) => (
    <>
      <div className="grid grid-2">
        <Text label="Period" value={t.period} onChange={(v) => setT({ ...t, period: v })} />
        <Text label="Title" value={t.title} onChange={(v) => setT({ ...t, title: v })} />
      </div>
      <Text label="Organisation / subtitle" value={t.org} onChange={(v) => setT({ ...t, org: v })} />
      <Area label="Description" value={t.description} onChange={(v) => setT({ ...t, description: v })} />
    </>
  );
  const blank = () => ({ period: "", title: "New Entry", org: "", description: "" });
  return (
    <>
      <SectionHead title="Education & Experience Timeline" />
      <Text label="Education heading" value={a.educationHeading}
        onChange={(v) => patchSite("about", { ...a, educationHeading: v })} />
      <ListEditor title="Education entries" items={a.education} addLabel="+ Add education" blank={blank}
        onChange={(v) => patchSite("about", { ...a, education: v })} render={renderItem} />
      <div style={{ marginTop: 30 }}>
        <Text label="Experience heading" value={a.experienceHeading}
          onChange={(v) => patchSite("about", { ...a, experienceHeading: v })} />
      </div>
      <ListEditor title="Experience entries" items={a.experience} addLabel="+ Add experience" blank={blank}
        onChange={(v) => patchSite("about", { ...a, experience: v })} render={renderItem} />
    </>
  );
}

function PricingTab({ site, patchSite }: TabProps) {
  const p = site.pricing;
  return (
    <>
      <SectionHead title="Pricing Packages" hint="Package cards on the home page. The featured package gets the dark blue design." />
      <HeadingFields value={p} onChange={(v) => patchSite("pricing", { ...p, ...v })} />
      <ListEditor title="Packages" items={p.plans} addLabel="+ Add package"
        blank={() => ({ tag: "New Package", title: "", features: [], buttonLabel: "Order on WhatsApp", featured: false, popularBadge: "" })}
        onChange={(v) => patchSite("pricing", { ...p, plans: v })}
        render={(plan, setPlan) => (
          <>
            <div className="grid grid-2">
              <Text label="Package name (tag)" value={plan.tag} onChange={(v) => setPlan({ ...plan, tag: v })} />
              <Text label="Package heading" value={plan.title} onChange={(v) => setPlan({ ...plan, title: v })} />
            </div>
            <Lines label="Features" value={plan.features} onChange={(v) => setPlan({ ...plan, features: v.filter(Boolean) })} />
            <div className="grid grid-2">
              <Text label="Button label" value={plan.buttonLabel} onChange={(v) => setPlan({ ...plan, buttonLabel: v })} />
              <Text label="Popular badge (featured only)" value={plan.popularBadge} onChange={(v) => setPlan({ ...plan, popularBadge: v })} />
            </div>
            <Check label="Featured (dark blue card)" value={plan.featured} onChange={(v) => setPlan({ ...plan, featured: v })} />
          </>
        )} />
      <div style={{ marginTop: 22 }}>
        <Area label="Note under packages" value={p.note} onChange={(v) => patchSite("pricing", { ...p, note: v })} />
      </div>
      <div style={{ marginTop: 34 }}>
        <SectionHead title="Services & Blog section headings (home)" />
        <h3 style={{ fontSize: 17, margin: "10px 0" }}>Services heading</h3>
        <HeadingFields value={site.servicesSection} onChange={(v) => patchSite("servicesSection", { ...site.servicesSection, ...v })} />
        <div className="grid grid-2">
          <Text label="View More button" value={site.servicesSection.viewMoreLabel}
            onChange={(v) => patchSite("servicesSection", { ...site.servicesSection, viewMoreLabel: v })} />
          <Text label="Services page browser title" value={site.servicesSection.pageTitle}
            onChange={(v) => patchSite("servicesSection", { ...site.servicesSection, pageTitle: v })} />
        </div>
        <Area label="Services page description (SEO)" value={site.servicesSection.pageDescription}
          onChange={(v) => patchSite("servicesSection", { ...site.servicesSection, pageDescription: v })} />
        <h3 style={{ fontSize: 17, margin: "22px 0 10px" }}>Blog heading</h3>
        <HeadingFields value={site.blogSection} onChange={(v) => patchSite("blogSection", { ...site.blogSection, ...v })} />
        <div className="grid grid-2">
          <Text label="View More button" value={site.blogSection.viewMoreLabel}
            onChange={(v) => patchSite("blogSection", { ...site.blogSection, viewMoreLabel: v })} />
          <Text label="Blog page browser title" value={site.blogSection.pageTitle}
            onChange={(v) => patchSite("blogSection", { ...site.blogSection, pageTitle: v })} />
        </div>
        <h3 style={{ fontSize: 17, margin: "22px 0 10px" }}>Portfolio page heading</h3>
        <HeadingFields value={site.portfolioSection} onChange={(v) => patchSite("portfolioSection", { ...site.portfolioSection, ...v })} />
        <Text label="Portfolio page browser title" value={site.portfolioSection.pageTitle}
          onChange={(v) => patchSite("portfolioSection", { ...site.portfolioSection, pageTitle: v })} />
        <Area label="Portfolio page description (SEO)" value={site.portfolioSection.pageDescription}
          onChange={(v) => patchSite("portfolioSection", { ...site.portfolioSection, pageDescription: v })} />
      </div>
    </>
  );
}


function ContactTab({ site, patchSite }: TabProps) {
  const c = site.contact;
  const cs = site.contactSection;
  const setC = (patch: Partial<typeof c>) => patchSite("contact", { ...c, ...patch });
  const setCs = (patch: Partial<typeof cs>) => patchSite("contactSection", { ...cs, ...patch });
  return (
    <>
      <SectionHead title="Contact & Social Links" hint="These links are used in the header, footer, buttons and contact cards everywhere." />
      <div className="grid grid-2">
        <Text label="WhatsApp number (shown)" value={c.whatsappDisplay} onChange={(v) => setC({ whatsappDisplay: v })} />
        <Text label="WhatsApp link" value={c.whatsappUrl} onChange={(v) => setC({ whatsappUrl: v })} />
      </div>
      <Text label="WhatsApp pre-filled message" value={c.whatsappMessage} onChange={(v) => setC({ whatsappMessage: v })} />
      <div className="grid grid-2">
        <Text label="Email" value={c.email} onChange={(v) => setC({ email: v })} />
        <Text label="Location" value={c.location} onChange={(v) => setC({ location: v })} />
      </div>
      <div className="grid grid-2">
        <Text label="LinkedIn label" value={c.linkedinLabel} onChange={(v) => setC({ linkedinLabel: v })} />
        <Text label="LinkedIn URL" value={c.linkedinUrl} onChange={(v) => setC({ linkedinUrl: v })} />
      </div>
      <div className="grid grid-2">
        <Text label="GitHub label" value={c.githubLabel} onChange={(v) => setC({ githubLabel: v })} />
        <Text label="GitHub URL" value={c.githubUrl} onChange={(v) => setC({ githubUrl: v })} />
      </div>

      <div style={{ marginTop: 34 }}>
        <SectionHead title="Freelance banner (home)" />
        <div className="grid grid-2">
          <Text label="Small label" value={site.banner.eyebrow}
            onChange={(v) => patchSite("banner", { ...site.banner, eyebrow: v })} />
          <Text label="Button label" value={site.banner.buttonLabel}
            onChange={(v) => patchSite("banner", { ...site.banner, buttonLabel: v })} />
        </div>
        <div className="grid grid-2">
          <Text label="Heading start" value={site.banner.titleBefore}
            onChange={(v) => patchSite("banner", { ...site.banner, titleBefore: v })} />
          <Text label="Heading emphasised word" value={site.banner.titleEmphasis}
            onChange={(v) => patchSite("banner", { ...site.banner, titleEmphasis: v })} />
        </div>
        <Text label="Heading end" value={site.banner.titleAfter}
          onChange={(v) => patchSite("banner", { ...site.banner, titleAfter: v })} />
      </div>

      <div style={{ marginTop: 34 }}>
        <SectionHead title="Contact section (home)" />
        <div className="grid grid-2">
          <Text label="Small label (eyebrow)" value={cs.eyebrow} onChange={(v) => setCs({ eyebrow: v })} />
          <Text label="Heading" value={cs.title} onChange={(v) => setCs({ title: v })} />
        </div>
        <Area label="Paragraph" value={cs.text} onChange={(v) => setCs({ text: v })} rows={4} />
        <Text label="WhatsApp button label" value={cs.buttonLabel} onChange={(v) => setCs({ buttonLabel: v })} />
        <ListEditor title="Contact cards" items={cs.cards} addLabel="+ Add card"
          blank={() => ({ icon: "whatsapp", title: "New Card", text: "", linkLabel: "Open →", href: "" })}
          onChange={(v) => setCs({ cards: v })}
          render={(card, setCard) => (
            <>
              <div className="grid grid-2">
                <Text label="Card title" value={card.title} onChange={(v) => setCard({ ...card, title: v })} />
                <Field label="Icon">
                  <select value={card.icon} onChange={(e) => setCard({ ...card, icon: e.target.value })}>
                    <option value="whatsapp">whatsapp</option>
                    <option value="email">email</option>
                    <option value="location">location</option>
                  </select>
                </Field>
              </div>
              <Text label="Card text" value={card.text} onChange={(v) => setCard({ ...card, text: v })} />
              <div className="grid grid-2">
                <Text label="Link label" value={card.linkLabel} onChange={(v) => setCard({ ...card, linkLabel: v })} />
                <Text label="Link URL" value={card.href} onChange={(v) => setCard({ ...card, href: v })} />
              </div>
            </>
          )} />
        <div style={{ marginTop: 26 }}>
          <h3 style={{ fontSize: 19, marginBottom: 14 }}>MockLab side note (home contact)</h3>
          <Text label="Title" value={cs.mocklabTitle} onChange={(v) => setCs({ mocklabTitle: v })} />
          <Area label="Text" value={cs.mocklabText} onChange={(v) => setCs({ mocklabText: v })} />
          <div className="grid grid-2">
            <Text label="Button label" value={cs.mocklabButton} onChange={(v) => setCs({ mocklabButton: v })} />
            <Text label="Button URL" value={cs.mocklabUrl} onChange={(v) => setCs({ mocklabUrl: v })} />
          </div>
        </div>
      </div>
    </>
  );
}

function MockLabTab({ site, patchSite }: TabProps) {
  const m = site.mocklab;
  const set = (patch: Partial<typeof m>) => patchSite("mocklab", { ...m, ...patch });
  return (
    <>
      <SectionHead title="MockLab Page (side work)" />
      <Text label="Browser title" value={m.pageTitle} onChange={(v) => set({ pageTitle: v })} />
      <div className="grid grid-2">
        <Text label="Small label (eyebrow)" value={m.eyebrow} onChange={(v) => set({ eyebrow: v })} />
        <Text label="Heading" value={m.title} onChange={(v) => set({ title: v })} />
      </div>
      <Text label="Heading highlighted part (blue)" value={m.highlight} onChange={(v) => set({ highlight: v })} />
      <Area label="Intro paragraph" value={m.intro} onChange={(v) => set({ intro: v })} rows={4} />
      <ListEditor title="Interview tracks" items={m.tracks} addLabel="+ Add track"
        blank={() => ({ name: "New Track", description: "" })}
        onChange={(v) => set({ tracks: v })}
        render={(t, setT) => (
          <>
            <Text label="Track name" value={t.name} onChange={(v) => setT({ ...t, name: v })} />
            <Area label="Description" value={t.description} onChange={(v) => setT({ ...t, description: v })} />
          </>
        )} />
      <div style={{ marginTop: 26 }}>
        <Text label="Booking banner heading" value={m.bannerTitle} onChange={(v) => set({ bannerTitle: v })} />
        <div className="grid grid-2">
          <Text label="Visit button label" value={m.visitLabel} onChange={(v) => set({ visitLabel: v })} />
          <Text label="Visit button URL" value={m.visitUrl} onChange={(v) => set({ visitUrl: v })} />
        </div>
        <div className="grid grid-2">
          <Text label="Book button label" value={m.bookLabel} onChange={(v) => set({ bookLabel: v })} />
          <Text label="WhatsApp booking message" value={m.bookMessage} onChange={(v) => set({ bookMessage: v })} />
        </div>
      </div>
    </>
  );
}

function LearningTab({ site, patchSite }: TabProps) {
  const l = site.learning;
  const set = (patch: Partial<typeof l>) => patchSite("learning", { ...l, ...patch });
  return (
    <>
      <SectionHead title="Learning Page" hint="Sidebar topics and page text. The Git simulator itself stays as built." />
      <Text label="Browser title" value={l.pageTitle} onChange={(v) => set({ pageTitle: v })} />
      <Area label="Page description (SEO)" value={l.pageDescription} onChange={(v) => set({ pageDescription: v })} />
      <div className="grid grid-2">
        <Text label="Sidebar small label" value={l.sidebarEyebrow} onChange={(v) => set({ sidebarEyebrow: v })} />
        <Text label="Sidebar heading" value={l.sidebarTitle} onChange={(v) => set({ sidebarTitle: v })} />
      </div>
      <Area label="Sidebar intro" value={l.sidebarIntro} onChange={(v) => set({ sidebarIntro: v })} />
      <ListEditor title="Sidebar topics" items={l.topics} addLabel="+ Add topic"
        blank={() => ({ name: "New Topic", badge: "Soon", active: false })}
        onChange={(v) => set({ topics: v })}
        render={(t, setT) => (
          <div className="grid grid-2">
            <Text label="Topic name" value={t.name} onChange={(v) => setT({ ...t, name: v })} />
            <Text label="Badge (Live / Soon)" value={t.badge} onChange={(v) => setT({ ...t, badge: v })} />
            <Check label="Active (clickable)" value={t.active} onChange={(v) => setT({ ...t, active: v })} />
          </div>
        )} />
      <div style={{ marginTop: 30 }}>
        <div className="grid grid-2">
          <Text label="Main small label" value={l.eyebrow} onChange={(v) => set({ eyebrow: v })} />
          <Text label="Main heading" value={l.title} onChange={(v) => set({ title: v })} />
        </div>
        <Text label="Heading highlighted part (blue)" value={l.highlight} onChange={(v) => set({ highlight: v })} />
        <Area label="Intro paragraph" value={l.lead} onChange={(v) => set({ lead: v })} rows={4} />
        <Text label="Architecture heading" value={l.archTitle} onChange={(v) => set({ archTitle: v })} />
        <Area label="Architecture intro" value={l.archIntro} onChange={(v) => set({ archIntro: v })} rows={4} />
        <Lines label="Data-flow steps" value={l.flow} onChange={(v) => set({ flow: v.filter(Boolean) })} />
      </div>
      <ListEditor title="Architecture cards" items={l.archCards} addLabel="+ Add card"
        blank={() => ({ title: "New Card", body: "" })}
        onChange={(v) => set({ archCards: v })}
        render={(card, setCard) => (
          <>
            <Text label="Card title" value={card.title} onChange={(v) => setCard({ ...card, title: v })} />
            <Area label="Card text" value={card.body} onChange={(v) => setCard({ ...card, body: v })} />
          </>
        )} />
      <div style={{ marginTop: 22 }}>
        <Area label="Rule-of-thumb text" value={l.ruleText} onChange={(v) => set({ ruleText: v })} rows={3} />
      </div>
    </>
  );
}

function HeaderFooterTab({ site, patchSite }: TabProps) {
  const h = site.header;
  const f = site.footer;
  const seo = site.seo;
  const linkRender = (l: any, setL: (v: any) => void) => (
    <div className="grid grid-2">
      <Text label="Label" value={l.label} onChange={(v) => setL({ ...l, label: v })} />
      <Text label="Link" value={l.href} onChange={(v) => setL({ ...l, href: v })} />
    </div>
  );
  return (
    <>
      <SectionHead title="Header" />
      <div className="grid grid-2">
        <Text label="Logo badge letter" value={h.logoBadge}
          onChange={(v) => patchSite("header", { ...h, logoBadge: v })} />
        <Text label="Logo text (after badge)" value={h.logoText}
          onChange={(v) => patchSite("header", { ...h, logoText: v })} />
      </div>
      <Text label="WhatsApp button label" value={h.whatsappLabel}
        onChange={(v) => patchSite("header", { ...h, whatsappLabel: v })} />
      <ListEditor title="Menu links" items={h.nav} addLabel="+ Add menu link"
        blank={() => ({ label: "New Link", href: "/" })}
        onChange={(v) => patchSite("header", { ...h, nav: v })} render={linkRender} />

      <div style={{ marginTop: 34 }}>
        <SectionHead title="Footer" />
        <div className="grid grid-2">
          <Text label="Logo badge letter" value={f.logoBadge}
            onChange={(v) => patchSite("footer", { ...f, logoBadge: v })} />
          <Text label="Logo text (after badge)" value={f.logoText}
            onChange={(v) => patchSite("footer", { ...f, logoText: v })} />
        </div>
        <Area label="Footer description" value={f.description}
          onChange={(v) => patchSite("footer", { ...f, description: v })} />
        <div className="grid grid-2">
          <Text label="Quick links heading" value={f.quickLinksHeading}
            onChange={(v) => patchSite("footer", { ...f, quickLinksHeading: v })} />
          <Text label="Contact heading" value={f.contactHeading}
            onChange={(v) => patchSite("footer", { ...f, contactHeading: v })} />
        </div>
        <ListEditor title="Footer quick links" items={f.quickLinks} addLabel="+ Add link"
          blank={() => ({ label: "New Link", href: "/" })}
          onChange={(v) => patchSite("footer", { ...f, quickLinks: v })} render={linkRender} />
        <div style={{ marginTop: 22 }}>
          <Text label="Copyright line — {year} fills automatically" value={f.copyright}
            onChange={(v) => patchSite("footer", { ...f, copyright: v })} />
        </div>
      </div>

      <div style={{ marginTop: 34 }}>
        <SectionHead title="SEO & Share Preview" hint="Browser title, Google description and the card shown when the link is shared." />
        <Text label="Site title" value={seo.title} onChange={(v) => patchSite("seo", { ...seo, title: v })} />
        <Area label="Site description" value={seo.description} onChange={(v) => patchSite("seo", { ...seo, description: v })} />
        <Text label="Share title" value={seo.ogTitle} onChange={(v) => patchSite("seo", { ...seo, ogTitle: v })} />
        <Area label="Share description" value={seo.ogDescription} onChange={(v) => patchSite("seo", { ...seo, ogDescription: v })} />
        <ImageField label="Share image" value={seo.ogImage} onChange={(v) => patchSite("seo", { ...seo, ogImage: v })} />
        <Text label="Job title (structured data)" value={seo.jobTitle} onChange={(v) => patchSite("seo", { ...seo, jobTitle: v })} />
      </div>
    </>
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
        <ImageField label="Project image (optional)" value={value.image ?? ""} onChange={(v) => set("image", v)} />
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
