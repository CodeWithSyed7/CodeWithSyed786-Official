import { useEffect, useRef } from "react";

// Props: children, className, delay (stagger in ms, kept small), and
// variant — "up", "left" or "right", the side the block slides in from.

/**
 * Tasteful slide-in when a block first scrolls into view (500–700ms,
 * ease-out, transform only — no layout shift, no horizontal overflow).
 * Fully disabled when the visitor prefers reduced motion, and content is
 * shown immediately if IntersectionObserver is unavailable.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.visible = "true";
            observer.unobserve(node);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      data-variant={variant}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
