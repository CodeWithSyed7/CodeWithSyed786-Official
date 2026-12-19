import { useCallback, useEffect, useRef, useState } from "react";
import { conceptProjects, featuredProjects, moreProjects } from "../data/content";
import { deleteCover, loadCovers, processCoverFile, saveCover } from "../lib/coverStore";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";

/**
 * Projects as light product cards: cover, name, honest status, a
 * one-line summary and buttons. Full details live in a shareable
 * hash-routed detail view (#project/<slug>) behind "View Details".
 *
 * Cover images (see src/lib/coverStore.js):
 * - "Manage covers" reveals per-project upload / replace / remove
 *   controls with a preview before saving. Uploads are validated
 *   (JPG/PNG/WebP, max 8 MB), centre-cropped to the card shape,
 *   resized and compressed, then saved in this browser (IndexedDB).
 * - A permanent cover for every visitor is set with the `image`
 *   field in src/data/content.js (file in public/projects/).
 * - With neither, the card shows a clean designed placeholder —
 *   never a fake screenshot.
 */


export const projectSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const allProjects = [...featuredProjects, ...moreProjects, ...conceptProjects];

function CoverPlaceholder({ project }) {
  return (
    <div className="cover-placeholder" aria-hidden="true">
      <div className="cover-browser-bar">
        <span />
        <span />
        <span />
      </div>
      <div className="cover-placeholder-body">
        <span className="cover-mark">{"</>"}</span>
        <span className="cover-name">{project.name}</span>
        {project.category ? <span className="cover-category">{project.category}</span> : null}
      </div>
    </div>
  );
}

