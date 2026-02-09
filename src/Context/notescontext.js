import { createContext, useState, useEffect } from "react";

export const Notescontext = createContext();

function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");

    // ✅ If localStorage has notes, use them. Otherwise, add a default note
    return savedNotes
      ? JSON.parse(savedNotes)
      : [
          {
            id: Date.now(),
            title: "Welcome to Notes App!",
            description:
              "This is your first note. You can create, pin, archive, or delete notes from here.",
            tags: ["Getting Started"],
            pinned: false,
            archived: false,
            trashed: false,
          },
        ];
  });

  // ➕ ADD NOTE
  const addNotes = (title, description, tags = []) => {
    setNotes((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        description,
        tags,
        pinned: false,
        archived: false,
        trashed: false,
      },
    ]);
  };

  // 📌 PIN / UNPIN
  const togglepin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  // 📁 ARCHIVE / UNARCHIVE
  const toggleArchive = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    );
  };

  // 🗑 MOVE TO TRASH
  const moveToTrash = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, trashed: true } : note
      )
    );
  };

  const restoreFromTrash = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, trashed: false, archived: false } : note
      )
    );
  };

  const deleteNotes = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  // ✏ UPDATE NOTE
  const updateNotes = (id, title, description, tags) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, title, description, tags } : note
      )
    );
  };

  // 💾 Sync notes with localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <Notescontext.Provider
      value={{
        notes,
        addNotes,
        updateNotes,
        togglepin,
        toggleArchive,
        moveToTrash,
        restoreFromTrash,
        deleteNotes,
      }}
    >
      {children}
    </Notescontext.Provider>
  );
}

export default NotesProvider;
