import Link from "next/link";
import { getContent, whatsappLink } from "@/lib/store";
import Tilt from "@/components/Tilt";
import Roles from "@/components/Roles";
import TechStack from "@/components/TechStack";
import { ServiceCard, ProjectCard, BlogCard, ViewMore } from "@/components/Cards";
import Reveal from "@/components/Reveal";
import {
  ArrowRight, Award, BadgeCheck, BriefcaseBusiness, Check, Code2, GraduationCap,
  Layers3, Mail, MapPin, MessageCircle, MonitorSmartphone, Rocket, ShieldCheck,
  ShoppingBag, Sparkles, Wrench,
} from "lucide-react";

export const dynamic = "force-dynamic";

const featureIcons: Record<string, any> = { layers: Layers3, monitor: MonitorSmartphone, shopping: ShoppingBag, code: Code2, rocket: Rocket, shield: ShieldCheck, wrench: Wrench, sparkles: Sparkles };
const proofIcons = [BadgeCheck, ShieldCheck, Rocket];
const contactIcons: Record<string, any> = { whatsapp: MessageCircle, email: Mail, location: MapPin };

export default async function Home() {
  const { services, projects, posts, site } = await getContent();
  const published = posts.filter((p) => p.published);
  const WA = whatsappLink(site);
  const { hero, about } = site;

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-dots" aria-hidden />
        <div className="orb orb-1" aria-hidden /><div className="orb orb-2" aria-hidden />
        <div className="wrap hero-grid">
          <Reveal>
            <span className="eyebrow"><Sparkles size={15} /> {hero.eyebrow}</span>
            <h1>{hero.greeting} <span className="grad-text">{hero.name}</span></h1>
            <p className="roles"><Roles roles={hero.roles} /></p>
            <p className="lead">{hero.lead}</p>
            <div className="hero-cta">
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">{hero.primaryButton} <ArrowRight size={18} /></a>
              <Link className="btn btn-ghost" href={hero.secondaryHref}>{hero.secondaryButton}</Link>
            </div>
            <div className="hero-proof">
              {hero.proof.map((text, i) => {
                const Icon = proofIcons[i % proofIcons.length];
                return <span key={text}><Icon size={19} /> {text}</span>;
              })}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="hero-photo">
              <div className="photo-shape" aria-hidden />
              <div className="frame"><img src={hero.photo} alt={hero.photoAlt} /></div>
              {hero.badgeA && <div className="chip-float chip-a"><span className="pulse-dot" /> {hero.badgeA}</div>}
              {hero.badgeB && <div className="chip-float chip-b"><GraduationCap size={20} /> {hero.badgeB}</div>}
            </div>
          </Reveal>
        </div>

        <div className="wrap hero-features">
          {hero.features.map((f, i) => {
            const Icon = featureIcons[f.icon] || Sparkles;
            return (
              <Reveal key={f.title} delay={i * 110}>
                <Tilt><article className="feature-card">
                  <span className="feature-icon"><Icon size={30} /></span>
                  <h3>{f.title}</h3><p>{f.text}</p>
                </article></Tilt>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="portfolio" className="section-soft">
        <div className="wrap">
          <div className="split-head">
            <Reveal><span className="eyebrow">{site.recentWork.eyebrow}</span>
              <h2>{site.recentWork.title} <span className="grad-text">{site.recentWork.highlight}</span></h2>
            </Reveal>
            <Reveal delay={100}><div className="stat-strip">
              {site.recentWork.stats.map((s) => (
                <div key={s.label}><b>{s.value.replace("{projects}", String(projects.length))}</b><span>{s.label}</span></div>
              ))}
            </div></Reveal>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 100}><ProjectCard p={p} /></Reveal>)}
          </div>
          <ViewMore href="/portfolio" label={site.recentWork.viewMoreLabel} />
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="wrap">
          <div className="about-top">
            <Reveal>
              <div className="about-photo-wrap">
                <div className="about-photo"><img src={about.photo} alt={about.photoAlt} /></div>
                <div className="exp-badge"><Award size={28} /><div><b>{about.badgeTitle}</b><span>{about.badgeText}</span></div></div>
                <div className="about-mini-stack" aria-hidden>
                  {about.miniStack.map((m) => <span key={m.label} style={{ background: m.color }}>{m.label}</span>)}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="eyebrow">{about.eyebrow}</span>
              <h2 className="about-title">{about.title} <span className="grad-text">{about.highlight}</span></h2>
              <p className="about-lead">{about.lead}</p>
              <p className="about-copy">{about.copy}</p>
              <div className="role-checks">
                {about.checks.map((c) => <span key={c}><Check size={20} /> {c}</span>)}
              </div>
              <div className="hero-cta">
                <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">{about.primaryButton} <ArrowRight size={18} /></a>
                <Link className="btn btn-ghost" href={about.secondaryHref}>{about.secondaryButton}</Link>
              </div>
            </Reveal>
          </div>

          <div className="about-grid lower-about">
            <Reveal>
              <h3 className="sub-title">{about.personalInfoHeading}</h3>
              <div className="info-list">
                {about.personalInfo.map((row) => <div key={row.label}><b>{row.label}</b><span>{row.value}</span></div>)}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="sub-title">{about.skillsHeading}</h3>
              {about.skills.map((s) => (
                <div className="skill" key={s.name}>
                  <div className="skill-head"><span>{s.name}</span><span>{s.percent}%</span></div>
                  <div className="bar"><i style={{ width: `${s.percent}%`, background: `linear-gradient(90deg, ${s.color}, var(--blue-400))` }} /></div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="resume-grid">
            <Reveal>
              <h3 className="resume-title"><GraduationCap size={26} /> {about.educationHeading}</h3>
              <div className="v-timeline">
                {about.education.map((t) => (
                  <article key={t.title}><span>{t.period}</span><h4>{t.title}</h4><b>{t.org}</b><p>{t.description}</p></article>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="resume-title"><BriefcaseBusiness size={26} /> {about.experienceHeading}</h3>
              <div className="v-timeline">
                {about.experience.map((t) => (
                  <article key={t.title}><span>{t.period}</span><h4>{t.title}</h4><b>{t.org}</b><p>{t.description}</p></article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stack-section">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow"><Code2 size={15} /> {site.stack.eyebrow}</span>
            <h2>{site.stack.title} <span className="grad-text">{site.stack.highlight}</span></h2>
            <p>{site.stack.intro}</p>
          </div>
          <Reveal><TechStack items={site.stack.items} /></Reveal>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">{site.servicesSection.eyebrow}</span>
            <h2>{site.servicesSection.title} <span className="grad-text">{site.servicesSection.highlight}</span></h2>
            <p>{site.servicesSection.intro}</p>
          </div>
          <div className="grid grid-3">
            {services.slice(0, 3).map((s, i) => <Reveal key={s.id} delay={i * 100}><ServiceCard s={s} /></Reveal>)}
          </div>
          <ViewMore href="/services" label={site.servicesSection.viewMoreLabel} />
        </div>
      </section>

      <section className="section-soft">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">{site.pricing.eyebrow}</span>
            <h2>{site.pricing.title} <span className="grad-text">{site.pricing.highlight}</span></h2>
            <p>{site.pricing.intro}</p>
          </div>
          <div className="pricing-grid">
            {site.pricing.plans.map((plan, i) => (
              <Reveal key={plan.tag} delay={i * 120}><Tilt><article className={`price-card${plan.featured ? " featured" : ""}`}>
                {plan.featured && plan.popularBadge && <span className="popular">{plan.popularBadge}</span>}
                <span className={`price-tag${plan.featured ? " light" : ""}`}>{plan.tag}</span><h3>{plan.title}</h3>
                <ul>{plan.features.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
                <a className={`btn${plan.featured ? " btn-white" : ""}`} href={WA} target="_blank" rel="noopener noreferrer">{plan.buttonLabel}</a>
              </article></Tilt></Reveal>
            ))}
          </div>
          <p className="pricing-note"><Wrench size={18} /> {site.pricing.note}</p>
        </div>
      </section>

      <section id="blog">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">{site.blogSection.eyebrow}</span>
            <h2>{site.blogSection.title} <span className="grad-text">{site.blogSection.highlight}</span></h2>
            {site.blogSection.intro && <p>{site.blogSection.intro}</p>}
          </div>
          <div className="grid grid-3">
            {published.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 100}><BlogCard p={p} /></Reveal>)}
          </div>
          <ViewMore href="/blog" label={site.blogSection.viewMoreLabel} />
        </div>
      </section>

      <section className="banner-section">
        <div className="wrap"><Reveal><div className="banner">
          <div><span className="banner-eyebrow">{site.banner.eyebrow}</span>
            <h2>{site.banner.titleBefore} <em>{site.banner.titleEmphasis}</em> {site.banner.titleAfter}</h2></div>
          <a className="btn btn-white" href={WA} target="_blank" rel="noopener noreferrer">{site.banner.buttonLabel} <ArrowRight size={18} /></a>
        </div></Reveal></div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="contact-layout">
            <Reveal>
              <span className="eyebrow">{site.contactSection.eyebrow}</span>
              <h2 className="contact-title">{site.contactSection.title}</h2>
              <p className="about-copy">{site.contactSection.text}</p>
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> {site.contactSection.buttonLabel}</a>
              <div className="side-note compact">
                <div><h3>{site.contactSection.mocklabTitle}</h3>
                  <p>{site.contactSection.mocklabText}</p></div>
                <a className="btn btn-ghost btn-small" href={site.contactSection.mocklabUrl} target="_blank" rel="noopener noreferrer">{site.contactSection.mocklabButton}</a>
              </div>
            </Reveal>
            <div className="contact-stack">
              {site.contactSection.cards.map((card, i) => {
                const Icon = contactIcons[card.icon] || MessageCircle;
                return (
                  <Reveal key={card.title} delay={i * 100}><Tilt><article className="contact-card">
                    <span className="feature-icon"><Icon size={27} /></span>
                    <div><h3>{card.title}</h3><p>{card.text}</p><a className="card-link" href={card.href} target="_blank" rel="noopener noreferrer">{card.linkLabel}</a></div>
                  </article></Tilt></Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
