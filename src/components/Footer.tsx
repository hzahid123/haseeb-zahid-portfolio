import Link from "next/link";
import type { SiteSettings } from "@/lib/content";

export default function Footer({ site }: { site: SiteSettings }) {
  const f = site.footer;
  const c = site.contact;
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="logo">
            <span className="logo-badge">{f.logoBadge}</span>
            <span>{f.logoText.replace(/ /g, "\u00a0")}</span>
          </Link>
          <p>{f.description}</p>
        </div>
        <div>
          <h4>{f.quickLinksHeading}</h4>
          {f.quickLinks.map((l) => <Link key={l.href + l.label} href={l.href}>{l.label}</Link>)}
        </div>
        <div>
          <h4>{f.contactHeading}</h4>
          <a href={c.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {c.whatsappDisplay}</a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <a href={c.linkedinUrl} target="_blank" rel="noopener noreferrer">{c.linkedinLabel}</a>
          <a href={c.githubUrl} target="_blank" rel="noopener noreferrer">{c.githubLabel}</a>
        </div>
      </div>
      <div className="wrap footer-bottom">{f.copyright.replace("{year}", String(new Date().getFullYear()))}</div>
    </footer>
  );
}
