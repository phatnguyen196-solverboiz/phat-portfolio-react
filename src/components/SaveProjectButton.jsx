export default function SaveProjectButton({ project, saved, onToggle }) {
  return (
    <button
      aria-label={`Lưu dự án ${project.title}`}
      aria-pressed={saved}
      className="save-toggle"
      onClick={() => onToggle(project.slug)}
      type="button"
    >
      <span aria-hidden="true">{saved ? '★' : '☆'}</span>
      Lưu
    </button>
  );
}
