import Reveal from "./Reveal";

/** Closing call to action: flat, calm, one clear next step. */
export default function ClosingCta() {
  return (
    <section className="closing-cta" aria-labelledby="closing-heading">
      <div className="container closing-cta-inner">
        <Reveal>
          <h2 id="closing-heading">Have a project in mind?</h2>
          <p>
            Tell me about your business. You will get a clear scope and price
            before any work starts.
          </p>
          <div className="hero-actions closing-actions">
            <a className="btn btn-primary ef-btn-crush" href="#contact">
              Discuss a Project
              <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-secondary" href="#pricing">
              See clear prices
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
