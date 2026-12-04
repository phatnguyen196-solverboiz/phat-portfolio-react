import { BookmarkIcon } from './Icons.jsx';

export default function SaveProjectButton({ project, saved, onToggle }) {
  return (
    <button
      aria-label={saved ? `Remove ${project.title} from saved` : `Save project ${project.title}`}
      aria-pressed={saved}
      className="save-toggle"
      onClick={() => onToggle(project.slug)}
      type="button"
    >
      <BookmarkIcon size={15} filled={saved} />
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}
