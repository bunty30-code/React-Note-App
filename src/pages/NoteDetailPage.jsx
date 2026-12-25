import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import ConfirmModal from "../components/ConfirmModal";

function formatFullDate(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getNoteById, togglePin, deleteNote } = useNotes();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const note = getNoteById(id);

  if (!note) {
    return (
      <div className="empty-state">
        <h2>Note Not Found</h2>
        <p>This note may have been deleted or the link is invalid.</p>
        <Link to="/" className="btn btn-primary">
          Back to All Notes
        </Link>
      </div>
    );
  }

  function handleDelete() {
    deleteNote(note.id);
    navigate("/");
  }

  return (
    <div className="page-narrow">
      <div className="detail-topbar">
        <Link to="/" className="back-link">
          &larr; Back to Notes
        </Link>
      </div>

      <article className="note-detail card">
        <div className="detail-meta-row">
          <div className="detail-badges">
            <span className={`category-badge category-${note.category.toLowerCase()}`}>
              {note.category}
            </span>
            {note.pinned && <span className="pinned-status">Pinned</span>}
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => togglePin(note.id)}
            >
              {note.pinned ? "Unpin" : "Pin"}
            </button>
            <Link to={`/edit/${note.id}`} className="btn btn-primary">
              Edit
            </Link>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmOpen(true)}
            >
              Delete
            </button>
          </div>
        </div>

        <h1 className="detail-title">{note.title}</h1>

        <div className="detail-timestamps">
          <span>Created: {formatFullDate(note.createdAt)}</span>
          <span>Last updated: {formatFullDate(note.updatedAt)}</span>
        </div>

        <div className="detail-content">{note.content}</div>
      </article>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Note?"
        message={`Are you sure you want to delete "${note.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
