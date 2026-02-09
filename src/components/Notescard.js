import "./Notescard.css";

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
    <div className="note-card">
      {/* TOP ARCHIVE */}
      {!note.trashed && (
        <div className="note-archive">
          <button
            className="archive-pill"
            onClick={(e) => {
              e.stopPropagation();
              onArchive();
            }}
          >
            📥 {note.archived ? "Unarchive" : "Archive"}
          </button>
        </div>
      )}

      {/* CONTENT */}
      <h3 className="note-title">{note.title}</h3>

      {note.description && (
        <p className="note-desc">{note.description}</p>
      )}

      {/* TAGS (✅ CORRECT POSITION) */}
      {note.tags && note.tags.length > 0 && (
        <div className="note-tags">
          {note.tags.map((tag, index) => (
            <span key={index} className="note-tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* BOTTOM ACTIONS */}
      <div className="note-actions">
        {!note.trashed ? (
          <>
            <span
              className={`action-icon ${note.pinned ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                onPin();
              }}
              title="Pin"
            >
              📌
            </span>

            <span
              className="action-icon"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              title="Edit"
            >
              ✏️
            </span>

            <span
              className="action-icon danger"
              onClick={(e) => {
                e.stopPropagation();
                onTrash();
              }}
              title="Trash"
            >
              🗑
            </span>
          </>
        ) : (
          <>
            <span
              className="action-icon"
              onClick={(e) => {
                e.stopPropagation();
                onRestore();
              }}
              title="Restore"
            >
              ♻
            </span>

            <span
              className="action-icon danger"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteForever();
              }}
              title="Delete Forever"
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
