import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { ServiceCard } from "@/components/Cards";

export const dynamic = "force-dynamic";

export default async function ServiceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { services } = await getContent();
  const s = services.find((x) => x.id === id);
  if (!s) notFound();
  const others = services.filter((x) => x.id !== id).slice(0, 3);
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap article">
        <span className="eyebrow">Service</span>
        <h1>{s.icon} {s.title}</h1>
        <p>{s.description}</p>
        <h2 style={{ margin: "30px 0 14px" }}>What is included</h2>
        <ul style={{ listStyle: "none", display: "grid", gap: 10, marginBottom: 26 }}>
          {s.features.map((f) => (
            <li key={f} style={{ paddingLeft: 28, position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "var(--blue-600)", fontWeight: 900 }}>✓</span>{f}
            </li>
          ))}
        </ul>
        {s.priceNote && <p className="price-note">{s.priceNote}</p>}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 26 }}>
          <a className="btn" href={`https://wa.me/923044756078?text=${encodeURIComponent(`Hi Haseeb, I am interested in: ${s.title}`)}`} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp
          </a>
          <Link className="btn btn-ghost" href="/services">← All Services</Link>
        </div>
      </div>
      {others.length > 0 && (
        <div className="wrap" style={{ marginTop: 80 }}>
          <div className="sec-head center"><h2>More <span className="grad-text">services</span></h2></div>
          <div className="grid grid-3">{others.map((o) => <ServiceCard key={o.id} s={o} />)}</div>
        </div>
      )}
    </section>
  );
}
