import Tilt from "@/components/Tilt";
import { getContent, whatsappLink } from "@/lib/store";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { site } = await getContent();
  return { title: site.mocklab.pageTitle };
}

export default async function MockLabPage() {
  const { site } = await getContent();
  const m = site.mocklab;
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">{m.eyebrow}</span>
          <h2>{m.title} <span className="grad-text">{m.highlight}</span></h2>
          <p>{m.intro}</p>
        </div>
        <div className="grid grid-3">
          {m.tracks.map((t) => (
            <Tilt key={t.name}>
              <article className="card">
                <div className="icon" aria-hidden>🎤</div>
                <h3>{t.name}</h3>
                <p>{t.description}</p>
              </article>
            </Tilt>
          ))}
        </div>
        <div className="banner" style={{ marginTop: 56 }}>
          <h2>{m.bannerTitle}</h2>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
            <a className="btn" href={m.visitUrl} target="_blank" rel="noopener noreferrer">{m.visitLabel}</a>
            <a className="btn btn-ghost" href={whatsappLink(site, m.bookMessage)} target="_blank" rel="noopener noreferrer">{m.bookLabel}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
