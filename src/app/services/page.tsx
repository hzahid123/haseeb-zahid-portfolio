import { getContent } from "@/lib/store";
import { ServiceCard } from "@/components/Cards";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { site } = await getContent();
  return { title: site.servicesSection.pageTitle, description: site.servicesSection.pageDescription };
}

export default async function ServicesPage() {
  const { services, site } = await getContent();
  const h = site.servicesSection;
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">{h.eyebrow}</span>
          <h2>{h.title} <span className="grad-text">{h.highlight}</span></h2>
          <p>{h.intro}</p>
        </div>
        <div className="grid grid-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100}><ServiceCard s={s} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
