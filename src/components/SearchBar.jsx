import { NOTE_CATEGORIES } from "../context/NotesContext";

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) {
  const categories = ["All", ...NOTE_CATEGORIES];

  return (
    <section className="search-panel" aria-label="Search and filter notes">
      <div className="search-input-wrap">
        <label htmlFor="notes-search" className="sr-only">
          Search notes
        </label>
        <input
          id="notes-search"
          type="search"
          className="search-input"
          placeholder="Search notes by title, content, or category..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      <div className="category-tabs" role="tablist" aria-label="Filter notes by category">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-pill${isActive ? " is-active" : ""}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
}
