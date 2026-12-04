import ProjectCard from './ProjectCard.jsx';

export default function ProjectList({ projects, savedSlugs, onOpen, onToggleSaved }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
          saved={savedSlugs.has(project.slug)}
          onOpen={onOpen}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </div>
  );
}
