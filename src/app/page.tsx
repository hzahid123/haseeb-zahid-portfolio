import Link from "next/link";
import { getContent } from "@/lib/store";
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
const WA = "https://wa.me/923044756078?text=Hi%20Haseeb%2C%20I%20need%20a%20website%20for%20my%20business.";

const skills: [string, number, string][] = [
  ["ASP.NET Core / C#", 92, "#512BD4"],
  ["Angular / React / Next.js", 90, "#DD0031"],
  ["E-Commerce & Admin Panels", 94, "#0b4f8c"],
  ["SQL Server / EF Core", 88, "#CC2927"],
  ["TypeScript & APIs", 90, "#3178C6"],
  ["Docker / Azure / Deployment", 84, "#0078D4"],
];

export default async function Home() {
  const { services, projects, posts } = await getContent();
  const published = posts.filter((p) => p.published);

  return (
    <>
      {/* 1 HERO — reference architecture */}
      <section className="hero" id="home">
        <div className="hero-dots" aria-hidden />
        <div className="orb orb-1" aria-hidden /><div className="orb orb-2" aria-hidden />
        <div className="wrap hero-grid">
          <Reveal>
            <span className="eyebrow"><Sparkles size={15} /> Welcome</span>
            <h1>Hi, I&apos;m <span className="grad-text">Haseeb Zahid</span></h1>
            <p className="roles"><Roles /></p>
            <p className="lead">
              I build complete web solutions from database to interface — online stores with admin panels,
              business web apps and APIs in ASP.NET Core, Angular, React and Next.js. You see a preview first,
              and you deal directly with me. No agency, no middleman.
            </p>
            <div className="hero-cta">
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Hire Me on WhatsApp <ArrowRight size={18} /></a>
              <Link className="btn btn-ghost" href="/portfolio">View Live Work</Link>
            </div>
            <div className="hero-proof">
              <span><BadgeCheck size={19} /> Preview before launch</span>
              <span><ShieldCheck size={19} /> Direct with the developer</span>
              <span><Rocket size={19} /> Deployed &amp; handed over</span>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="hero-photo">
              <div className="photo-shape" aria-hidden />
              <div className="frame"><img src="/haseeb.jpg" alt="Haseeb Zahid" /></div>
              <div className="chip-float chip-a"><span className="pulse-dot" /> Available for projects</div>
              <div className="chip-float chip-b"><GraduationCap size={20} /> BSCS · UET Lahore</div>
              <div className="chip-float chip-c"><ShoppingBag size={20} /> Live store taking orders</div>
            </div>
          </Reveal>
        </div>

        <div className="wrap hero-features">
          {[
            [Layers3, "Complete Web Solutions", "Database, APIs, admin panel and a beautiful interface — every layer handled by one developer."],
            [MonitorSmartphone, "Interfaces People Enjoy", "Responsive, fast and professional designs that look right on every phone and screen."],
            [ShoppingBag, "Stores That Sell", "E-commerce with cash on delivery, discounts, reviews, order tracking and SEO-ready pages."],
          ].map(([Icon, title, text]: any, i) => (
            <Reveal key={title} delay={i * 110}>
              <Tilt><article className="feature-card">
                <span className="feature-icon"><Icon size={30} /></span>
                <h3>{title}</h3><p>{text}</p>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2 RECENT WORK */}
      <section id="portfolio" className="section-soft">
        <div className="wrap">
          <div className="split-head">
            <Reveal><span className="eyebrow">Recent Work</span>
              <h2>Look at my portfolio and <span className="grad-text">give me your feedback</span></h2>
            </Reveal>
            <Reveal delay={100}><div className="stat-strip">
              <div><b>{projects.length}+</b><span>Projects built</span></div>
              <div><b>3</b><span>Live websites</span></div>
              <div><b>100%</b><span>Preview first</span></div>
            </div></Reveal>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 100}><ProjectCard p={p} /></Reveal>)}
          </div>
          <ViewMore href="/portfolio" label="View More Projects" />
        </div>
      </section>

      {/* 3 ABOUT ME — rich, reference style */}
      <section id="about" className="about-section">
        <div className="wrap">
          <div className="about-top">
            <Reveal>
              <div className="about-photo-wrap">
                <div className="about-photo"><img src="/haseeb.jpg" alt="Haseeb Zahid" /></div>
                <div className="exp-badge"><Award size={28} /><div><b>Full-Stack</b><span>Website Builder</span></div></div>
                <div className="about-mini-stack" aria-hidden>
                  <span style={{ background: "#512BD4" }}>C#</span><span style={{ background: "#DD0031" }}>A</span>
                  <span style={{ background: "#149ECA" }}>⚛</span><span style={{ background: "#111" }}>N</span>
                  <span style={{ background: "#3178C6" }}>TS</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="eyebrow">About Me</span>
              <h2 className="about-title">I develop websites that <span className="grad-text">help businesses grow</span></h2>
              <p className="about-lead">
                Hey there! I&apos;m Haseeb Zahid, a software developer from Lahore with a BSCS from UET. I love
                bringing ideas to life through code — from the database behind the scenes to the interface your
                customers actually touch.
              </p>
              <p className="about-copy">
                I have built and launched a complete e-commerce store with its own admin panel that takes real
                orders, an AI news website with a private writing admin, and business applications with ASP.NET
                Core and Angular. My specialty is taking your vision and turning it into a working product people
                enjoy using — and going the extra mile so it feels personal, fast and genuinely useful.
              </p>
              <div className="role-checks">
                <span><Check size={20} /> Professional Website Builder</span>
                <span><Check size={20} /> ASP.NET Core &amp; Angular Developer</span>
                <span><Check size={20} /> E-Commerce Store Specialist</span>
                <span><Check size={20} /> Next.js &amp; React Developer</span>
              </div>
              <div className="hero-cta">
                <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Let&apos;s Build Yours <ArrowRight size={18} /></a>
                <Link className="btn btn-ghost" href="/services">Explore Services</Link>
              </div>
            </Reveal>
          </div>

          <div className="about-grid lower-about">
            <Reveal>
              <h3 className="sub-title">Personal Information</h3>
              <div className="info-list">
                {[["Name", "Haseeb Zahid"], ["Based in", "Lahore, Pakistan"], ["Education", "BSCS, UET Lahore"],
                  ["Email", "haseebzahid908@gmail.com"], ["WhatsApp", "+92 304 4756078"],
                  ["LinkedIn", "haseeb-zahid-dev"], ["GitHub", "hzahid123"], ["Freelance", "Available"]]
                  .map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="sub-title">My Skills</h3>
              {skills.map(([name, pct, color]) => (
                <div className="skill" key={name}>
                  <div className="skill-head"><span>{name}</span><span>{pct}%</span></div>
                  <div className="bar"><i style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, var(--blue-400))` }} /></div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="resume-grid">
            <Reveal>
              <h3 className="resume-title"><GraduationCap size={26} /> Education</h3>
              <div className="v-timeline">
                <article><span>2020 — 2025</span><h4>BSCS in Computer Science</h4><b>University of Engineering &amp; Technology, Lahore</b>
                  <p>Graduated with a Bachelor&apos;s in Computer Science from UET Lahore — software engineering, data structures, algorithms, databases and modern web development.</p></article>
                <article><span>Continuous</span><h4>Modern Web Development</h4><b>ASP.NET Core · Angular · React · Next.js</b>
                  <p>Always learning the current stack: APIs, cloud deployment, e-commerce systems and performance-focused frontends.</p></article>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="resume-title"><BriefcaseBusiness size={26} /> Experience</h3>
              <div className="v-timeline">
                <article><span>Sep 2025 — Present</span><h4>Independent Website Builder &amp; Developer</h4><b>Personal services — direct with clients</b>
                  <p>Building complete stores and business web apps directly for clients, including my own live e-commerce store with admin, orders and WhatsApp notifications.</p></article>
                <article><span>Jan — Jun 2025</span><h4>Software Developer</h4><b>Informatics Lab</b>
                  <p>Full-stack development with ASP.NET Core, Angular and SQL Server — backend APIs, frontend interfaces and the complete development lifecycle.</p></article>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 COLORFUL TECH STACK */}
      <section className="stack-section">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow"><Code2 size={15} /> My Tech Stack</span>
            <h2>Tools I build <span className="grad-text">with every day</span></h2>
            <p>One developer, the complete stack — backend, frontend, database, cloud and deployment.</p>
          </div>
          <Reveal><TechStack /></Reveal>
        </div>
      </section>

      {/* 5 SERVICES */}
      <section id="services">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">My Services</span>
            <h2>What I can build <span className="grad-text">for you</span></h2>
            <p>Complete solutions, not half-finished pages — from the first preview to launch and support.</p>
          </div>
          <div className="grid grid-3">
            {services.slice(0, 3).map((s, i) => <Reveal key={s.id} delay={i * 100}><ServiceCard s={s} /></Reveal>)}
          </div>
          <ViewMore href="/services" label="View More Services" />
        </div>
      </section>

      {/* 6 PRICING — reference architecture */}
      <section className="section-soft">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Pricing</span>
            <h2>The best packages to <span className="grad-text">get your best</span></h2>
            <p>Clear scope before we start. 40% to begin, 40% on preview approval, 20% on launch.</p>
          </div>
          <div className="pricing-grid">
            <Reveal><Tilt><article className="price-card">
              <span className="price-tag">Launch Store</span><h3>Start selling online</h3>
              <ul>{["Complete storefront + admin panel", "Products, orders & customers", "Cash on delivery & shipping rules", "Mobile-first professional design", "Deployed & handed over"].map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
            </article></Tilt></Reveal>
            <Reveal delay={120}><Tilt><article className="price-card featured">
              <span className="popular">Popular</span>
              <span className="price-tag light">Growth Store</span><h3>Store + growth tools</h3>
              <ul>{["Everything in Launch Store", "Discount codes & moderated reviews", "Order tracking & WhatsApp alerts", "SEO-ready pages & sitemap", "Blog & content pages", "Launch support"].map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
              <a className="btn btn-white" href={WA} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
            </article></Tilt></Reveal>
          </div>
          <p className="pricing-note"><Wrench size={18} /> Need a custom business app or API instead? Message me — custom quote after a short discussion.</p>
        </div>
      </section>

      {/* 7 BLOG */}
      <section id="blog">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">My Blog</span>
            <h2>Notes on building <span className="grad-text">websites that sell</span></h2>
          </div>
          <div className="grid grid-3">
            {published.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 100}><BlogCard p={p} /></Reveal>)}
          </div>
          <ViewMore href="/blog" label="View More Articles" />
        </div>
      </section>

      {/* 8 FREELANCE BANNER */}
      <section className="banner-section">
        <div className="wrap"><Reveal><div className="banner">
          <div><span className="banner-eyebrow">Have a project in mind?</span>
            <h2>I&apos;m <em>available</em> for freelance work</h2></div>
          <a className="btn btn-white" href={WA} target="_blank" rel="noopener noreferrer">Hire Me Now <ArrowRight size={18} /></a>
        </div></Reveal></div>
      </section>

      {/* 9 CONTACT */}
      <section id="contact">
        <div className="wrap">
          <div className="contact-layout">
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="contact-title">Let&apos;s talk?</h2>
              <p className="about-copy">It&apos;s all about the people behind a brand and the customers experiencing it.
                Tell me about your project on WhatsApp — I reply personally, we plan the preview first, and you
                approve before anything goes live.</p>
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Start on WhatsApp</a>
              <div className="side-note compact">
                <div><h3>Side work — MockLab</h3>
                  <p>Alongside development, I take mock interviews for developers, PKR 2,000 per session with written feedback.</p></div>
                <a className="btn btn-ghost btn-small" href="https://mocklab-haseeb.vercel.app" target="_blank" rel="noopener noreferrer">Visit MockLab</a>
              </div>
            </Reveal>
            <div className="contact-stack">
              {[
                [MessageCircle, "WhatsApp", "+92 304 4756078", "Chat now →", "https://wa.me/923044756078"],
                [Mail, "My Email", "haseebzahid908@gmail.com", "Send email →", "mailto:haseebzahid908@gmail.com"],
                [MapPin, "Based in", "Lahore, Pakistan — remote worldwide", "LinkedIn →", "https://www.linkedin.com/in/haseeb-zahid-dev/"],
              ].map(([Icon, title, text, link, href]: any, i) => (
                <Reveal key={title} delay={i * 100}><Tilt><article className="contact-card">
                  <span className="feature-icon"><Icon size={27} /></span>
                  <div><h3>{title}</h3><p>{text}</p><a className="card-link" href={href} target="_blank" rel="noopener noreferrer">{link}</a></div>
                </article></Tilt></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
