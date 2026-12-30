import type { Metadata } from "next";
import "./learning.css";
import GitSim from "./GitSim";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return { title: site.learning.pageTitle, description: site.learning.pageDescription };
}

export default async function LearningPage() {
  const { site } = await getContent();
  const l = site.learning;
  return (
    <div className="learn">
      <aside className="learn-side">
        <span className="eyebrow">{l.sidebarEyebrow}</span>
        <h2>{l.sidebarTitle}</h2>
        <p>{l.sidebarIntro}</p>
        <nav aria-label="Learning topics">
          {l.topics.map((t) => (
            <button key={t.name} className={`topic ${t.active ? "active" : "soon"}`} disabled={!t.active} aria-current={t.active ? "page" : undefined}>
              {t.name}<small>{t.badge}</small>
            </button>
          ))}
        </nav>
      </aside>

      <div className="learn-main">
        <span className="eyebrow">{l.eyebrow}</span>
        <h1>{l.title} <span className="grad-text">{l.highlight}</span></h1>
        <p className="lead">{l.lead}</p>

        <GitSim />

        <section className="arch">
          <h2>{l.archTitle}</h2>
          <p>{l.archIntro}</p>
          <div className="flow" aria-label="Git data flow">
            {l.flow.map((step, i) => (
              <span key={step + i} style={{ display: "contents" }}>
                {i > 0 && "→"}<span>{step}</span>
              </span>
            ))}
          </div>
          <div className="arch-grid">
            {l.archCards.map((card) => (
              <article className="arch-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>{l.ruleText}</p>
        </section>
      </div>
    </div>
  );
}
