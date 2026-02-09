import { useContext, useState } from "react";
import { Notescontext } from "../Context/notescontext";

function Notesform({ onClose }) {
  const { addNotes } = useContext(Notescontext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);

  // ➕ Add tag on Enter / comma
  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();

      const value = tagInput.replace("#", "").trim();
      if (!value || tags.includes(value)) return;

      setTags((prev) => [...prev, value]);
      setTagInput("");
    }
  };

  // ❌ Remove tag
  const removeTag = (index) => {
    setTags((prev) => prev.filter((_, i) => i !== index));
  };

  // 💾 Save note
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    let finalTags = [...tags];

    if (tagInput.trim()) {
      const value = tagInput.replace("#", "").trim();
      if (!finalTags.includes(value)) {
        finalTags.push(value);
      }
    }

    addNotes(title, description, finalTags);

    setTitle("");
    setDescription("");
    setTags([]);
    setTagInput("");

    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/45 flex items-center justify-center z-[2000]"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-[420px] max-w-[90%] bg-white p-6 rounded-2xl
                   flex flex-col gap-3.5
                   shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
      >
        <h2 className="text-center text-lg font-semibold text-gray-800">
          Create Note
        </h2>

        {/* Title */}
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
                     text-sm outline-none
                     focus:border-indigo-600"
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 min-h-[100px] resize-none
                     border border-gray-300 rounded-lg
                     text-sm outline-none
                     focus:border-indigo-600"
        />

        {/* Tags input */}
        <input
          placeholder="Add tag and press Enter"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleTagKeyDown}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
                     text-sm outline-none
                     focus:border-indigo-600"
        />

        {/* Tag preview */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, index) => (
              <span
                key={index}
                onClick={() => removeTag(index)}
                className="text-xs px-2.5 py-1 rounded-full
                           bg-indigo-50 text-indigo-700
                           cursor-pointer
                           hover:bg-indigo-200"
              >
                #{tag} ✕
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2.5 mt-2.5">
          <button
            type="submit"
            className="bg-indigo-600 text-white
                       px-4 py-2 rounded-lg
                       text-sm font-medium
                       hover:bg-indigo-700"
          >
            Save
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-gray-200 text-gray-800
                       px-4 py-2 rounded-lg
                       text-sm font-medium
                       hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default Notesform;
