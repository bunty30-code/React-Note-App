import { Link } from "react-router-dom";
import NoteCard from "./NoteCard";

export default function NoteList({
  notes,
  hasAnyNotes,
  searchQuery,
  selectedCategory,
  onResetFilters,
  onTogglePin,
  onRequestDelete,
}) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <h2>{hasAnyNotes ? "No matching notes found" : "No notes yet"}</h2>
        <p>
          {hasAnyNotes
            ? `No notes match ${searchQuery ? `"${searchQuery}"` : "this filter"}${
                selectedCategory !== "All" ? ` in ${selectedCategory}` : ""
              }.`
            : "Create your first note to organize ideas, study summaries, or project tasks."}
        </p>

        {hasAnyNotes ? (
          <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
            Reset Search &amp; Filter
          </button>
        ) : (
          <Link to="/new" className="btn btn-primary">
            + Create First Note
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onTogglePin={onTogglePin}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </div>
  );
}
