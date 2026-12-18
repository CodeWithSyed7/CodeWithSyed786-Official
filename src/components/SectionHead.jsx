import Reveal from "./Reveal";

/** Numbered mono eyebrow + heading + optional lede, used by every section. */
export default function SectionHead({ index, eyebrow, title, lede, headingId }) {
  return (
    <Reveal variant="left">
      <div className="section-head">
        <p className="eyebrow">
          {index} — {eyebrow}
        </p>
        <h2 id={headingId}>{title}</h2>
        {lede ? <p className="section-lede">{lede}</p> : null}
      </div>
    </Reveal>
  );
}
