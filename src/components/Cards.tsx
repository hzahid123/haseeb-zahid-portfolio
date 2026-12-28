import Link from "next/link";
import Tilt from "./Tilt";
import type { Service, Project, BlogPost } from "@/lib/content";
import { ArrowRight, CalendarDays, Code2, LifeBuoy, PackageSearch, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

const serviceIcons: Record<string, any> = {
  "svc-ecommerce": ShoppingBag,
  "svc-webapps": Code2,
  "svc-wordpress": ShieldCheck,
  "svc-daraz": PackageSearch,
  "svc-care": LifeBuoy,
};

export function ServiceCard({ s }: { s: Service }) {
  const Icon = serviceIcons[s.id] || Sparkles;
  return (
    <Tilt><article className="card service-card">
      <div className="icon" aria-hidden><Icon size={30} /></div>
      <h3>{s.title}</h3><p>{s.description}</p>
      <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
      {s.priceNote && <p className="price-note">{s.priceNote}</p>}
      <Link className="card-link" href={`/services/${s.id}`}>View service <ArrowRight size={16} /></Link>
    </article></Tilt>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Tilt><article className="card project-card">
      <div className="project-visual">
        {p.image ? <img src={p.image} alt={p.title} /> : (
          <><span className="pv-orb" /><span className="pv-title">{p.title.split("—")[0]}</span><span className="pv-cat">{p.category}</span></>
        )}
      </div>
      <p className="proj-cat">{p.category}</p>
      <h3>{p.title}</h3><p>{p.description}</p>
      <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <Link className="card-link" href={`/portfolio/${p.id}`}>View project <ArrowRight size={16} /></Link>
    </article></Tilt>
  );
}

export function BlogCard({ p }: { p: BlogPost }) {
  return (
    <Tilt><article className="card blog-card">
      <div className="blog-visual"><CalendarDays size={30} /><span>{p.date}</span></div>
      <h3>{p.title}</h3><p>{p.excerpt}</p>
      <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
      <Link className="card-link" href={`/blog/${p.slug}`}>Read article <ArrowRight size={16} /></Link>
    </article></Tilt>
  );
}

export function ViewMore({ href, label }: { href: string; label: string }) {
  return <div style={{ textAlign: "center", marginTop: 46 }}><Link className="btn" href={href}>{label} <ArrowRight size={17} /></Link></div>;
}
