import { useEffect, useRef, useState } from 'react';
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
        Sao chép liên kết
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

  return (
    <dialog
      className="project-dialog"
      ref={dialog}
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
              <span className="project-category">{project.category}</span>
              <h2 id="dialog-title">{project.title}</h2>
            </div>
            <button className="button button-secondary" type="button" onClick={onDismiss}>Đóng</button>
          </div>
          <p>{project.description}</p>
          <ProjectTags tags={project.tags} />
          {project.sections.map(({ title, body }) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </section>
          ))}
          {project.link && (
            <a className="project-action" href={project.link.url}>{project.link.label}</a>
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
