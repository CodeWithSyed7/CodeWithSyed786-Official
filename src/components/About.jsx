import { profile, socials } from "../data/content";
import { aboutPhoto } from "../data/photos";
import Reveal from "./Reveal";
import { SocialIcon, TechIcon, UiIcon } from "./icons";

/**
 * About — redesigned from the owner's reference image (2026-12-20):
 * left intro + working-principle cards + actions, right portrait with
 * a dark founder panel, then a tech strip and philosophy quote.
 *
 * Honesty notes:
 * - The reference image showed 10+ projects / 5+ happy clients /
 *   2+ years. Those numbers are NOT verified, so the panel shows
 *   only true facts instead (listed live work, services, study).
 * - Location is Jhelum, Pakistan (confirmed by the owner).
 */

const principles = [
  {
    icon: "code",
    title: "Clean Code",
    text: "Simple, readable and maintainable code.",
  },
  {
    icon: "layers",
    title: "One Project at a Time",
    text: "Focused on quality, not quantity.",
  },
  {
    icon: "rocket",
    title: "Always Learning",
    text: "Exploring new tools and improving every day.",
  },
  {
    icon: "users",
    title: "Client First",
    text: "Clear communication and honest timelines.",
  },
];

/* True facts only — no invented statistics. */
const facts = [
  { icon: "trophy", value: "3", label: "Live Projects Listed" },
  { icon: "smile", value: "3", label: "Services Offered" },
  { icon: "code", value: "3rd Year", label: "CIT Student" },
  { icon: "shield", value: "Honest", label: "Scope & Price First" },
];

const tech = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "GitHub"];

/* Small stroke icons used only in this section. */
function AboutIcon({ name, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  };
  switch (name) {
    case "code":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m9 9-3 3 3 3M15 9l3 3-3 3" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...common}>
          <path d="M12 15c5-3 7-8 7-12-4 0-9 2-12 7l-2 6 6-2Z" />
          <path d="M5 15c-1.5.5-2.5 2-3 5 3-.5 4.5-1.5 5-3" />
          <circle cx="14.5" cy="9.5" r="1.8" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
          <path d="M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.4c1.5.7 2.4 2.2 2.7 4.6" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.6" />
          <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
        </svg>
      );
    case "flag":
      return (
        <svg {...common}>
          <path d="M5 21V4" />
          <path d="M5 4h13l-2.5 4L18 12H5" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...common}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
          <path d="M7 5H4a3 3 0 0 0 3.2 5M17 5h3a3 3 0 0 1-3.2 5M12 14v3M8.5 20h7M12 17c-1.2 0-2 1.2-2 3h4c0-1.8-.8-3-2-3Z" />
        </svg>
      );
    case "smile":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" />
          <path d="M9 9.5h.01M15 9.5h.01" strokeWidth={2.6} />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 5 5.5v6c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5v-6L12 3Z" />
          <path d="m9 11.5 2 2 4-4" />
        </svg>
      );
    default:
      return null;
  }
}

export default function About() {
  const github = socials.find((s) => s.label === "GitHub");
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <section className="section about-ref" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-ref-grid">
          <Reveal variant="left">
            <div className="about-ref-copy">
              <p className="about-ref-label">
                <span aria-hidden="true" />
                About Me
              </p>
              <h2 id="about-heading" className="about-ref-heading">
                Web Developer.
                <br />
                <span className="about-ref-blue">Honest</span> Work.
              </h2>
              <span className="about-ref-rule" aria-hidden="true" />
              <p className="about-ref-intro">
                I&rsquo;m <strong>{profile.name}</strong>, founder of{" "}
                <strong>Emanflow Digital</strong> and known online as{" "}
                <strong>CodeWithSyed786</strong>.
              </p>
              <p className="about-ref-sub">
                I&rsquo;m a 3rd-year CIT student and web developer in
                Pakistan. I build websites, WhatsApp AI agents and practical
                digital solutions for small businesses.
              </p>

              <ul className="about-principles">
                {principles.map((item) => (
                  <li key={item.title}>
                    <span className="about-principle-icon" aria-hidden="true">
                      <AboutIcon name={item.icon} size={24} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="about-ref-actions">
                <a className="btn about-btn-primary" href="#resume">
                  <AboutIcon name="user" size={19} />
                  Know More About Me
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a className="btn about-btn-secondary" href="#journey">
                  <AboutIcon name="flag" size={18} />
                  My Journey
                </a>
                <a
                  className="btn about-btn-secondary"
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon label="GitHub" size={19} />
                  GitHub
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </div>

              <p className="about-connect">
                <span>Let&rsquo;s connect:</span>
                <a href={linkedin.href} target="_blank" rel="noopener noreferrer">
                  <SocialIcon label="LinkedIn" size={17} />
                  LinkedIn
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <a href={`mailto:${profile.email}`}>
                  <UiIcon name="mail" size={18} />
                  Email
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <div className="about-ref-media">
              <figure className="about-ref-portrait">
                <img
                  src={aboutPhoto}
                  alt="Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786), website developer in Jhelum, Pakistan"
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <div className="about-founder-panel">
                <ul className="about-facts">
                  {facts.map((fact) => (
                    <li key={fact.label}>
                      <span className="about-fact-top">
                        <AboutIcon name={fact.icon} size={24} />
                        <strong>{fact.value}</strong>
                      </span>
                      <small>{fact.label}</small>
                    </li>
                  ))}
                </ul>
                <div className="about-founder-row">
                  <div>
                    <p className="about-founder-name">
                      <AboutIcon name="user" size={19} />
                      {profile.name}
                    </p>
                    <p className="about-founder-role">Founder &amp; Web Developer</p>
                    <p className="about-founder-place">
                      <UiIcon name="pin" size={16} />
                      Jhelum, Pakistan
                    </p>
                  </div>
                  <span className="about-signature" aria-hidden="true">
                    Syed Eman
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="up">
          <div className="about-tech-strip">
            <p className="about-tech-title">Tech I Work With</p>
            <ul>
              {tech.map((name) => (
                <li key={name}>
                  {name === "GitHub" ? (
                    <SocialIcon label="GitHub" size={26} />
                  ) : (
                    <TechIcon name={name} size={27} />
                  )}
                  <span>{name === "Tailwind CSS" ? "Tailwind" : name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal variant="up">
          <figure className="about-philosophy">
            <span className="about-quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              I believe in building useful digital solutions with honesty,
              consistency and a focus on real results.
            </blockquote>
            <figcaption>Building&nbsp;&nbsp;|&nbsp;&nbsp;Debugging&nbsp;&nbsp;|&nbsp;&nbsp;Improving</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
