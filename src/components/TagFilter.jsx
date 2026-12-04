import { tagLabels } from '../data/content.js';

export default function TagFilter({ tags, activeTag, onChange }) {
  return (
    <div className="filter-bar" aria-label="Filter projects by technology" role="group">
      <button
        className="filter-chip"
        type="button"
        aria-pressed={activeTag === 'all'}
        onClick={() => onChange('all')}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          className="filter-chip"
          key={tag}
          type="button"
          aria-pressed={activeTag === tag}
          onClick={() => onChange(tag)}
        >
          {tagLabels[tag] ?? tag}
        </button>
      ))}
    </div>
  );
}
