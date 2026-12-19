import { useEffect, useState } from "react";
import { profile } from "../data/content";
import HeroSlideshow from "./HeroSlideshow";
import Reveal from "./Reveal";
import { heroPhoto } from "../data/photos";
import { TechIcon } from "./icons";

/**
 * Homepage hero (fresh words, owner order 2026-12-20): the old
 * "Hi, I'm ..." line is gone. Friendly promise for shop owners first,
 * his name right after, then one rotating line that names each
 * service in plain words. Words rise in one by one on load.
 */
const heroTech = ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "GitHub"];

const rotatingLines = [
  "Websites that bring customers.",
  "WhatsApp replies while you sleep.",
  "Reels that get your shop seen.",
];

function RotatingLine() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((value) => (value + 1) % rotatingLines.length),
      2800,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="hero-rotate">
      <span className="visually-hidden">
        Websites that bring customers. WhatsApp replies while you sleep.
        Reels that get your shop seen.
      </span>
      <span className="hero-rotate-word" key={index} aria-hidden="true">
        {rotatingLines[index]}
      </span>
    </p>
  );
}

const headlineWords = ["Your", "business.", "Online.", "Open", "all", "day."];

export default function Hero() {
  return (
    <section className="hero" id="explore" aria-labelledby="hero-heading">
      <HeroSlideshow />
      <p className="visually-hidden">
        Background photos behind this introduction show programming work:
        code editors and laptops on developer desks, changing every few
        seconds.
      </p>
      <div className="container hero-grid">
        <Reveal variant="left">
          <p className="hero-pill">
            <span className="dot" aria-hidden="true" />
            Emanflow Digital is open for new work
          </p>

          <h1 id="hero-heading" className="hero-headline">
            {headlineWords.map((word, i) => (
              <span
                key={word + i}
                className={
                  word === "Online." ? "hero-word accent" : "hero-word"
                }
                style={{ animationDelay: `${i * 110}ms` }}
              >
                {word}
                {i < headlineWords.length - 1 ? " " : ""}
              </span>
            ))}
            <span className="visually-hidden">
              {" "}
              Website development in Pakistan by {profile.name} (
              {profile.shortName}).
            </span>
          </h1>

          <RotatingLine />

          <p className="hero-copy">
            Assalam-o-Alaikum. I am {profile.shortName}. I make websites for
            shops and small businesses in Pakistan. Clear prices. Honest
            work. Support in simple words.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#pricing">
              See clear prices
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="btn btn-secondary" href="#projects">
              View my work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Talk to me
            </a>
          </div>

          <ul className="hero-tech" aria-label="Technologies I build with">
            {heroTech.map((tech) => (
              <li key={tech}>
                <TechIcon name={tech} size={30} />
                <span>{tech === "Tailwind CSS" ? "Tailwind" : tech}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="right" delay={120}>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <img
                src={heroPhoto}
                alt={`Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786)`}
                width={460}
                height={460}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <figcaption className="hero-badge">
              <strong>{profile.shortName}</strong>
              <span>Founder. Emanflow Digital.</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
