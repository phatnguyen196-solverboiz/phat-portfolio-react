import { tagLabels } from '../data/content.js';
import SaveProjectButton from './SaveProjectButton.jsx';

export function ProjectTags({ tags }) {
  return (
    <ul className="tag-list" aria-label="Công nghệ">
      {tags.map((tag) => (
        <li className="tag" key={tag}>{tagLabels[tag] ?? tag}</li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project, saved, onOpen, onToggleSaved }) {
  return (
    <article className="project-card">
      <img
        className="project-image"
        src={project.image}
        alt={project.imageAlt}
        width="960"
        height="540"
        loading="lazy"
      />
      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ProjectTags tags={project.tags} />
        <div className="project-actions">
          <button
            className="project-action"
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            aria-label={`Xem chi tiết: ${project.title}`}
            aria-haspopup="dialog"
          >
            Xem chi tiết
          </button>
          <SaveProjectButton project={project} saved={saved} onToggle={onToggleSaved} />
        </div>
      </div>
    </article>
  );
}
