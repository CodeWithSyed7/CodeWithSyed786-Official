import { profile } from "../data/content";
import HeroSlideshow from "./HeroSlideshow";
import Reveal from "./Reveal";

/**
 * Editorial hero: who he is, what he builds, and two clear next steps.
 * No statistics or claims — just an honest status line.
 */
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
        <Reveal>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Open to small projects &amp; learning roles
          </p>

          <h1 id="hero-heading" aria-label="Syed Eman Ali Shah">
            <span aria-hidden="true">
              <span className="hero-word" style={{ "--word-index": 0 }}>
                Syed
              </span>{" "}
              <span className="hero-word shine" style={{ "--word-index": 1 }}>
                Eman
              </span>
              <br />
              <span className="hero-word" style={{ "--word-index": 2 }}>
                Ali
              </span>{" "}
              <span className="hero-word shine" style={{ "--word-index": 3 }}>
                Shah.
              </span>
            </span>
          </h1>

          <p className="hero-role">
            I build websites that work properly on a phone — not just in a
            screenshot.
          </p>

          <p className="hero-copy">
            I&rsquo;m a Computer Information Technology student and frontend
            developer. Most of my work is HTML, CSS, JavaScript and React;
            TypeScript is what I&rsquo;m learning now. I&rsquo;d rather ship a
            small thing that actually works than promise a big thing that
            doesn&rsquo;t — this page follows the same rule.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact me
            </a>
            <a className="btn btn-secondary" href="#resume">
              Resume
            </a>
          </div>

          <div className="hero-meta" aria-label="Current focus">
            <span>
              <strong>Focus</strong> — React + JavaScript
            </span>
            <span>
              <strong>Learning</strong> — TypeScript
            </span>
            <span>
              <strong>Style</strong> — Build → debug → improve
            </span>
          </div>

          <a className="scroll-cue" href="#about">
            <span className="cue-arrow" aria-hidden="true">
              ↓
            </span>
            Scroll to explore
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="hero-portrait">
            <figure className="portrait-card" style={{ margin: 0 }}>
              <img
                src={profile.avatarUrl}
                alt={`Portrait of ${profile.name}`}
                width={460}
                height={460}
                loading="eager"
                decoding="async"
              />
              <figcaption className="portrait-caption">
                <span className="name">{profile.name}</span>
                <span className="handle">@{profile.brand}</span>
              </figcaption>
            </figure>
            <div className="hero-badges" aria-hidden="true">
              <span className="hero-badge hero-badge-1">
                <b>React</b> interfaces
              </span>
              <span className="hero-badge hero-badge-2">
                <b>JavaScript</b> daily
              </span>
              <span className="hero-badge hero-badge-3">
                Mobile-first <b>UI</b>
              </span>
            </div>
            <p className="portrait-note">
              <strong>Developing, honestly.</strong> This portfolio shows real
              projects at their actual stage — built work, work in progress,
              and concepts are labelled as what they are.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
