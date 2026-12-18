import { useCallback, useEffect, useRef, useState } from "react";
import { conceptProjects, featuredProjects, moreProjects } from "../data/content";
import { deleteCover, loadCovers, processCoverFile, saveCover } from "../lib/coverStore";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { UiIcon } from "./icons";

/**
 * Projects as real product cards: a prominent cover image on top,
 * name, category, honest status, description, tech chips and a link
 * only where one is verified.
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
        <p className="project-description">{project.description}</p>

        {project.highlights?.length > 0 ? (
          <ul className="project-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}

        <div className="project-footer">
          {project.tech?.length > 0 ? (
            <ul className="tag-list" aria-label={`${project.name} technologies`}>
              {project.tech.map((tech) => (
                <li className="tag" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <span />
          )}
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
            <span className="project-nolink">Public link not available yet</span>
          )}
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
          lede="Here are a few projects I've built using modern technologies — each labelled with its actual status, and linked only where a link has been verified."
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
            <p>Client work and a concept in development — shown at their real stage.</p>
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
            <p>
              Named directions I&rsquo;m exploring. These are not finished
              products, so they carry no invented features, technologies or
              links — just an honest status.
            </p>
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
    </section>
  );
}
