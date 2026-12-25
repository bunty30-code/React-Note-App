import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { NotesProvider } from "./context/NotesContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateNotePage from "./pages/CreateNotePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import EditNotePage from "./pages/EditNotePage";

export default function App() {
  return (
    <NotesProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <main className="main-content container">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/new" element={<CreateNotePage />} />
              <Route path="/notes/:id" element={<NoteDetailPage />} />
              <Route path="/edit/:id" element={<EditNotePage />} />
              <Route
                path="*"
                element={
                  <div className="empty-state">
                    <h2>Page Not Found</h2>
                    <p>The route you visited does not exist.</p>
                    <Link to="/" className="btn btn-primary">
                      Go to All Notes
                    </Link>
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </NotesProvider>
  );
}
