import { useCallback, useEffect, useRef, useState } from "react";
import { featuredProjects } from "../data/content";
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

const allProjects = [...featuredProjects];

/* Small line icons for the card heads and the bottom strip. */
const ICON_PATHS = {
  sparkle: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1",
  heart: "M12 20.5s-7.5-4.6-9.3-9C1.4 8 3.4 4.9 6.6 4.9c2 0 3.7 1.1 5.4 3 1.7-1.9 3.4-3 5.4-3 3.2 0 5.2 3.1 3.9 6.6-1.8 4.4-9.3 9-9.3 9z",
  cloud: "M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.8 8.6 4.5 4.5 0 0 0 7 18z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  shield: "M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3zM9 12l2 2 4-4",
  code: "M8 6l-6 6 6 6M16 6l6 6-6 6",
  rocket: "M12 15c5-3.5 7-8.5 7-12-3.5 0-8.5 2-12 7l-3 7 7-3zM5 15c-1.5.5-2.5 2-3 4 2-.5 3.5-1.5 4-3M14.5 9.5h.01",
};

function ProjectIcon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name] || ICON_PATHS.grid} />
    </svg>
  );
}

const PROJECT_ICONS = { "Eman AI": "sparkle", "Dr. Kinza Saleem": "heart", "Weather App": "cloud" };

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
          <span className="project-icon" aria-hidden="true">
            <ProjectIcon name={PROJECT_ICONS[project.name]} />
          </span>
          <div>
            <h3>{project.name}</h3>
            {project.category ? <p className="project-category">{project.category}</p> : null}
          </div>
        </div>
        <p className="project-description">{project.summary || project.description}</p>
        {project.type ? (
          <p className="project-meta">
            <span className="project-meta-item">
              <span className="meta-dot meta-dot-blue" aria-hidden="true" />
              {project.type}
            </span>
            <span className="project-meta-sep" aria-hidden="true" />
            <span className="project-meta-item">
              <span className="meta-dot meta-dot-green" aria-hidden="true" />
              Live
            </span>
          </p>
        ) : null}

        {project.tech?.length > 0 ? (
          <ul className="tag-list project-tags" aria-label={`${project.name} technologies`}>
            {project.tech.map((tech) => (
              <li className="tag" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="project-actions">
          <a className="btn btn-primary btn-small" href={`#project/${projectSlug(project.name)}`}>
            View Details <span aria-hidden="true">→</span>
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
          {project.contribution ? (
            <p className="project-detail-description">
              <strong>My contribution:</strong> {project.contribution}
            </p>
          ) : null}
          <p className="project-meta">
            Cover artwork is a designed cover, not a screenshot. Open the live
            demo to see the real project.
          </p>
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
  /* Cover management is an owner tool, not a public control: it only
     appears with ?manage-covers=1 in the URL and saves to this
     browser only. Visitors never see a fake admin button. */
  const canManage =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("manage-covers") === "1";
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
          eyebrow="Work"
          title={
            <>
              Selected <span className="accent">Work.</span>
            </>
          }
          lede="Real projects with honest status labels. Live demos are linked where they exist."
          headingId="projects-heading"
          action={
            canManage ? (
              <button
                type="button"
                className="btn btn-secondary btn-small"
                aria-pressed={managing}
                onClick={() => setManaging((value) => !value)}
              >
                <UiIcon name="image" size={15} />
                {managing ? "Done managing" : "Manage covers"}
              </button>
            ) : (
              <p className="projects-count" aria-label={`${featuredProjects.length} projects listed`}>
                {String(featuredProjects.length).padStart(2, "0")} Projects
              </p>
            )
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

        <ul className="projects-strip">
          <li>
            <span className="projects-strip-icon"><ProjectIcon name="grid" size={22} /></span>
            <span>
              <strong>{String(featuredProjects.length).padStart(2, "0")}</strong>
              <small>Projects Listed</small>
            </span>
          </li>
          <li>
            <span className="projects-strip-icon"><ProjectIcon name="shield" size={22} /></span>
            <span>
              <strong>Honest Status</strong>
              <small>Live labels, no fake claims</small>
            </span>
          </li>
          <li>
            <span className="projects-strip-icon"><ProjectIcon name="code" size={22} /></span>
            <span>
              <strong>Clean Code</strong>
              <small>Best Practices</small>
            </span>
          </li>
          <li>
            <span className="projects-strip-icon"><ProjectIcon name="rocket" size={22} /></span>
            <span>
              <strong>Always Learning</strong>
              <small>Improving Every Day</small>
            </span>
          </li>
        </ul>

      </div>
      {selected ? (
        <ProjectDetail project={selected} savedCover={covers[selected.name]} onClose={closeDetail} />
      ) : null}
    </section>
  );
}
