import { BookmarkIcon } from './Icons.jsx';

export default function SaveProjectButton({ project, saved, onToggle }) {
  return (
    <button
      aria-label={saved ? `Bỏ lưu dự án ${project.title}` : `Lưu dự án ${project.title}`}
      aria-pressed={saved}
      className="save-toggle"
      onClick={() => onToggle(project.slug)}
      type="button"
    >
      <BookmarkIcon size={15} filled={saved} />
      {saved ? 'Đã lưu' : 'Lưu'}
    </button>
  );
}
