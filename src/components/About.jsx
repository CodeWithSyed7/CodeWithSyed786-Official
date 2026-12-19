import { profile, socials } from "../data/content";
import { aboutPhoto } from "../data/photos";
import Reveal from "./Reveal";
import { UiIcon } from "./icons";

/**
 * About: balanced two columns — portrait (with a small workspace
 * photo accent) on the left, heading/bio/checklist on the right, so
 * text and photo never compete for the same space.
 */
const checklist = [
  "3rd-year Computer Information Technology student",
  "Building with HTML, CSS, JavaScript and React",
  "Currently learning TypeScript, one project at a time",
  "Clear scope and price agreed before work starts",
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container about-grid">
        <Reveal variant="left">
          <div className="about-media">
            <figure className="about-portrait">
              <img
                src={aboutPhoto}
                alt={`Syed Eman Ali Shah, founder of Emanflow Digital (CodeWithSyed786), website developer in Pakistan`}
                width={460}
                height={460}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <p className="about-media-caption" aria-hidden="true">
              Build · Debug · Improve
            </p>
          </div>
        </Reveal>

        <Reveal variant="right" delay={100}>
          <div className="about-copy">
            <p className="eyebrow">
              <span className="eyebrow-dash" aria-hidden="true" />
              About Me
            </p>
            <h2 id="about-heading">
              Web developer. <span className="accent">Honest work.</span>
            </h2>
            <p>
              I&rsquo;m <strong>{profile.name}</strong>, founder of{" "}
              <strong>Emanflow Digital</strong> and known online as{" "}
              <strong>CodeWithSyed786</strong>. I&rsquo;m a 3rd year CIT
              student and website developer in Pakistan, building websites,
              WhatsApp AI agents and social media marketing for small
              businesses.
            </p>
            <p>
              Most of my work is <strong>HTML, CSS, JavaScript and React</strong>,
              with Git and GitHub for version control; TypeScript is what
              I&rsquo;m learning now, one project at a time. I&rsquo;d rather
              ship a small thing that actually works than promise a big thing
              that doesn&rsquo;t — and when something here is a concept rather
              than a finished product, it says so.
            </p>

            <ul className="about-checklist">
              {checklist.map((item) => (
                <li key={item}>
                  <span className="check-badge" aria-hidden="true">
                    <UiIcon name="check" size={13} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="about-actions">
              <a className="btn btn-primary" href="#resume">
                Know More About Me
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="btn btn-secondary" href="#journey">
                My Journey
              </a>
              {socials.slice(0, 2).map((social) => (
                <a
                  key={social.label}
                  className="btn btn-ghost"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
