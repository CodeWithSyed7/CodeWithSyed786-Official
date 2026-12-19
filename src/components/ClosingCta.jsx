import Reveal from "./Reveal";

/**
 * Closing call to action over a dark coding-workspace photograph —
 * a strong visual full stop before the footer (design reference 1).
 */
export default function ClosingCta() {
  return (
    <section className="closing-cta" aria-labelledby="closing-heading">
      <img
        className="closing-cta-photo"
        src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&crop=entropy&w=1920&q=85"
        alt=""
        width={1920}
        height={1080}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />
      <div className="container closing-cta-inner">
        <Reveal>
          <p className="closing-mark" aria-hidden="true">
            {"</>"}
          </p>
          <h2 id="closing-heading">Thanks for visiting!</h2>
          <p>Let&rsquo;s build something amazing together.</p>
          <a className="btn btn-primary" href="#contact">
            Contact Me
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
