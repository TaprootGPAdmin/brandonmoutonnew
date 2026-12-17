"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/advisory", label: "Advisory" },
  { href: "/frameworks", label: "Frameworks" },
  { href: "/ai", label: "AI for Leaders" },
  { href: "/blog", label: "Blog" },
  { href: "/speaking", label: "Speaking" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sticky nav scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
        <div className="nav__inner">
          <Link href="/" className="nav__logo">
            <img src="/assets/BM-Logo-Dark-12.jpg" alt="Brandon Mouton" />
          </Link>
          <div className="nav__links">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={isActive(l.href) ? "active" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="nav__cta">
            <Link href="/contact" className="btn btn--primary">
              Book a Discovery Call <span className="arrow">→</span>
            </Link>
          </div>
          <button
            type="button"
            className={`nav__hamburger${menuOpen ? " open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`nav__mobile${menuOpen ? " open" : ""}`}>
        <Link href="/">Home</Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact">Contact</Link>
        <Link href="/contact" className="btn btn--primary" style={{ marginTop: 24 }}>
          Book a Discovery Call <span className="arrow">→</span>
        </Link>
      </div>
    </>
  );
}
