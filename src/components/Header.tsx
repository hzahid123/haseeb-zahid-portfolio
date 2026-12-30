"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { SiteSettings } from "@/lib/content";

export default function Header({ site }: { site: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const h = site.header;
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap header-in">
        <Link href="/" className="logo" aria-label={`${site.hero.name} home`}>
          <span className="logo-badge">{h.logoBadge}</span>
          <span>{h.logoText.replace(/ /g, "\u00a0")}</span>
        </Link>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {h.nav.map((l) => (
            <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a className="btn btn-small" href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
            {h.whatsappLabel}
          </a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
