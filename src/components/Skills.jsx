import { skillGroups } from "../data/content";
import Reveal from "./Reveal";
import { SocialIcon, TechIcon, UiIcon } from "./icons";

/**
 * Skills as a premium technology showcase, recreated from the owner's
 * reference: category containers on the left, one honest card per
 * technology on the right, dark focus strip at the bottom.
 * No percentage bars and no expert claims — learning stays learning.
 */

const FOCUS_ITEMS = [
  { icon: "code", title: "Focus", text: "Clean code, real world projects." },
  { icon: "rocket", title: "Approach", text: "Build → Test → Learn → Improve" },
  {
    icon: "shield",
    title: "Quality",
    text: "Performance, responsiveness, user experience.",
  },
  { icon: "user", title: "Mindset", text: "Always learning, always building." },
];

function statusClass(level) {
  return `skills2-status is-${level.toLowerCase().replace(/\s+/g, "-")}`;
}

export default function Skills() {
  return (
    <section className="section skills2" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills2-hero">
          <Reveal variant="left">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dash" aria-hidden="true" />
                My Skills
              </p>
              <h2 id="skills-heading" className="skills2-title">
                Technologies
                <br />I <span className="skills2-accent">Work</span> With.
              </h2>
              <span className="skills2-rule" aria-hidden="true" />
              <p className="skills2-lede">
                A mix of modern tools and technologies to build fast,
                responsive and user-friendly applications — with levels stated
                plainly instead of dressed up as percentages.
              </p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="skills2-pick">
              <span className="skills2-pick-icon" aria-hidden="true">
                <UiIcon name="code" size={30} />
              </span>
              <div>
                <h3>I pick the right tool</h3>
                <p>
                  for the job and focus on clean code, performance and great
                  user experience.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="skills2-groups">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} variant="up" delay={index * 40}>
              <div className="skills2-group">
                <div className="skills2-group-head">
                  <span className="skills2-group-icon" aria-hidden="true">
                    <UiIcon name={group.icon} size={24} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.summary}</p>
                    <span className="skills2-group-rule" aria-hidden="true" />
                  </div>
                </div>

                <ul className="skills2-cards" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li className="skills2-card" key={skill.name}>
                      {skill.name === "GitHub" ? (
                        <SocialIcon label="GitHub" size={42} />
                      ) : (
                        <TechIcon name={skill.name} size={42} />
                      )}
                      <span className="skills2-card-name">{skill.name}</span>
                      <span className={statusClass(skill.level)}>
                        {skill.level}
                      </span>
                      {skill.note ? (
                        <span className="skills2-card-note">{skill.note}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up">
          <ul className="skills2-strip" aria-label="How I work">
            {FOCUS_ITEMS.map((item) => (
              <li key={item.title}>
                <span className="skills2-strip-icon" aria-hidden="true">
                  <UiIcon name={item.icon} size={24} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
