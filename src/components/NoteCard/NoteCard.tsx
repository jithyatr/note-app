import React, { useState } from "react";
import type { Note } from "../../type/Note";

interface NoteCardProps {
  note: Note;
  deleteNote: (id: string) => void;
  pinNote: (id: string) => void;
  onEdit: (note: Note) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({
  note,
  deleteNote,
  onEdit,
  pinNote,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const handleDelete = () => {
    deleteNote(note.id);
    setShowConfirm(false);
  };

  return (
    <>
      <div
        className={`rounded-lg shadow-md p-5 hover:shadow-lg transition duration-200 relative ${
          note?.color === "yellow"
            ? "bg-yellow-200"
            : note.color === "blue"
            ? "bg-blue-300"
            : note.color === "green"
            ? "bg-green-300"
            : "bg-white"
        }`}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-bold text-gray-800 flex-1 pr-4">
            {note.title}
          </h3>

          <button
            className="text-gray-600 hover:text-gray-800 cursor-pointer"
            onClick={() => pinNote(note.id)}
            title={note.isPinned ? "Unpin" : "Pin"}
          >
            <span className="material-symbols-outlined">
              {note.isPinned ? "keep" : "keep_off"}
            </span>
          </button>

          <button
            className="text-blue-600 hover:text-blue-800 cursor-pointer"
            onClick={() => onEdit(note)}
            title="Edit note"
          >
            <span className="material-icons">edit</span>
          </button>

          <button
            onClick={() => setShowConfirm(true)}
            className="text-red-500 hover:text-red-700 cursor-pointer"
            title="Delete note"
          >
            <span className="material-icons">delete</span>
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-2 line-clamp-3"> {note.content.replace(/<[^>]+>/g, "")}</p>
        <h3 className="text-black-600 font-bold text-1xl mb-2 line-clamp-3">
          {note.tags}
        </h3>
      </div>
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-100 bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Delete this note?
            </h2>
            <p className="text-gray-600 mb-6">This action cannot be undone.</p>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                onClick={handleDelete}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NoteCard;
