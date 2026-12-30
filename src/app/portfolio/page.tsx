import { getContent } from "@/lib/store";
import { ProjectCard } from "@/components/Cards";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { site } = await getContent();
  return { title: site.portfolioSection.pageTitle, description: site.portfolioSection.pageDescription };
}

export default async function PortfolioPage() {
  const { projects, site } = await getContent();
  const h = site.portfolioSection;
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">{h.eyebrow}</span>
          <h2>{h.title} <span className="grad-text">{h.highlight}</span></h2>
          <p>{h.intro}</p>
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
