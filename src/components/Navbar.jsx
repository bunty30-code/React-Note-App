import { NavLink, Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

export default function Navbar() {
  const { notes } = useNotes();

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main Navigation">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">NV</span>
          <span className="brand-text">NoteVault</span>
          <span className="note-count-badge" title="Total saved notes">
            {notes.length}
          </span>
        </Link>

        <div className="nav-actions">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
          >
            All Notes
          </NavLink>
          <NavLink
            to="/new"
            className={({ isActive }) => `btn btn-primary nav-create-btn${isActive ? " is-active" : ""}`}
          >
            + New Note
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
