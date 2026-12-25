import { createContext, useContext, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const STORAGE_KEY = "codomax_react_notes_v1";

export const NOTE_CATEGORIES = ["Work", "Study", "Personal", "Ideas"];

const STARTER_NOTES = [
  {
    id: "welcome-note-1",
    title: "Welcome to NoteVault",
    content:
      "Create, search, edit, pin, and organize your notes easily. Every change is automatically saved in your browser's Local Storage so nothing is lost on refresh.",
    category: "Study",
    pinned: true,
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: "project-checklist-2",
    title: "React + Vite Checklist",
    content:
      "1. Reusable functional components\n2. Custom useLocalStorage & useNotes hooks\n3. Client-side navigation with React Router\n4. Responsive Flexbox & Grid layout",
    category: "Work",
    pinned: false,
    createdAt: Date.now() - 43200000,
    updatedAt: Date.now() - 43200000,
  },
];

const NotesContext = createContext(null);

function generateNoteId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `note-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, STARTER_NOTES);

  const createNote = useCallback(
    ({ title, content, category, pinned }) => {
      const now = Date.now();
      const newNote = {
        id: generateNoteId(),
        title: title.trim(),
        content: content.trim(),
        category,
        pinned: Boolean(pinned),
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev) => [newNote, ...prev]);
      return newNote;
    },
    [setNotes]
  );

  const updateNote = useCallback(
    (id, { title, content, category, pinned }) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                category,
                pinned: Boolean(pinned),
                updatedAt: Date.now(),
              }
            : note
        )
      );
    },
    [setNotes]
  );

  const deleteNote = useCallback(
    (id) => {
      setNotes((prev) => prev.filter((note) => note.id !== id));
    },
    [setNotes]
  );

  const togglePin = useCallback(
    (id) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id ? { ...note, pinned: !note.pinned, updatedAt: Date.now() } : note
        )
      );
    },
    [setNotes]
  );

  const getNoteById = useCallback(
    (id) => notes.find((note) => note.id === id),
    [notes]
  );

  return (
    <NotesContext.Provider
      value={{
        notes,
        createNote,
        updateNote,
        deleteNote,
        togglePin,
        getNoteById,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
}
