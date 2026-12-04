import { tagLabels } from '../data/content.js';
import { ArrowRightIcon } from './Icons.jsx';
import SaveProjectButton from './SaveProjectButton.jsx';

export function ProjectTags({ tags }) {
  return (
    <ul className="tag-list" aria-label="Technologies">
      {tags.map((tag) => (
        <li className="tag" key={tag}>{tagLabels[tag] ?? tag}</li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project, saved, onOpen, onToggleSaved }) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="project-image-trigger"
        onClick={(event) => onOpen(project, event.currentTarget)}
        aria-label={`Open project details: ${project.title}`}
        aria-haspopup="dialog"
      >
        <div className="project-image-wrap">
          <img
            className="project-image"
            src={project.image}
            alt={project.imageAlt}
            width="960"
            height="540"
            loading="lazy"
          />
          {project.featured && <span className="project-featured-badge">Featured</span>}
        </div>
      </button>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          {project.year && <span className="project-year">{project.year}</span>}
        </div>
        <h3>
          <button
            type="button"
            className="project-title-trigger"
            onClick={(event) => onOpen(project, event.currentTarget)}
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h3>
        <p>{project.description}</p>
        <ProjectTags tags={project.tags} />
        <div className="project-actions">
          <button
            className="project-action"
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            aria-label={`View details: ${project.title}`}
            aria-haspopup="dialog"
          >
            View details
            <ArrowRightIcon size={15} />
          </button>
          <SaveProjectButton project={project} saved={saved} onToggle={onToggleSaved} />
        </div>
      </div>
    </article>
  );
}
