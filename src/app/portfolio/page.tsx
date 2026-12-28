import { getContent } from "@/lib/store";
import { ProjectCard } from "@/components/Cards";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export const metadata = { title: "Portfolio — Haseeb Zahid", description: "Live projects by Haseeb Zahid: e-commerce store, AI news site, MockLab and more." };

export default async function PortfolioPage() {
  const { projects } = await getContent();
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">Recent Work</span>
          <h2>My <span className="grad-text">Portfolio</span></h2>
          <p>Real projects, live on the internet — click and see them working.</p>
        </div>
        <div className="grid grid-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 100}><ProjectCard p={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
