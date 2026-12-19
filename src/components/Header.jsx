import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "../data/content";

// Homepage reference nav (2026-12-20): same sections as the reference
// image, every link a real anchor on this page.
const navLinks = [
  { label: "Home", href: "#explore" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

/**
 * Floating glass-pill header like the current live site
 * (separate brand / nav / action pills, shrinks after 50px scroll): </> Syed Eman brand,
 * anchor navigation with a blue active indicator, and a "Let's Talk"
 * call to action. On smaller screens the links move behind an
 * accessible menu button (closes on selection, Escape, or resize up).
 * The site is premium-dark only, so there is no light-theme toggle.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#explore");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
          }
        },
        { rootMargin: "-38% 0px -55% 0px" },
      );
      for (const link of navLinks) {
        const section = document.querySelector(link.href);
        if (section) observer.observe(section);
      }
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const onBreakpointChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpointChange);
    };
  }, [menuOpen]);

  const mobileLinks = [...navLinks, { label: "My Resume", href: "#resume" }];

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container header-inner">
        <a className="brand" href="#explore" aria-label="Emanflow Digital — CodeWithSyed786, back to top">
          <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span className="brand-text">
            <span className="brand-name">eman<span>flow</span></span>
            <small>{profile.brand}</small>
          </span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "true" : undefined}
                  data-active={activeHref === link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a className="btn btn-primary btn-small header-cta" href="#contact">
            Let&rsquo;s Talk
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav"
        data-open={menuOpen}
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        <div className="container">
          <ul>
            {mobileLinks.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <a href={link.href} onClick={closeMenu} data-active={activeHref === link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="btn btn-primary mobile-cta" href="#contact" onClick={closeMenu}>
                Let&rsquo;s Talk →
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
