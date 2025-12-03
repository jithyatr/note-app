import React from "react";
import type { Note } from "../../type/Note";
import NoteCard from "../NoteCard";
import useNotes from "./hooks/useNotes";

interface PropTypes {
  notes: Note[];
  deleteNote: (id: string) => void;
  pinNote: (id: string) => void;
  filteredNotes: Note[];
  setSearch: (search: string) => void;
  setSelectedTag: (tag: string) => void;
  setSelectedColor: (color: string) => void;
  handleClearFilters: () => void;
  onEdit: (note: Note) => void;
}

const NotesList: React.FC<PropTypes> = ({
  notes,
  deleteNote,
  onEdit,
  pinNote,
  filteredNotes,
  setSearch,
  setSelectedTag,
  setSelectedColor,
  handleClearFilters,
}) => {
  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by title, content, or tag..."
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />
        <select
          onChange={(e) => setSelectedTag(e.target.value)}
          className="border p-2 rounded w-full md:w-1/6"
        >
          <option value="">All Tags</option>
          {["#work", "#personal", "#important", "#study", "#hobby"].map(
            (tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            )
          )}
        </select>
        <select
          onChange={(e) => setSelectedColor(e.target.value)}
          className="border p-2 rounded w-full md:w-1/6"
        >
          <option value="">All Colors</option>
          {["yellow", "blue", "green"].map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
        <div className="flex items-center">
          <button
            className="mb-6 w-25 bg-red-500 text-white py-2 rounded-lg cursor-pointer"
            onClick={() => handleClearFilters()}
          >
            Clear Filters
          </button>
        </div>
      </div>
      {filteredNotes?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No notes found. Create one to get started!
          </p>
        </div>
      ) : (
        <>
          {filteredNotes?.filter((n) => n.isPinned).length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3">Pinned Notes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredNotes
                  .filter((n) => n.isPinned)
                  .map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      deleteNote={deleteNote}
                      onEdit={onEdit}
                      pinNote={pinNote}
                    />
                  ))}
              </div>
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold mb-3">
              {filteredNotes?.filter((n) => !n.isPinned).length > 0
                ? "Other Notes"
                : "Notes"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotes
                .filter((n) => !n.isPinned)
                .map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    deleteNote={deleteNote}
                    onEdit={onEdit}
                    pinNote={pinNote}
                  />
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotesList;
