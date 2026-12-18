import { services } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Services with honest status labels: website development is the core
 * offering; mobile and WhatsApp AI work are developing offerings.
 */
export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <SectionHead
          index="03"
          eyebrow="Services"
          title="What I can help you build."
          lede="Clear scope, realistic promises. If a project is beyond my current level, I'll say so before we start — not after."
          headingId="services-heading"
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 80}>
              <article className="service-card">
                <div className="service-top">
                  <span className="service-index" aria-hidden="true">
                    /{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="status-pill">{service.status}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-includes">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
