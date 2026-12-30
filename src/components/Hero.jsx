import { profile } from "../data/content";
import Reveal from "./Reveal";
import { heroPhoto } from "../data/heroPhoto";
import { TechIcon, UiIcon } from "./icons";

/**
 * Homepage hero (2026-12-20): recreated from the owner's reference
 * image — open-for-work pill, big navy/blue headline, two actions,
 * three trust points, portrait card with founder card and signature,
 * then the dark technology strip. Honest details only: real photo,
 * Jhelum location, technologies he genuinely uses.
 */

const trustPoints = [
  { icon: "award", title: "Modern Design", note: "Clean & Professional" },
  { icon: "bolt", title: "High Performance", note: "Fast & Optimized" },
  { icon: "shield", title: "Reliable Support", note: "Here When You Need Me" },
];

const technologies = [
  { name: "React", label: "React" },
  { name: "JavaScript", label: "JavaScript" },
  { name: "HTML", label: "HTML5" },
  { name: "CSS", label: "CSS3" },
  { name: "Tailwind CSS", label: "Tailwind" },
  { name: "GitHub", label: "GitHub" },
];

function TrustIcon({ name }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  };
  if (name === "bolt") {
    return (
      <svg {...common}>
        <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3 5 5.5v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10v-5L12 3Z" />
        <path d="m9 11.5 2.2 2.2L15.5 9.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.8 13.5-2 7 5.2-2.8 5.2 2.8-2-7" />
      <path d="m9.6 9 1.8 1.8 3.2-3.4" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero hero-ref" id="explore" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-ref-grid">
          <Reveal variant="left">
            <p className="hero-open-pill">
              <span className="dot" aria-hidden="true" />
              Emanflow Digital is <strong>open</strong> for new work
            </p>
            <h1 id="hero-heading" className="hero-ref-headline">
              I Build Digital
              <br />
              Experiences That
              <br />
              <span className="hero-ref-blue">
                Move Businesses
                <br />
                Forward.
              </span>
            </h1>
            <p className="hero-ref-copy">
              I craft modern websites, web applications and AI-powered
              solutions that help brands grow, engage and succeed online.
            </p>
            <div className="hero-ref-actions">
              <a className="btn hero-btn-primary ef-btn-glow" href="#projects">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2" />
                  <path d="M14 4c3-2 7-2 7-2s0 4-2 7l-8 8H7v-4l7-9Z" />
                  <circle cx="15" cy="9" r="1.8" />
                </svg>
                Explore My Work
              </a>
              <a className="btn hero-btn-secondary" href="#contact">
                <UiIcon name="chat" size={18} />
                Let&rsquo;s Discuss Your Project
              </a>
            </div>
            <ul className="hero-trust">
              {trustPoints.map((point) => (
                <li key={point.title}>
                  <span className="hero-trust-icon">
                    <TrustIcon name={point.icon} />
                  </span>
                  <span>
                    <strong>{point.title}</strong>
                    <small>{point.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="right" delay={60}>
            <figure className="hero-ref-portrait">
              <span className="hero-ref-blob" aria-hidden="true" />
              <div className="hero-ref-photo">
                <img
                  src={heroPhoto}
                  alt="Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786)"
                  width={460}
                  height={560}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="hero-founder-card">
                <strong>{profile.shortName}</strong>
                <span className="hero-founder-role">Founder &amp; Web Developer</span>
                <span className="hero-founder-place">
                  <UiIcon name="pin" size={15} />
                  Jhelum, Pakistan
                </span>
              </figcaption>
              <span className="hero-signature" aria-hidden="true">
                Syed Eman
              </span>
            </figure>
          </Reveal>
        </div>

        <div className="hero-tech-strip">
          <p className="hero-tech-title">Technologies I Work With</p>
          <ul>
            {technologies.map((tech) => (
              <li key={tech.label}>
                <TechIcon name={tech.name} size={30} />
                <span>{tech.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
