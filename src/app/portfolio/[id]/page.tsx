import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { ProjectCard } from "@/components/Cards";

export const dynamic = "force-dynamic";

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { projects } = await getContent();
  const p = projects.find((x) => x.id === id);
  if (!p) notFound();
  const others = projects.filter((x) => x.id !== id).slice(0, 3);
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap article">
        <span className="eyebrow">{p.category}</span>
        <h1>{p.title}</h1>
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.title} style={{ borderRadius: 20, margin: "10px 0 26px", width: "100%" }} />
        ) : null}
        <p>{p.description}</p>
        <div className="tags" style={{ margin: "20px 0 30px" }}>{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {p.link && (
            <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">View Live Project →</a>
          )}
          <Link className="btn btn-ghost" href="/portfolio">← All Projects</Link>
        </div>
      </div>
      {others.length > 0 && (
        <div className="wrap" style={{ marginTop: 80 }}>
          <div className="sec-head center"><h2>More <span className="grad-text">projects</span></h2></div>
          <div className="grid grid-3">{others.map((o) => <ProjectCard key={o.id} p={o} />)}</div>
        </div>
      )}
    </section>
  );
}
