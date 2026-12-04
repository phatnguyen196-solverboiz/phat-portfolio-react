import ProjectCard from './ProjectCard.jsx';

export default function ProjectList({ projects, onOpen }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} onOpen={onOpen} />
      ))}
    </div>
  );
}
