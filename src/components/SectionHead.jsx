import Reveal from "./Reveal";

/**
 * Editorial section heading: small blue label with a dash, a strong
 * heading (pass a node to colour one word with <span className="accent">),
 * an optional lede, and an optional action on the right
 * (e.g. "View All Projects" or the cover-manager toggle).
 */
export default function SectionHead({ eyebrow, title, lede, headingId, action }) {
  return (
    <Reveal variant="left">
      <div className="section-head">
        <div className="section-head-main">
          <p className="eyebrow">
            <span className="eyebrow-dash" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={headingId}>{title}</h2>
          {lede ? <p className="section-lede">{lede}</p> : null}
        </div>
        {action ? <div className="section-head-action">{action}</div> : null}
      </div>
    </Reveal>
  );
}
