function Sidebar({
  notes,
  selectedView,
  setSelectedView,
  setSearchQuery,
}) {
  /* 📊 COUNTS */
  const allNotesCount = notes.filter(
    (n) => !n.archived && !n.trashed
  ).length;

  const pinnedCount = notes.filter(
    (n) => n.pinned && !n.archived && !n.trashed
  ).length;

  const archiveCount = notes.filter(
    (n) => n.archived && !n.trashed
  ).length;

  const trashCount = notes.filter(
    (n) => n.trashed
  ).length;

  /* 🏷 COLLECT TAGS */
  const allTags = [
    ...new Set(
      notes.flatMap((note) => note.tags || [])
    ),
  ];

  const baseBtn =
    "w-full px-2.5 py-2 text-left rounded-xl cursor-pointer mb-1.5 transition-colors";
  const inactiveBtn =
    "hover:bg-indigo-50 text-gray-800";
  const activeBtn =
    "bg-gradient-to-r from-[#6a7bd8] to-[#8a5bd8] text-white";

  return (
    <aside className="w-[240px] bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
      {/* 📂 VIEWS */}
      <div className="mb-6">
        <p className="text-xs font-bold text-gray-400 mb-2.5">
          VIEWS
        </p>

        {/* 📝 ALL NOTES */}
        <button
          className={`${baseBtn} ${
            selectedView === "NOTES"
              ? activeBtn
              : inactiveBtn
          }`}
          onClick={() => setSelectedView("NOTES")}
        >
          📝 All Notes
          <span className="float-right bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
            {allNotesCount}
          </span>
        </button>

        {/* 📌 PINNED (✅ FIXED) */}
        <button
          className={`${baseBtn} ${
            selectedView === "PINNED"
              ? activeBtn
              : inactiveBtn
          }`}
          onClick={() => setSelectedView("PINNED")}
        >
          📌 Pinned
          <span className="float-right bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
            {pinnedCount}
          </span>
        </button>

        {/* 📦 ARCHIVED */}
        <button
          className={`${baseBtn} ${
            selectedView === "ARCHIVE"
              ? activeBtn
              : inactiveBtn
          }`}
          onClick={() => setSelectedView("ARCHIVE")}
        >
          📦 Archived
          <span className="float-right bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
            {archiveCount}
          </span>
        </button>

        {/* 🗑 TRASH */}
        <button
          className={`${baseBtn} ${
            selectedView === "TRASH"
              ? activeBtn
              : inactiveBtn
          }`}
          onClick={() => setSelectedView("TRASH")}
        >
          🗑 Trash
          <span className="float-right bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
            {trashCount}
          </span>
        </button>
      </div>

      {/* 🏷 TAGS */}
      <div>
        <p className="text-xs font-bold text-gray-400 mb-2.5">
          TAGS
        </p>

        {allTags.length === 0 ? (
          <p className="text-xs text-gray-400">
            No tags yet
          </p>
        ) : (
          <div className="flex flex-wrap">
            {allTags.map((tag, i) => (
              <span
                key={i}
                onClick={() => {
                  setSelectedView("NOTES");
                  setSearchQuery(tag);
                }}
                className="inline-block px-2.5 py-1 m-1
                           text-xs bg-gray-100 rounded-full
                           cursor-pointer transition-colors
                           hover:bg-indigo-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
