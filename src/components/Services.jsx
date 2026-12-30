import { services } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";
import "./services.css";

/**
 * Services, recreated from the owner's reference design: three light,
 * honest service cards (website development is the core offering, plus
 * social media creative services), each with
 * features, how it works, honest limits and real pricing/contact links,
 * followed by a compact trust strip. No guaranteed-growth claims.
 */
const serviceIcons = ["globe", "megaphone"];
const workflowIcons = ["wrench", "code", "sparkles"];

const trustItems = [
  {
    icon: "shield",
    title: "Clear & Honest",
    text: "No fake promises. You'll always know the real scope.",
  },
  {
    icon: "check",
    title: "On Time Delivery",
    text: "Work delivered on the agreed timeline with regular updates.",
  },
  {
    icon: "user",
    title: "Client Focused",
    text: "Your goals matter. I'm here to help your business grow.",
  },
  {
    icon: "code",
    title: "Quality Work",
    text: "Clean code, good design and proper testing every time.",
  },
];

export default function Services() {
  return (
    <section className="section svc2" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="svc2-hero">
          <SectionHead
            eyebrow="My Services"
            title={
              <>
                What I Can Help
                <br />
                You <span className="svc2-accent">Build.</span>
              </>
            }
            lede="Clear scope, realistic promises and honest communication. If a project is beyond my current level, I'll say it — before we start."
            headingId="services-heading"
          />
        </div>

        <div className="svc2-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 80}>
              <article className="svc2-card">
                <div className="svc2-top">
                  <span className="svc2-icon" aria-hidden="true">
                    <UiIcon name={serviceIcons[index] || "code"} size={26} />
                  </span>
                  <span className="svc2-badge">{service.status}</span>
                </div>
                <h3>{service.title}</h3>
                <p className="svc2-desc">{service.description}</p>
                <ul className="svc2-includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <span className="svc2-check" aria-hidden="true">
                        <UiIcon name="check" size={11} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="svc2-notes">
                  <p className="svc2-note">
                    <span className="svc2-note-icon" aria-hidden="true">
                      <UiIcon name={workflowIcons[index] || "wrench"} size={17} />
                    </span>
                    <span>
                      <strong>How it works:</strong> {service.workflow}
                    </span>
                  </p>
                  <p className="svc2-note">
                    <span className="svc2-note-icon" aria-hidden="true">
                      <UiIcon name="shield" size={17} />
                    </span>
                    <span>
                      <strong>Honest limits:</strong> {service.limits}
                    </span>
                  </p>
                </div>
                <div className="svc2-actions">
                  <a className="svc2-prices" href="#pricing">
                    See prices
                    <span className="svc2-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <a className="svc2-discuss ef-btn-star" href="#contact"><svg className="ef-star ef-star-1" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg><svg className="ef-star ef-star-2" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg><svg className="ef-star ef-star-3" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg><svg className="ef-star ef-star-4" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg><svg className="ef-star ef-star-5" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg><svg className="ef-star ef-star-6" viewBox="0 0 24 24" aria-hidden="true"><path className="ef-fil0" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>
                    Discuss a project
                    <span className="svc2-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <ul className="svc2-trust">
            {trustItems.map((item) => (
              <li key={item.title}>
                <span className="svc2-trust-icon" aria-hidden="true">
                  <UiIcon name={item.icon} size={24} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
