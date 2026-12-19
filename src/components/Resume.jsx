import { featuredProjects, moreProjects, profile, resumeFacts, skillGroups } from "../data/content";

/**
 * Dedicated resume view (#resume), hidden from the main page behind
 * "My Resume" buttons. Styled as a clean classic CV document;
 * "Download as PDF" prints only this document (white A4 via the
 * print stylesheet). Honest, existing facts only.
 */
export default function Resume() {
  const projects = [...featuredProjects, ...moreProjects.filter((p) => p.link)];

  return (
    <section className="section resume-section" id="resume" aria-labelledby="resume-heading">
      <div className="container">
        <div className="resume-toolbar">
          <a className="btn btn-secondary btn-small" href="#explore">
            ← Back
          </a>
          <button
            type="button"
            className="btn btn-primary btn-small"
            onClick={() => window.print()}
          >
            Download as PDF
          </button>
        </div>

        <article className="cv" aria-label={`Resume of ${profile.name}`}>
          <header className="cv-head">
            <h2 id="resume-heading">{profile.name}</h2>
            <p className="cv-role">
              Website Developer · WhatsApp AI Agents · Social Media Marketing
            </p>
            <p className="cv-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span aria-hidden="true">·</span>
              <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://github.com/CodeWithSyed7" target="_blank" rel="noopener noreferrer">
                github.com/CodeWithSyed7
              </a>
              <span aria-hidden="true">·</span>
              <span>{profile.location}</span>
            </p>
          </header>

          <div className="cv-grid">
            <div className="cv-main">
              <section className="cv-block">
                <h3>Profile</h3>
                <p>{resumeFacts.summary}</p>
              </section>

              <section className="cv-block">
                <h3>Projects</h3>
                <ul className="cv-projects">
                  {projects.map((project) => (
                    <li key={project.name}>
                      <p className="cv-item-title">
                        {project.name}
                        <span className="cv-item-meta"> — {project.status}</span>
                      </p>
                      <p>{project.summary || project.description}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="cv-block">
                <h3>Experience</h3>
                <p className="cv-item-title">{resumeFacts.experience.title}</p>
                <p className="cv-item-meta">{resumeFacts.experience.detail}</p>
                <ul className="cv-list">
                  {resumeFacts.experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>

              <section className="cv-block">
                <h3>Education</h3>
                <p className="cv-item-title">{resumeFacts.education.qualification}</p>
                <p className="cv-item-meta">{resumeFacts.education.institution}</p>
                <p>{resumeFacts.education.subjects.join(" · ")}</p>
              </section>
            </div>

            <aside className="cv-side">
              <section className="cv-block">
                <h3>Skills</h3>
                {skillGroups.map((group) => (
                  <div key={group.title} className="cv-skill-group">
                    <h4>{group.title}</h4>
                    <ul className="cv-list">
                      {group.skills.map((skill) => (
                        <li key={skill.name}>
                          {skill.name}
                          <span className="cv-item-meta"> — {skill.level.toLowerCase()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="cv-block">
                <h3>Languages</h3>
                <ul className="cv-list">
                  {resumeFacts.languages.map((language) => (
                    <li key={language}>{language}</li>
                  ))}
                </ul>
              </section>

              <section className="cv-block">
                <h3>Interests</h3>
                <ul className="cv-list">
                  {resumeFacts.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
