// From Uiverse.io by kennyotsu - https://uiverse.io/kennyotsu/fresh-lizard-20
// MIT License, Copyright (c) kennyotsu (kotsu)
import { useEffect, useState } from "react";
import "./UiverseLoader.css";

const WORDS = ["websites", "SEO", "design", "packages", "websites"];

/**
 * Homepage-only loader overlay. Shows the Uiverse word-spin animation
 * briefly on first load, then fades out and unmounts so it never blocks
 * content, clicks, or the LCP element. Honours prefers-reduced-motion.
 */
export default function UiverseLoader() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setGone(true);
      return undefined;
    }
    const fadeTimer = window.setTimeout(() => setFading(true), 1400);
    const goneTimer = window.setTimeout(() => setGone(true), 1850);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`ef-loader-overlay${fading ? " ef-loader-overlay--fading" : ""}`}
      role="status"
      aria-label="Loading Emanflow Digital"
    >
      <div className="ef-loader-card">
        <div className="ef-loader">
          <p>loading</p>
          <div className="ef-loader-words" aria-hidden="true">
            {WORDS.map((word, i) => (
              <span className="ef-loader-word" key={`${word}-${i}`}>
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
