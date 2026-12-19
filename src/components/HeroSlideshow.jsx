import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Hero background slideshow: five programming photos (Unsplash) that slide
 * horizontally and crossfade every ~5 seconds, behind a strong readability
 * overlay. Decorative only (alt="" / aria-hidden on the images); the dot
 * indicators are real buttons so visitors can pause on a frame they like.
 *
 * Behaviour:
 * - Pauses on hover, on focus within, and while the tab is hidden.
 * - prefers-reduced-motion: first photo shown static, no auto-advance.
 * - First image loads eagerly (it is the hero's largest paint); the rest
 *   are lazy so they never compete with the text.
 * - Overlay opacity keeps hero text contrast independent of the photos in
 *   both themes and at 320px.
 */

const SLIDE_MS = 5000;

const photos = [
  "photo-1498050108023-c5249f4df085",
  "photo-1461749280684-dccba630e2f6",
  "photo-1555066931-4365d14bab8c",
  "photo-1517180102446-f3ece451e9d8",
  "photo-1587620962725-abab7fe55159",
];

function photoUrl(id, width) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=entropy&w=${width}&q=85`;
}

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  // Pause while the hero is scrolled out of view — no point animating
  // (or decoding new frames) for nobody.
  useEffect(() => {
    const node = rootRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || reducedMotion.current) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActive((index) => (index + 1) % photos.length);
      }
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, inView]);

  const goTo = useCallback((index) => {
    setActive(index);
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-backdrop"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-slides" aria-hidden="true">
        {photos.map((id, index) => (
          <div
            key={id}
            className="hero-slide"
            data-active={index === active}
            data-position={
              index < active ? "before" : index > active ? "after" : "current"
            }
          >
            <img
              src={photoUrl(id, 1920)}
              srcSet={`${photoUrl(id, 960)} 960w, ${photoUrl(id, 1920)} 1920w`}
              sizes="100vw"
              alt=""
              width={1600}
              height={1000}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
        <div className="hero-backdrop-veil" />
      </div>

      <div className="hero-slide-dots" role="group" aria-label="Hero background photos">
        {photos.map((id, index) => (
          <button
            key={id}
            type="button"
            className="hero-slide-dot"
            data-active={index === active}
            aria-label={`Show background photo ${index + 1} of ${photos.length}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
