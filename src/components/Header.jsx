import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/content";
import ThemeToggle from "./ThemeToggle";

/**
 * Sticky header with real anchor navigation. On smaller screens the links
 * move behind an accessible disclosure ("Menu") button that closes on link
 * selection, on Escape, and when the viewport grows back to desktop size.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(null);
  const menuButtonRef = useRef(null);
  const progressRef = useRef(null);

  // Scroll progress hairline + highlight the nav link for the section
  // currently on screen. Both are decorative aids; anchors work regardless.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }
      });
    };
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
      cancelAnimationFrame(frame);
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

  const mobileLinks = [
    { label: "Explore", href: "#explore" },
    ...navLinks,
    { label: "Resume", href: "#resume" },
  ];

  return (
    <header className="site-header">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="container header-inner">
        <a className="brand" href="#explore" aria-label={`${profile.brand} — back to top`}>
          <span className="brand-mark" aria-hidden="true">
            {"</>"}
          </span>
          <span>
            {profile.brand}
            <small>Frontend Developer</small>
          </span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a className="btn btn-secondary header-resume" href="#resume">
            Resume
          </a>
          <ThemeToggle />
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
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
            <span className="menu-label">Menu</span>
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
            {mobileLinks.map((link, index) => (
              <li key={`${link.href}-${link.label}`}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                  <span className="nav-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
