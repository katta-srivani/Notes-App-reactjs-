import { useState, useEffect } from "react";

function Notesmodal({ note, onClose, onSave }) {
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editTags, setEditTags] = useState("");

  // 📥 Load selected note data
  useEffect(() => {
    if (note) {
      setEditTitle(note.title);
      setEditDescription(note.description || "");
      setEditTags(note.tags?.join(", ") || "");
    }
  }, [note]);

  if (!note) return null;

  // 💾 Save
  const handleSave = () => {
    const parsedTags = editTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onSave(
      note.id,
      editTitle,
      editDescription,
      parsedTags
    );

    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/45
                 flex items-center justify-center
                 z-[3000]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[420px] max-w-[90%]
                   bg-white p-6 rounded-2xl
                   flex flex-col gap-3.5
                   shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
      >
        <h2 className="text-center text-lg font-semibold text-gray-800">
          Edit Note
        </h2>

        {/* Title */}
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full px-3 py-2
                     border border-gray-300 rounded-lg
                     text-sm outline-none
                     transition-colors
                     focus:border-indigo-600"
        />

        {/* Description */}
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="w-full px-3 py-2 min-h-[100px]
                     resize-none
                     border border-gray-300 rounded-lg
                     text-sm outline-none
                     transition-colors
                     focus:border-indigo-600"
        />

        {/* Tags */}
        <input
          placeholder="Tags comma separated"
          value={editTags}
          onChange={(e) => setEditTags(e.target.value)}
          className="w-full px-3 py-2
                     border border-gray-300 rounded-lg
                     text-sm outline-none
                     transition-colors
                     focus:border-indigo-600"
        />

        {/* Actions */}
        <div className="flex justify-end gap-2.5 mt-2.5">
          <button
            onClick={handleSave}
            className="bg-indigo-600 text-white
                       px-4 py-2 rounded-lg
                       text-sm font-medium
                       hover:bg-indigo-700"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-800
                       px-4 py-2 rounded-lg
                       text-sm font-medium
                       hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default Notesmodal;
