import { skillGroups } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Skills grouped by purpose, each with an honest level label.
 * Deliberately no percentage bars — they imply a precision nobody can verify.
 */
export default function Skills() {
  return (
    <section className="section section-alt" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHead
          index="02"
          eyebrow="Skills"
          title="Growing through practical work."
          lede="A realistic snapshot of what I use today and what I'm actively improving. Levels are stated plainly instead of dressed up as percentages."
          headingId="skills-heading"
        />

        <div className="skills-list">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} variant={index % 2 === 0 ? "left" : "right"} delay={index * 60}>
              <div className="skill-group">
                <div>
                  <h3>{group.title}</h3>
                  <p className="group-summary">{group.summary}</p>
                </div>
                <ul className="skill-items" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li className="skill-chip" key={skill.name}>
                      {skill.name}
                      <span className="level">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="skills-note">
            <strong>Current focus:</strong> stronger React and JavaScript —
            component logic, interactions and responsive interfaces — with
            TypeScript improving structure and maintainability along the way.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
