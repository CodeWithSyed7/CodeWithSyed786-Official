import { profile, resumeFacts, skillGroups } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Standalone resume section: complete on its own, with a print/save-as-PDF
 * action (window.print + print stylesheet). It also links to the previous
 * /resume.html page; note that file is not part of the Vite build output,
 * so the link only resolves where that file is still served — see
 * docs/REBUILD-NOTES.md.
 */
export default function Resume() {
  const skillSnapshot = skillGroups.flatMap((group) =>
    group.skills.map((skill) => `${skill.name} — ${skill.level.toLowerCase()}`),
  );

  return (
    <section className="section section-alt" id="resume" aria-labelledby="resume-heading">
      <div className="container">
        <SectionHead
          eyebrow="Resume"
          title={<>The Short Version, <span className="accent">On One Page</span></>}
          lede="Education, experience and skills as they actually stand. Print it or save it as a PDF straight from your browser."
          headingId="resume-heading"
        />

        <Reveal>
          <article className="resume-card" aria-label={`Resume of ${profile.name}`}>
            <div className="resume-head">
              <div>
                <h3>{profile.name}</h3>
                <p className="resume-role">
                  {profile.study} · {profile.role}
                </p>
                <p className="resume-contact">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  <a
                    href="https://github.com/CodeWithSyed7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/CodeWithSyed7
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
              <div className="resume-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => window.print()}
                >
                  Print / Save as PDF
                </button>
                <a className="btn btn-secondary" href="/resume.html">
                  Previous resume page
                </a>
              </div>
            </div>

            <div className="resume-grid">
              <div className="resume-block">
                <h4>Profile</h4>
                <p>{resumeFacts.summary}</p>
              </div>

              <div className="resume-block">
                <h4>Education</h4>
                <p className="strong">{resumeFacts.education.qualification}</p>
                <p className="muted">{resumeFacts.education.institution}</p>
                <ul style={{ marginTop: "0.6rem" }}>
                  {resumeFacts.education.subjects.map((subject) => (
                    <li key={subject}>{subject}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <h4>Experience</h4>
                <p className="strong">{resumeFacts.experience.title}</p>
                <p className="muted">{resumeFacts.experience.detail}</p>
                <ul style={{ marginTop: "0.6rem" }}>
                  {resumeFacts.experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <h4>Technical skills</h4>
                <ul>
                  {skillSnapshot.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <h4>Languages</h4>
                <ul>
                  {resumeFacts.languages.map((language) => (
                    <li key={language}>{language}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-block">
                <h4>Interests</h4>
                <ul>
                  {resumeFacts.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <p className="resume-note">
            Skill levels here match the Skills section above — building with,
            learning, or exploring. Nothing is rounded up for effect.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
