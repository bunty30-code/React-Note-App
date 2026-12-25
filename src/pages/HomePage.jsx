import { useState, useMemo } from "react";
import { useNotes } from "../context/NotesContext";
import SearchBar from "../components/SearchBar";
import NoteList from "../components/NoteList";
import ConfirmModal from "../components/ConfirmModal";

export default function HomePage() {
  const { notes, togglePin, deleteNote } = useNotes();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [noteToDelete, setNoteToDelete] = useState(null);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return notes
      .filter((note) => {
        const matchesCategory =
          selectedCategory === "All" || note.category === selectedCategory;
        const matchesSearch =
          !query ||
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, searchQuery, selectedCategory]);

  const pinnedCount = useMemo(
    () => notes.filter((note) => note.pinned).length,
    [notes]
  );

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
  }

  function handleConfirmDelete() {
    if (noteToDelete) {
      deleteNote(noteToDelete.id);
      setNoteToDelete(null);
    }
  }

  return (
    <div className="page-stack">
      <section className="page-hero">
        <div>
          <span className="page-badge">Week 3 · React + Vite</span>
          <h1>Your Notes Workspace</h1>
          <p className="page-subtitle">
            Create, search, organize, and edit notes with automatic Local Storage persistence.
          </p>
        </div>

        <div className="stats-row" aria-label="Notes summary">
          <div className="stat-box">
            <span className="stat-value">{notes.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{pinnedCount}</span>
            <span className="stat-label">Pinned</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{filteredNotes.length}</span>
            <span className="stat-label">Showing</span>
          </div>
        </div>
      </section>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <NoteList
        notes={filteredNotes}
        hasAnyNotes={notes.length > 0}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onResetFilters={handleResetFilters}
        onTogglePin={togglePin}
        onRequestDelete={setNoteToDelete}
      />

      <ConfirmModal
        isOpen={Boolean(noteToDelete)}
        title="Delete Note?"
        message={
          noteToDelete
            ? `Are you sure you want to permanently delete "${noteToDelete.title}"?`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />
    </div>
  );
}
