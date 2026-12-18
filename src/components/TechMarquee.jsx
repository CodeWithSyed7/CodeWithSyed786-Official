import { skillGroups } from "../data/content";

/**
 * Scrolling strip of the technologies from the Skills section (same data,
 * so it can never claim a skill the page doesn't list). The second copy is
 * decorative (aria-hidden) and makes the loop seamless. Pauses on hover;
 * becomes a static wrapped list under prefers-reduced-motion (see CSS).
 */
export default function TechMarquee() {
  const techs = [...new Set(skillGroups.flatMap((g) => g.skills.map((s) => s.name)))];

  return (
    <div className="tech-marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {[false, true].map((hidden) => (
          <ul className="marquee-group" key={String(hidden)} aria-hidden={hidden || undefined}>
            {techs.map((tech) => (
              <li className="marquee-item" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
