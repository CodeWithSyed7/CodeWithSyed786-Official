import { services } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";

/**
 * Services with honest status labels: website development is the core
 * offering, with WhatsApp AI agents and social media marketing.
 */
const serviceIcons = ["globe", "chat", "megaphone"];

export default function Services() {
  return (
    <section className="section section-alt" id="services" aria-labelledby="services-heading">
      <div className="container">
        <SectionHead
          eyebrow="My Services"
          title={
            <>
              What I Can Help You <span className="accent">Build</span>
            </>
          }
          lede="Clear scope, realistic promises. If a project is beyond my current level, I'll say so before we start — not after."
          headingId="services-heading"
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 80}>
              <article className="service-card">
                <div className="service-top">
                  <span className="service-icon" aria-hidden="true">
                    <UiIcon name={serviceIcons[index] || "code"} size={22} />
                  </span>
                  <span className="status-pill">{service.status}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <span className="check-badge" aria-hidden="true">
                        <UiIcon name="check" size={11} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="service-note">
                  <strong>How it works:</strong> {service.workflow}
                </p>
                <p className="service-note">
                  <strong>Honest limits:</strong> {service.limits}
                </p>
                <a className="service-link" href="#pricing">
                  See prices
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a className="service-link" href="#contact">
                  Discuss a project
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