function ProjectCard({ project, managing, savedCover, onSaveCover, onRemoveCover }) {
  const [pending, setPending] = useState(null); // preview data URL, not yet saved
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const coverSrc = pending || savedCover || project.image || "";
  const hasSavedCover = Boolean(savedCover);

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow choosing the same file again
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      setPending(await processCoverFile(file));
    } catch (err) {
      setError(err.message || "That image could not be used.");
    } finally {
      setBusy(false);
    }
  };

  const confirmSave = async () => {
    if (!pending) return;
    setBusy(true);
    setError("");
    try {
      await onSaveCover(project.name, pending);
      setPending(null);
    } catch {
      setError("Saving failed — this browser may be blocking storage.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    setError("");
    try {
      await onRemoveCover(project.name);
      setPending(null);
    } catch {
      setError("Removing failed — please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="project-card">
      <div className="project-cover">
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={`Cover image for ${project.name}`}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <CoverPlaceholder project={project} />
        )}
        <span className="status-pill project-status">{project.status}</span>
        {pending ? <span className="cover-preview-tag">Preview — not saved yet</span> : null}
      </div>

      <div className="project-body">
        <div className="project-title-line">
          <h3>{project.name}</h3>
          {project.category ? <p className="project-category">{project.category}</p> : null}
        </div>
        <p className="project-description">{project.summary || project.description}</p>

        {project.tech?.length > 0 ? (
          <ul className="tag-list project-tags" aria-label={`${project.name} technologies`}>
            {project.tech.slice(0, 3).map((tech) => (
              <li className="tag" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="project-actions">
          <a className="btn btn-primary btn-small" href={`#project/${projectSlug(project.name)}`}>
            View Details
          </a>
          {project.link ? (
            <a
              className="btn btn-secondary btn-small"
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>

        {managing ? (
          <div className="cover-manager">
            <p className="cover-manager-title">
              <UiIcon name="image" size={15} /> Cover image
              {hasSavedCover ? <span className="cover-source">saved in this browser</span> : null}
              {!hasSavedCover && project.image ? (
                <span className="cover-source">from content.js</span>
              ) : null}
            </p>
            <div className="cover-manager-actions">
              <button
                type="button"
                className="btn btn-secondary btn-small"
                onClick={() => fileRef.current?.click()}
                disabled={busy}
              >
                <UiIcon name="upload" size={15} />
                {coverSrc && !pending ? "Replace cover" : "Upload cover"}
              </button>
              {hasSavedCover && !pending ? (
                <button type="button" className="btn btn-ghost btn-small" onClick={remove} disabled={busy}>
                  Remove
                </button>
              ) : null}
              {pending ? (
                <>
                  <button type="button" className="btn btn-primary btn-small" onClick={confirmSave} disabled={busy}>
                    {busy ? "Saving…" : "Save cover"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    onClick={() => setPending(null)}
                    disabled={busy}
                  >
                    Cancel
                  </button>
                </>
              ) : null}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              className="visually-hidden"
              aria-label={`Upload a cover image for ${project.name} (JPG, PNG or WebP)`}
              onChange={onFile}
            />
            {error ? (
              <p className="cover-error" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}


function ProjectDetail({ project, savedCover, onClose }) {
  const closeRef = useRef(null);
  const coverSrc = savedCover || project.image || "";
  const github = project.githubLink || project.github;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="project-detail-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <article
        className="project-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="project-detail-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <UiIcon name="close" size={18} />
        </button>
        <div className="project-cover project-detail-cover">
          {coverSrc ? (
            <img src={coverSrc} alt={`Cover image for ${project.name}`} width={1280} height={800} />
          ) : (
            <CoverPlaceholder project={project} />
          )}
          <span className="status-pill project-status">{project.status}</span>
        </div>
        <div className="project-detail-body">
          {project.category ? <p className="project-category">{project.category}</p> : null}
          <h3 id="project-detail-title">{project.name}</h3>
          <p className="project-detail-description">{project.description}</p>
          {project.highlights?.length > 0 ? (
            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
          {project.tech?.length > 0 ? (
            <ul className="tag-list" aria-label={`${project.name} technologies`}>
              {project.tech.map((tech) => (
                <li className="tag" key={tech}>{tech}</li>
              ))}
            </ul>
          ) : null}
          <div className="project-actions project-detail-actions">
            {project.link ? (
              <a className="btn btn-primary btn-small" href={project.link.href} target="_blank" rel="noopener noreferrer">
                Live Demo <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : null}
            {github ? (
              <a className="btn btn-secondary btn-small" href={github.href || github} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : null}
            {!project.link && !github ? (
              <span className="project-nolink">No public link yet — ask me for a demo.</span>
            ) : null}
            <a className="btn btn-ghost btn-small" href="#projects" onClick={onClose}>
              <UiIcon name="arrow-left" size={15} /> Back to projects
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

function ProjectGrid({ projects, managing, covers, onSaveCover, onRemoveCover }) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <Reveal key={project.name} delay={index * 70}>
          <ProjectCard
            project={project}
            managing={managing}
            savedCover={covers[project.name]}
            onSaveCover={onSaveCover}
            onRemoveCover={onRemoveCover}
          />
        </Reveal>
      ))}
    </div>
  );
}

export default function Projects() {
  const [managing, setManaging] = useState(false);
  const [covers, setCovers] = useState({});
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#project\/(.+)$/);
      setSelected(
        match ? allProjects.find((project) => projectSlug(project.name) === match[1]) || null : null
      );
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const closeDetail = useCallback(() => {
    if (window.location.hash.startsWith("#project/")) {
      window.history.pushState(null, "", "#projects");
    }
    setSelected(null);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadCovers().then((loaded) => {
      if (!cancelled) setCovers(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const onSaveCover = useCallback(async (name, dataUrl) => {
    await saveCover(name, dataUrl);
    setCovers((previous) => ({ ...previous, [name]: dataUrl }));
  }, []);

  const onRemoveCover = useCallback(async (name) => {
    await deleteCover(name);
    setCovers((previous) => {
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }, []);

  return (
    <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHead
          eyebrow="My Projects"
          title={
            <>
              Some of My <span className="accent">Work</span>
            </>
          }
          lede="A few projects I've built — tap View Details for the full story."
          headingId="projects-heading"
          action={
            <button
              type="button"
              className="btn btn-secondary btn-small"
              aria-pressed={managing}
              onClick={() => setManaging((value) => !value)}
            >
              <UiIcon name="image" size={15} />
              {managing ? "Done managing" : "Manage covers"}
            </button>
          }
        />

        {managing ? (
          <p className="cover-manager-note" role="note">
            Upload, replace or remove a cover for any project below — you&rsquo;ll
            preview it before saving. Covers saved here live in{" "}
            <strong>this browser only</strong> (there&rsquo;s no server to upload
            to). To publish a cover for every visitor, put the image in{" "}
            <code>public/projects/</code> and set the project&rsquo;s{" "}
            <code>image</code> field in <code>src/data/content.js</code>.
          </p>
        ) : null}

        <ProjectGrid
          projects={featuredProjects}
          managing={managing}
          covers={covers}
          onSaveCover={onSaveCover}
          onRemoveCover={onRemoveCover}
        />

        <Reveal>
          <div className="projects-subhead">
            <h3>More work</h3>
            <p>Client work and a concept, at their real stage.</p>
          </div>
        </Reveal>
        <ProjectGrid
          projects={moreProjects}
          managing={managing}
          covers={covers}
          onSaveCover={onSaveCover}
          onRemoveCover={onRemoveCover}
        />

        <Reveal>
          <div className="projects-subhead">
            <h3>In development &amp; concepts</h3>
            <p>Exploring these next — not finished products yet.</p>
          </div>
        </Reveal>
        <ProjectGrid
          projects={conceptProjects}
          managing={managing}
          covers={covers}
          onSaveCover={onSaveCover}
          onRemoveCover={onRemoveCover}
        />
      </div>
      {selected ? (
        <ProjectDetail project={selected} savedCover={covers[selected.name]} onClose={closeDetail} />
      ) : null}
    </section>
  );
}
