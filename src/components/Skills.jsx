import { skillGroups } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TechIcon } from "./icons";

/**
 * Skills as a premium logo showcase: authentic technology logos on
 * dark tiles, grouped by purpose, each with an honest level label.
 * Deliberately no percentage bars — they imply a precision nobody
 * can verify. Only technologies he actually uses are listed.
 */
export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHead
          eyebrow="My Skills"
          title={
            <>
              Technologies I <span className="accent">Work With</span>
            </>
          }
          lede="A mix of modern tools and technologies to build fast, responsive and user-friendly applications — with levels stated plainly instead of dressed up as percentages."
          headingId="skills-heading"
        />

        <div className="skills-groups">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} variant={index % 2 === 0 ? "left" : "right"} delay={index * 50}>
              <div className="skill-group">
                <div className="skill-group-head">
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                </div>
                <ul className="skill-tiles" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li className="skill-tile" key={skill.name}>
                      <TechIcon name={skill.name} size={36} />
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}</span>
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
