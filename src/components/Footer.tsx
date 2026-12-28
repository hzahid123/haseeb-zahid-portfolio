import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="logo">
            <span className="logo-badge">H</span>
            <span>aseeb&nbsp;Zahid</span>
          </Link>
          <p>Website builder &amp; software developer. I build complete stores and business web apps — preview first, direct with me.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/#about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/mock-lab">MockLab</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="https://wa.me/923044756078" target="_blank" rel="noopener noreferrer">WhatsApp: +92 304 4756078</a>
          <a href="mailto:haseebzahid908@gmail.com">haseebzahid908@gmail.com</a>
          <a href="https://www.linkedin.com/in/haseeb-zahid-dev/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/hzahid123" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} Haseeb Zahid. All rights reserved.</div>
    </footer>
  );
}
