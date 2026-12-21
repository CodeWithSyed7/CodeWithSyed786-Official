import { journey } from "../data/content";
import Reveal from "./Reveal";
import { UiIcon } from "./icons";
import "./journey.css";

/**
 * My Journey, recreated from the owner's reference design: five
 * genuine milestone cards stepping upward along a connecting line
 * on desktop, a clean vertical timeline on mobile. Phase labels
 * instead of invented dates, no invented achievements. Light,
 * readable background per the PRD text (no heavy dark photo).
 */
const learnBuildImprove = [
  { icon: "code", label: "Learn" },
  { icon: "layers", label: "Build" },
  { icon: "chart", label: "Improve" },
];

export default function Journey() {
  return (
    <section className="section jrn" id="journey" aria-labelledby="journey-heading">
      <img
        className="section-bg-img"
        src="/images/my-journey-green-mountains-emanflow-digital-1280.webp"
        srcSet="/images/my-journey-green-mountains-emanflow-digital-768.webp 768w, /images/my-journey-green-mountains-emanflow-digital-1280.webp 1280w, /images/my-journey-green-mountains-emanflow-digital-1600.webp 1600w"
        sizes="100vw"
        width="1600"
        height="1066"
        alt="Green mountains and valley under soft clouds, background of Syed Eman My Journey at Emanflow Digital"
        loading="lazy"
        decoding="async"
      />
      <div className="container">
        <Reveal variant="left">
          <div className="jrn-head">
            <div className="jrn-head-main">
              <p className="eyebrow">
                <span className="eyebrow-dash" aria-hidden="true" />
                My Journey
              </p>
              <h2 id="journey-heading">
                Learning &amp; Building,{" "}
                <span className="jrn-always">Always</span>
              </h2>
              <p className="jrn-lede">
                From writing my first lines of code to building real
                projects, this journey is about learning, experimenting
                and improving every day — genuine milestones, without
                invented dates.
              </p>
              <ul className="jrn-lbi" aria-label="Learn, build, improve">
                {learnBuildImprove.map((item) => (
                  <li key={item.label}>
                    <span className="jrn-lbi-icon">
                      <UiIcon name={item.icon} size={20} />
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <p className="jrn-note" aria-hidden="true">
              A constant journey
              <br />
              of learning, building
              <br />
              and getting better.
            </p>
          </div>
        </Reveal>

        <div className="jrn-track">
          <svg
            className="jrn-line"
            viewBox="0 0 1200 96"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="jrn-line-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7db4ff" />
                <stop offset="1" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <path
              d="M24 84 C 220 84, 300 62, 470 56 S 760 44, 900 30 S 1120 12, 1176 8"
              fill="none"
              stroke="url(#jrn-line-grad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="120" cy="82" r="7" />
            <circle cx="360" cy="64" r="7" />
            <circle cx="600" cy="50" r="7" />
            <circle cx="840" cy="34" r="7" />
            <circle cx="1080" cy="14" r="7" />
          </svg>

          <ol className="jrn-cards">
            {journey.map((stage, index) => (
              <li
                key={stage.title}
                className="jrn-step"
                style={{ "--step": 4 - index }}
              >
                <Reveal variant="up" delay={index * 70}>
                  <article
                    className={
                      index === journey.length - 1
                        ? "jrn-card jrn-card-now"
                        : "jrn-card"
                    }
                  >
                    <span className="jrn-card-icon" aria-hidden="true">
                      <UiIcon name={stage.icon} size={24} />
                    </span>
                    <p className="jrn-phase">{stage.phase}</p>
                    <h3>{stage.title}</h3>
                    <p className="jrn-desc">{stage.description}</p>
                    <span className="jrn-tag">{stage.tag}</span>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal variant="up">
          <div className="jrn-next">
            <span className="jrn-next-icon" aria-hidden="true">
              <UiIcon name="target" size={26} />
            </span>
            <h3>What&rsquo;s Next?</h3>
            <p>
              Build more real projects, improve my skills and turn ideas
              into useful products for businesses.
            </p>
            <a className="jrn-next-btn" href="#projects">
              <UiIcon name="rocket" size={18} />
              See My Projects
              <UiIcon name="arrow-right" size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
