import { conceptProjects, featuredProjects } from "../data/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

function FeaturedRow({ project, index }) {
  return (
    <Reveal variant="left">
      <article className="project-row">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="project-main">
          <div className="project-title-line">
            <h3>{project.name}</h3>
            <span className="status-pill">{project.status}</span>
          </div>
          <p className="project-description">{project.description}</p>
          {project.highlights.length > 0 ? (
            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="project-side">
          {project.tech.length > 0 ? (
            <ul className="tag-list" aria-label={`${project.name} technologies`}>
              {project.tech.map((tech) => (
                <li className="tag" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}
          {project.link ? (
            <a
              className="project-link"
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.link.label}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <p className="project-description" style={{ fontSize: "0.9rem" }}>
              Public link not available yet.
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/**
 * Featured work as editorial case-study rows, then a clearly separated
 * "in development & concepts" group so nothing is oversold.
 */
export default function Projects() {
  return (
    <section
      className="section section-alt"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="Projects"
          title="Selected work, at its real stage."
          lede="Projects I've built and worked on, each labelled with its actual status. Links appear only where they have been verified."
          headingId="projects-heading"
        />

        <div className="project-rows">
          {featuredProjects.map((project, index) => (
            <FeaturedRow key={project.name} project={project} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="concepts-head">
            <h3>In development &amp; concepts</h3>
            <p>
              Named directions I'm exploring. These are not finished products,
              so they carry no invented features, technologies or links — just
              an honest status.
            </p>
          </div>
        </Reveal>

        <div className="concept-grid">
          {conceptProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 80}>
              <article className="concept-card">
                <div className="service-top">
                  <h4>{project.name}</h4>
                  <span className="status-pill">{project.status}</span>
                </div>
                <p>{project.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
