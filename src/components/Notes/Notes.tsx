import React, { useState } from "react";
import NotesList from "./NotesList";
import Modal from "../Modal";
import type { Note } from "../../type/Note";
import useNotes from "./hooks/useNotes";
import AddNotes from "./AddNotes";

const Notes: React.FC = () => {
  const {
    notes,
    deleteNote,
    addNote,
    updateNote,
    pinNote,
    filteredNotes,
    setSearch,
    setSelectedTag,
    setSelectedColor,
    handleClearFilters,
  } = useNotes();
  const [open, setOpen] = useState<boolean>(false);
  const [editNote, setEditNote] = useState<Note | null>(null);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Notes Application
          </h1>
        </div>
        <button
          className="mb-6 w-2xs bg-green-600 text-white py-3 rounded-lg cursor-pointer"
          onClick={() => {
            setEditNote(null);
            setOpen(true);
          }}
        >
          Add Note
        </button>
        <NotesList
          notes={notes}
          deleteNote={deleteNote}
          pinNote={pinNote}
          filteredNotes={filteredNotes}
          setSearch={setSearch}
          setSelectedTag={setSelectedTag}
          setSelectedColor={setSelectedColor}
          handleClearFilters={handleClearFilters}
          onEdit={(note) => {
            setEditNote(note);
            setOpen(true);
          }}
        />
        <Modal open={open} onClose={() => setOpen(false)}>
          <AddNotes
            note={editNote}
            addNote={addNote}
            editNote={updateNote}
            onClose={() => setOpen(false)}
          />
        </Modal>
      </div>
    </div>
  );
};

export default Notes;
