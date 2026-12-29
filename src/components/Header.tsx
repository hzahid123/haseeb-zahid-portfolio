"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  ["Home", "/#home"],
  ["About", "/#about"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["Learning", "/learning"],
  ["MockLab", "/mock-lab"],
  ["Contact", "/#contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap header-in">
        <Link href="/" className="logo" aria-label="Haseeb Zahid home">
          <span className="logo-badge">H</span>
          <span>aseeb&nbsp;Zahid</span>
        </Link>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a className="btn btn-small" href="https://wa.me/923044756078" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
