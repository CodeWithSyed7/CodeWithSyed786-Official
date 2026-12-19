import { profile, socials } from "../data/content";
import Reveal from "./Reveal";
import { heroPhoto } from "../data/photos";

/**
 * Hero (MASTER PRD 2026-12-20): identity first, honest copy.
 * Who he is, what he builds, then two clear actions.
 * No stock slideshow, no promotional slogan standing alone.
 */
export default function Hero() {
  return (
    <section className="hero" id="explore" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <Reveal variant="left">
          <p className="hero-eyebrow">
            {profile.shortName} · {profile.brand} · Founder, Emanflow Digital
          </p>
          <h1 id="hero-heading" className="hero-headline">
            Building practical digital experiences for real businesses.
          </h1>
          <p className="hero-copy">
            I&rsquo;m {profile.shortName}, a web developer in Pakistan focused
            on responsive websites, useful web applications and practical
            AI-powered solutions for shops and small businesses.
          </p>
          <p className="hero-availability">
            <span className="dot" aria-hidden="true" />
            Available for new projects · Clear prices below
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore My Work
              <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-secondary" href="#contact">
              Discuss a Project
            </a>
          </div>
          <ul className="hero-links" aria-label="Profiles">
            {socials.slice(0, 3).map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href="#pricing">See clear prices</a>
            </li>
          </ul>
        </Reveal>

        <Reveal variant="right" delay={60}>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <img
                src={heroPhoto}
                alt="Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786)"
                width={460}
                height={460}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <figcaption className="hero-badge">
              <strong>{profile.name}</strong>
              <span>Web developer · CIT student · Pakistan</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
