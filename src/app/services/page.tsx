import { getContent } from "@/lib/store";
import { ServiceCard } from "@/components/Cards";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export const metadata = { title: "Services — Haseeb Zahid", description: "E-commerce stores with admin panels, business web apps and APIs, WordPress rescue, Daraz support and monthly care." };

export default async function ServicesPage() {
  const { services } = await getContent();
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">My Services</span>
          <h2>What I can build <span className="grad-text">for you</span></h2>
          <p>Complete solutions, not half-finished pages — from the first preview to launch and support.</p>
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
