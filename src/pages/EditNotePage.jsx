import { Link, useNavigate, useParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import NoteForm from "../components/NoteForm";

export default function EditNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getNoteById, updateNote } = useNotes();

  const note = getNoteById(id);

  if (!note) {
    return (
      <div className="empty-state">
        <h2>Note Not Found</h2>
        <p>Cannot edit this note because it does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to All Notes
        </Link>
      </div>
    );
  }

  function handleUpdate(formData) {
    updateNote(note.id, formData);
    navigate(`/notes/${note.id}`);
  }

  return (
    <div className="page-narrow">
      <div className="form-page-header">
        <h1>Edit Note</h1>
        <p className="page-subtitle">Update your note title, category, or content.</p>
      </div>

      <NoteForm
        initialValues={{
          title: note.title,
          content: note.content,
          category: note.category,
          pinned: note.pinned,
        }}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/notes/${note.id}`)}
      />
    </div>
  );
}
