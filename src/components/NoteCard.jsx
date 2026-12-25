import { Link } from "react-router-dom";

function formatUpdatedAt(timestamp) {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function NoteCard({ note, onTogglePin, onRequestDelete }) {
  return (
    <article className={`note-card${note.pinned ? " is-pinned" : ""}`}>
      <div className="note-card-top">
        <span className={`category-badge category-${note.category.toLowerCase()}`}>
          {note.category}
        </span>

        <button
          type="button"
          className={`pin-btn${note.pinned ? " is-active" : ""}`}
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? `Unpin ${note.title}` : `Pin ${note.title}`}
          title={note.pinned ? "Unpin note" : "Pin note"}
        >
          {note.pinned ? "Pinned" : "Pin"}
        </button>
      </div>

      <Link to={`/notes/${note.id}`} className="note-card-body">
        <h2 className="note-card-title">{note.title}</h2>
        <p className="note-card-preview">{note.content}</p>
      </Link>

      <footer className="note-card-footer">
        <time className="note-date" dateTime={new Date(note.updatedAt).toISOString()}>
          Updated {formatUpdatedAt(note.updatedAt)}
        </time>

        <div className="note-card-actions">
          <Link to={`/notes/${note.id}`} className="action-link">
            View
          </Link>
          <Link to={`/edit/${note.id}`} className="action-link">
            Edit
          </Link>
          <button
            type="button"
            className="action-link action-delete"
            onClick={() => onRequestDelete(note)}
          >
            Delete
          </button>
        </div>
      </footer>
    </article>
  );
}
