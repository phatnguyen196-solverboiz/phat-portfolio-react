import { useEffect, useRef } from 'react';
import { ProjectTags } from './ProjectCard.jsx';

export default function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (project && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [project]);

  return (
    <dialog
      className="project-dialog"
      ref={dialog}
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
            <form method="dialog">
              <button className="button button-secondary" type="submit">Đóng</button>
            </form>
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
        </div>
      )}
    </dialog>
  );
}
