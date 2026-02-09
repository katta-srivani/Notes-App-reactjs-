import { useContext, useState } from "react";
import { Notescontext } from "./Context/notescontext";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Notescard from "./components/Notescard";
import Notesform from "./components/Notesform";
import Notesmodal from "./components/Notesmodal";

function App() {
  const {
    notes,
    updateNotes,
    togglepin,
    toggleArchive,
    moveToTrash,
    restoreFromTrash,
    deleteNotes,
  } = useContext(Notescontext);

  /* UI STATE */
  const [showForm, setShowForm] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedView, setSelectedView] = useState("NOTES");
  const [searchQuery, setSearchQuery] = useState("");

  /* 🔍 FILTER NOTES */
  const visibleNotes = notes.filter((note) => {
    const query = searchQuery.toLowerCase();

    const title = note.title || "";
    const description = note.description || "";
    const tags = note.tags || [];

    const matchesText =
      title.toLowerCase().includes(query) ||
      description.toLowerCase().includes(query);

    const matchesTags = tags.some((tag) =>
      tag.toLowerCase().includes(query)
    );

    const matchesSearch =
      query === "" || matchesText || matchesTags;

    if (selectedView === "NOTES") {
      return !note.archived && !note.trashed && matchesSearch;
    }

    if (selectedView === "PINNED") {
      return (
        note.pinned &&
        !note.archived &&
        !note.trashed &&
        matchesSearch
      );
    }

    if (selectedView === "ARCHIVE") {
      return note.archived && !note.trashed && matchesSearch;
    }

    if (selectedView === "TRASH") {
      return note.trashed && matchesSearch;
    }

    return false;
  });

  /* 📌 SORT PINNED FIRST (ALL NOTES ONLY) */
  const sortedNotes =
    selectedView === "NOTES"
      ? [...visibleNotes].sort((a, b) => b.pinned - a.pinned)
      : visibleNotes;

  /* 📊 COUNTS */
  const viewCount = {
    NOTES: notes.filter(
      (n) => !n.archived && !n.trashed
    ).length,
    PINNED: notes.filter(
      (n) => n.pinned && !n.archived && !n.trashed
    ).length,
    ARCHIVE: notes.filter(
      (n) => n.archived && !n.trashed
    ).length,
    TRASH: notes.filter((n) => n.trashed).length,
  };

  /* 🏷 VIEW TITLES */
  const viewTitle = {
    NOTES: "All Notes",
    PINNED: "Pinned Notes",
    ARCHIVE: "Archived Notes",
    TRASH: "Trash",
  };

  return (
    
    <div className="min-h-screen bg-[#f6f7fb] font-sans">
      {/*  HEADER */}
      <Header onAdd={() => setShowForm(true)} />

      {/* 🧱 MAIN LAYOUT */}
      <div className="flex gap-6 p-6">
        {/* 📂 SIDEBAR */}
        <Sidebar
          notes={notes}
          selectedView={selectedView}
          setSelectedView={setSelectedView}
          setSearchQuery={setSearchQuery}
        />

        {/* 📄 CONTENT */}
        <div className="flex-1 flex flex-col">
          {/* 🔎 SEARCH BAR */}
          <div className="relative w-[480px] mb-6 ml-5">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search notes by title, description, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                w-full
                pl-11 pr-4 py-3
                text-sm
                rounded-full
                bg-[#f1f3f6]
                border-2 border-[#e0e3ff]
                outline-none
                transition
                shadow-inner
                focus:bg-white
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/30
              "
            />
          </div>

          {/* 🏷 HEADING + COUNT */}
          <div className="ml-5 mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-700">
              {viewTitle[selectedView]}
            </h2>

            <span className="text-sm px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 font-medium">
              {viewCount[selectedView]}
            </span>
          </div>

          {/* 📝 NOTES GRID */}
          <div className="ml-5 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
            {sortedNotes.length === 0 ? (
              <p className="text-gray-400">
                {selectedView === "PINNED"
                  ? "No pinned notes yet 📌"
                  : "No notes found"}
              </p>
            ) : (
              sortedNotes.map((note) => (
                <Notescard
                  key={note.id}
                  note={note}
                  onEdit={() => setSelectedNote(note)}
                  onPin={() => togglepin(note.id)}
                  onArchive={() => toggleArchive(note.id)}
                  onTrash={() => moveToTrash(note.id)}
                  onRestore={() => restoreFromTrash(note.id)}
                  onDeleteForever={() => deleteNotes(note.id)}
                  selectedView={selectedView}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* ➕ CREATE NOTE */}
      {showForm && (
        <Notesform onClose={() => setShowForm(false)} />
      )}

      {/* ✏️ EDIT NOTE */}
      {selectedNote && (
        <Notesmodal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onSave={updateNotes}
        />
      )}
    </div>
  );
}

export default App;
