import { journey } from "../data/content";
import { journeyPhoto } from "../data/photos";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Development journey: a vertical timeline with a blue line and
 * markers beside a real workspace photograph. Broad, truthful
 * stages — phase labels instead of specific dates that cannot be
 * verified, and no invented milestones.
 */
export default function Journey() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-heading">
      <div className="container">
        <SectionHead
          eyebrow="My Journey"
          title={
            <>
              Learning &amp; Building, <span className="accent">Always</span>
            </>
          }
          lede="From writing my first lines of code to building real projects, the journey has been about learning, experimenting and improving every day — genuine milestones, without invented dates."
          headingId="journey-heading"
        />

        <div className="journey-grid">
          <ol className="journey-timeline">
            {journey.map((stage, index) => (
              <li key={stage.title}>
                <Reveal variant="left" delay={index * 60}>
                  <div className="journey-stage">
                    <span className="journey-marker" aria-hidden="true" />
                    <p className="journey-phase">{stage.phase}</p>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal variant="right" delay={100}>
            <figure className="journey-photo">
              <img
                src={journeyPhoto}
                alt="Syed Eman at a formal event, wearing a white shirt and tie"
                width={841}
                height={1100}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Build → debug → improve.</strong>
                <span>The working style behind every stage on the left.</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
