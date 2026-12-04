import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CloseIcon, CopyIcon, ExternalLinkIcon } from './Icons.jsx';
import { ProjectTags } from './ProjectCard.jsx';
import SaveProjectButton from './SaveProjectButton.jsx';

function ProjectShare({ slug }) {
  const [sharedLink, setSharedLink] = useState(null);
  const manualInput = useRef(null);

  useEffect(() => {
    if (sharedLink?.manual) {
      manualInput.current?.focus();
      manualInput.current?.select();
    }
  }, [sharedLink]);

  async function copyProjectLink() {
    const url = new URL(window.location.pathname, window.location.origin);
    url.searchParams.set('project', slug);
    url.hash = 'projects';
    const link = url.href;
    try {
      await navigator.clipboard.writeText(link);
      setSharedLink({ manual: false, url: link });
    } catch {
      setSharedLink({ manual: true, url: link });
    }
  }

  return (
    <div className="dialog-share">
      <button className="button button-secondary" type="button" onClick={copyProjectLink}>
        {sharedLink && !sharedLink.manual ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {sharedLink && !sharedLink.manual ? 'Đã sao chép' : 'Sao chép liên kết'}
      </button>
      <p className="dialog-share-status" role="status">
        {sharedLink && (sharedLink.manual
          ? 'Bạn có thể sao chép thủ công từ ô liên kết bên dưới.'
          : 'Đã sao chép liên kết.')}
      </p>
      {sharedLink?.manual && (
        <input
          className="dialog-share-url"
          type="url"
          aria-label="Liên kết dự án"
          value={sharedLink.url}
          readOnly
          ref={manualInput}
        />
      )}
    </div>
  );
}

export default function ProjectDialog({ project, saved, onToggleSaved, onDismiss, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const modal = dialog.current;
    if (project && !modal.open) modal.showModal();
    if (!project && modal.open) modal.close();
  }, [project]);

  function handleBackdropClick(event) {
    if (event.target === dialog.current) {
      onDismiss();
    }
  }

  return (
    <dialog
      className="project-dialog"
      ref={dialog}
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClose={onClose}
      aria-labelledby="dialog-title"
    >
      {project && (
        <div className="dialog-content">
          <div className="dialog-header">
            <div>
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                {project.year && <span className="project-year">{project.year}</span>}
              </div>
              <h2 id="dialog-title">{project.title}</h2>
            </div>
            <button
              className="button button-secondary dialog-close"
              type="button"
              onClick={onDismiss}
              aria-label="Đóng hộp thoại"
            >
              <CloseIcon size={16} />
              Đóng
            </button>
          </div>

          <div className="dialog-hero">
            <img src={project.image} alt={project.imageAlt} width="960" height="540" />
          </div>

          <p className="dialog-lead">{project.description}</p>
          <ProjectTags tags={project.tags} />

          {project.highlights?.length > 0 && (
            <div className="dialog-highlights">
              <h3>Điểm nhấn chính</h3>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.sections.map(({ title, body }, index) => (
            <section className="dialog-section" key={title}>
              <h3>
                <span className="dialog-step">{String(index + 1).padStart(2, '0')}</span>
                {title}
              </h3>
              <p>{body}</p>
            </section>
          ))}

          {project.link && (
            <a
              className="project-action dialog-external"
              href={project.link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.link.label}
              <ExternalLinkIcon size={15} />
            </a>
          )}

          <div className="dialog-actions">
            <SaveProjectButton project={project} saved={saved} onToggle={onToggleSaved} />
            <ProjectShare key={project.slug} slug={project.slug} />
          </div>
        </div>
      )}
    </dialog>
  );
}
