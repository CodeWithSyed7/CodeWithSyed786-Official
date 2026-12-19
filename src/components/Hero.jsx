import { profile } from "../data/content";
import HeroSlideshow from "./HeroSlideshow";
import Reveal from "./Reveal";
import { TechIcon } from "./icons";

/**
 * Homepage hero, following design reference 1: introduction on the
 * left, his own portrait on the right in an asymmetric frame, a real
 * coding-workspace photo slideshow behind a dark veil, and a row of
 * the technologies he actually builds with. No statistics or claims.
 */
const heroTech = ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "GitHub"];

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
            Software Developer
          </p>

          <h1 id="hero-heading">
            Hi, I&rsquo;m
            <br />
            <span className="accent">{profile.shortName}</span>
            <span className="visually-hidden"> ({profile.name})</span>
          </h1>

          <p className="hero-role">
            I build modern websites, WhatsApp AI agents and social media marketing —
            digital solutions that work properly on a phone, not just in a
            screenshot.
          </p>

          <p className="hero-copy">
            I&rsquo;m a 3rd year Computer Information Technology student and
            frontend developer, building with HTML, CSS, JavaScript and React
            and learning in the open. What&rsquo;s on this page is labelled at
            its real stage — built work, work in progress, and concepts.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View My Projects
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact Me
            </a>
            <a className="btn btn-ghost" href="#resume">
              My Resume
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
                src={profile.avatarUrl}
                alt={`Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786)`}
                width={460}
                height={460}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
