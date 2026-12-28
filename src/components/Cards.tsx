import Link from "next/link";
import Tilt from "./Tilt";
import type { Service, Project, BlogPost } from "@/lib/content";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Tilt>
      <article className="card">
        <div className="icon" aria-hidden>{s.icon || "◆"}</div>
        <h3>{s.title}</h3>
        <p>{s.description}</p>
        <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
        {s.priceNote && <p className="price-note">{s.priceNote}</p>}
        <Link className="card-link" href={`/services/${s.id}`}>View service →</Link>
      </article>
    </Tilt>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Tilt>
      <article className="card">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.title} style={{ borderRadius: 14, marginBottom: 18, aspectRatio: "16/10", objectFit: "cover", width: "100%" }} />
        ) : null}
        <p className="proj-cat">{p.category}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
        <Link className="card-link" href={`/portfolio/${p.id}`}>View project →</Link>
      </article>
    </Tilt>
  );
}

export function BlogCard({ p }: { p: BlogPost }) {
  return (
    <Tilt>
      <article className="card">
        <p className="blog-meta">{p.date}</p>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <Link className="card-link" href={`/blog/${p.slug}`}>Read article →</Link>
      </article>
    </Tilt>
  );
}

export function ViewMore({ href, label }: { href: string; label: string }) {
  return (
    <div style={{ textAlign: "center", marginTop: 44 }}>
      <Link className="btn" href={href}>{label} →</Link>
    </div>
  );
}
