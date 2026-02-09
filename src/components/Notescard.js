function Notescard({
  note,
  onEdit,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onDeleteForever,
}) {
  return (
    <div
      className={`
        rounded-2xl p-4
        flex flex-col justify-between
        transition-all duration-200
        hover:-translate-y-1
        hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]

        ${
          note.pinned
            ? "bg-indigo-50 ring-2 ring-indigo-400 shadow-[0_8px_24px_rgba(99,102,241,0.35)]"
            : "bg-indigo-50 shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
        }
      `}
    >
      {/* TOP ARCHIVE */}
      {!note.trashed && (
        <div className="flex justify-end mb-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onArchive();
            }}
            className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700
                       transition-all duration-200
                       hover:bg-indigo-100 hover:scale-105"
          >
            📥 {note.archived ? "Unarchive" : "Archive"}
          </button>
        </div>
      )}

      {/* CONTENT */}
      <h3 className="text-base font-semibold text-gray-900 mb-1.5">
        {note.title}
      </h3>

      {note.description && (
        <p className="text-sm text-gray-600 leading-relaxed">
          {note.description}
        </p>
      )}

      {/* TAGS */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium whitespace-nowrap"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* BOTTOM ACTIONS */}
      <div className="flex justify-end items-center gap-3 mt-3.5">
        {!note.trashed ? (
          <>
            <span
              onClick={(e) => {
                e.stopPropagation();
                onPin();
              }}
              title="Pin"
              className={`text-[17px] cursor-pointer transition-all duration-200
                ${note.pinned ? "opacity-100 scale-110" : "opacity-60"}
                hover:opacity-100 hover:scale-110`}
            >
              📌
            </span>

            <span
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              title="Edit"
              className="text-[17px] cursor-pointer opacity-60
                         transition-all duration-200
                         hover:opacity-100 hover:scale-110"
            >
              ✏️
            </span>

            <span
              onClick={(e) => {
                e.stopPropagation();
                onTrash();
              }}
              title="Trash"
              className="text-[17px] cursor-pointer opacity-60
                         transition-all duration-200
                         hover:opacity-100 hover:scale-110 hover:text-red-600"
            >
              🗑
            </span>
          </>
        ) : (
          <>
            <span
              onClick={(e) => {
                e.stopPropagation();
                onRestore();
              }}
              title="Restore"
              className="text-[17px] cursor-pointer opacity-60
                         transition-all duration-200
                         hover:opacity-100 hover:scale-110"
            >
              ♻
            </span>

            <span
              onClick={(e) => {
                e.stopPropagation();
                onDeleteForever();
              }}
              title="Delete Forever"
              className="text-[17px] cursor-pointer opacity-60
                         transition-all duration-200
                         hover:opacity-100 hover:scale-110 hover:text-red-600"
            >
              ❌
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export default Notescard;
