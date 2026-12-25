import { useState, useEffect } from "react";
import { NOTE_CATEGORIES } from "../context/NotesContext";

export default function NoteForm({
  initialValues = { title: "", content: "", category: "Study", pinned: false },
  submitLabel = "Save Note",
  onSubmit,
  onCancel,
}) {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);
  const [category, setCategory] = useState(initialValues.category);
  const [pinned, setPinned] = useState(Boolean(initialValues.pinned));
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initialValues.title);
    setContent(initialValues.content);
    setCategory(initialValues.category);
    setPinned(Boolean(initialValues.pinned));
  }, [initialValues.title, initialValues.content, initialValues.category, initialValues.pinned]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a note title.");
      return;
    }
    if (!content.trim()) {
      setError("Please write some content for your note.");
      return;
    }

    setError("");
    onSubmit({ title, content, category, pinned });
  }

  return (
    <form className="note-form card" onSubmit={handleSubmit} noValidate>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-group">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          placeholder="e.g., React Router Lecture Notes"
          maxLength={100}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="note-category">Category</label>
          <select
            id="note-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {NOTE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <label className="pin-checkbox-label" htmlFor="note-pinned">
          <input
            id="note-pinned"
            type="checkbox"
            checked={pinned}
            onChange={(e) => setPinned(e.target.checked)}
          />
          <span>Pin this note to top</span>
        </label>
      </div>

      <div className="form-group">
        <label htmlFor="note-content">Content</label>
        <textarea
          id="note-content"
          rows={9}
          placeholder="Write your note details here..."
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError("");
          }}
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
