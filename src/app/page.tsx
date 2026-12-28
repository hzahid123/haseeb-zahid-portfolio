import Link from "next/link";
import { getContent } from "@/lib/store";
import Tilt from "@/components/Tilt";
import { ServiceCard, ProjectCard, BlogCard, ViewMore } from "@/components/Cards";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

const skills: [string, number][] = [
  ["ASP.NET Core / C#", 92],
  ["Angular / React / Next.js", 90],
  ["E-Commerce & Admin Panels", 94],
  ["SQL Server / EF Core", 88],
];

export default async function Home() {
  const { services, projects, posts } = await getContent();
  const published = posts.filter((p) => p.published);

  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">
        <div className="orb orb-1" aria-hidden />
        <div className="orb orb-2" aria-hidden />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Welcome to my portfolio</span>
            <h1>
              Hi, I&apos;m <span className="grad-text">Haseeb Zahid</span>
            </h1>
            <p className="roles">Website Builder · Software Developer · E-Commerce Specialist</p>
            <p className="lead">
              I build complete web solutions from database to interface — online stores with admin panels and
              business web apps in ASP.NET Core, Angular, React and Next.js. Preview first, direct with me, no agency.
            </p>
            <div className="hero-cta">
              <a className="btn" href="https://wa.me/923044756078?text=Hi%20Haseeb%2C%20I%20need%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer">
                Hire Me on WhatsApp
              </a>
              <a className="btn btn-ghost" href="/portfolio">View Live Work ↓</a>
            </div>
            <div className="hero-stats">
              <div><b>Live</b><span>Store taking real orders</span></div>
              <div><b>BSCS</b><span>UET Lahore</span></div>
              <div><b>100%</b><span>Preview before launch</span></div>
            </div>
          </div>
          <div className="hero-photo">
            <div className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/haseeb.jpg" alt="Haseeb Zahid" />
            </div>
            <div className="chip-float chip-a">Available for projects</div>
            <div className="chip-float chip-b">Lahore · Remote worldwide</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <div className="about-grid">
            <Reveal>
              <span className="eyebrow">About Me</span>
              <h2 style={{ fontSize: "clamp(30px,4.4vw,46px)", marginBottom: 16 }}>
                I develop websites that <span className="grad-text">help businesses grow</span>
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 17 }}>
                I am a software developer from Lahore with a BSCS from UET. I have built and launched a complete
                e-commerce store with its own admin panel, an AI news website with a private writing admin, and
                business applications with ASP.NET Core and Angular. When you hire me, you deal directly with the
                person building your project.
              </p>
              <div className="info-grid">
                <div><b>Name</b>Haseeb Zahid</div>
                <div><b>Based in</b>Lahore, Pakistan</div>
                <div><b>Freelance</b>Available</div>
                <div><b>WhatsApp</b>+92 304 4756078</div>
                <div><b>Email</b>haseebzahid908@gmail.com</div>
                <div><b>LinkedIn</b>haseeb-zahid-dev</div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <span className="eyebrow">My Skills</span>
              <div style={{ marginTop: 8 }}>
                {skills.map(([name, pct]) => (
                  <div className="skill" key={name}>
                    <div className="skill-head"><span>{name}</span><span>{pct}%</span></div>
                    <div className="bar"><i style={{ width: `${pct}%` }} /></div>
                  </div>
                ))}
              </div>
              <p style={{ color: "var(--muted)" }}>
                Also: TypeScript, REST &amp; GraphQL APIs, Docker, Azure, SEO, Daraz seller support.
              </p>
            </Reveal>
          </div>

          <div className="timeline">
            <Reveal><div className="tl-item"><span>2020 — 2025</span><h3>BSCS, UET Lahore</h3><p>Bachelor&apos;s in Computer Science from the University of Engineering and Technology, Lahore.</p></div></Reveal>
            <Reveal delay={100}><div className="tl-item"><span>Jan — Jun 2025</span><h3>Software Developer, Informatics Lab</h3><p>Full-stack development with ASP.NET Core, Angular and SQL Server.</p></div></Reveal>
            <Reveal delay={200}><div className="tl-item"><span>Sep 2025 — Present</span><h3>Independent Developer</h3><p>Building stores and web apps for clients directly — including my own live e-commerce store.</p></div></Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">My Services</span>
            <h2>What I can build <span className="grad-text">for you</span></h2>
            <p>Complete solutions, not half-finished pages — from the first preview to launch and support.</p>
          </div>
          <div className="grid grid-3">
            {services.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 100}><ServiceCard s={s} /></Reveal>
            ))}
          </div>
          <ViewMore href="/services" label="View More Services" />
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Recent Work</span>
            <h2>Look at my portfolio and <span className="grad-text">give me your feedback</span></h2>
            <p>Real projects, live on the internet — click and see them working.</p>
          </div>
          <div className="grid grid-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 100}><ProjectCard p={p} /></Reveal>
            ))}
          </div>
          <ViewMore href="/portfolio" label="View More Projects" />
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">My Blog</span>
            <h2>Notes on building <span className="grad-text">websites that sell</span></h2>
          </div>
          <div className="grid grid-3">
            {published.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 100}><BlogCard p={p} /></Reveal>
            ))}
          </div>
          <ViewMore href="/blog" label="View More Articles" />
        </div>
      </section>

      {/* AVAILABLE BANNER */}
      <section style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Reveal>
            <div className="banner">
              <h2>I am available for freelance work</h2>
              <a className="btn" href="https://wa.me/923044756078?text=Hi%20Haseeb%2C%20I%20want%20to%20hire%20you%20for%20a%20project." target="_blank" rel="noopener noreferrer">
                Hire Me Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Contact</span>
            <h2>Let&apos;s talk?</h2>
            <p>Tell me about your project on WhatsApp — I reply personally and we plan the preview first.</p>
          </div>
          <div className="contact-cards">
            <Reveal><Tilt><article className="card"><div className="icon" aria-hidden>💬</div><h3>WhatsApp</h3><p>+92 304 4756078</p><a className="card-link" href="https://wa.me/923044756078" target="_blank" rel="noopener noreferrer">Chat now →</a></article></Tilt></Reveal>
            <Reveal delay={100}><Tilt><article className="card"><div className="icon" aria-hidden>✉️</div><h3>Email</h3><p>haseebzahid908@gmail.com</p><a className="card-link" href="mailto:haseebzahid908@gmail.com">Send email →</a></article></Tilt></Reveal>
            <Reveal delay={200}><Tilt><article className="card"><div className="icon" aria-hidden>🌍</div><h3>Based in</h3><p>Lahore, Pakistan — working remotely worldwide.</p><a className="card-link" href="https://www.linkedin.com/in/haseeb-zahid-dev/" target="_blank" rel="noopener noreferrer">LinkedIn →</a></article></Tilt></Reveal>
          </div>

          <div className="side-note" style={{ marginTop: 44 }}>
            <div>
              <h3>Side work — MockLab</h3>
              <p>Alongside development, I take mock interviews for developers: Frontend, Backend, DSA, OOP, Database and Behavioral tracks, PKR 2,000 per session with written feedback.</p>
            </div>
            <a className="btn btn-ghost" href="https://mocklab-haseeb.vercel.app" target="_blank" rel="noopener noreferrer">Visit MockLab</a>
          </div>
        </div>
      </section>
    </>
  );
}
