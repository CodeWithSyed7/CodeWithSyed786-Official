import { journey } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Developer journey as broad, truthful stages — phase labels instead of
 * specific dates that cannot be verified.
 */
export default function Journey() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-heading">
      <div className="container">
        <SectionHead
          index="05"
          eyebrow="Journey"
          title="How I got here, and where I'm headed."
          lede="Genuine milestones in order, without invented dates or employers."
          headingId="journey-heading"
        />

        <ol className="journey-list">
          {journey.map((stage, index) => (
            <li key={stage.title}>
              <Reveal variant="left" delay={index * 60}>
                <div className="journey-stage">
                  <p className="journey-phase">{stage.phase}</p>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
