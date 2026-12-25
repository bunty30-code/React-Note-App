import { useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import NoteForm from "../components/NoteForm";

export default function CreateNotePage() {
  const { createNote } = useNotes();
  const navigate = useNavigate();

  function handleCreate(formData) {
    const created = createNote(formData);
    navigate(`/notes/${created.id}`);
  }

  return (
    <div className="page-narrow">
      <div className="form-page-header">
        <h1>Create New Note</h1>
        <p className="page-subtitle">
          Add a title, choose a category, and write your note content.
        </p>
      </div>

      <NoteForm
        submitLabel="Create Note"
        onSubmit={handleCreate}
        onCancel={() => navigate("/")}
      />
    </div>
  );
}
