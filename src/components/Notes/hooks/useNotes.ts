import { useMemo, useState } from "react";
import type { Note } from "../../../type/Note";
import { toast } from "react-toastify";

const useNotes = () => {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");

  const loadNotes = (): Note[] => {
    try {
      const saved = localStorage.getItem("notes");
      if (!saved) return [];
      return JSON.parse(saved).map((note: any) => ({
        ...note,
        isPinned: note.isPinned || false,
      }));
    } catch {
      return [];
    }
  };

  const saveNotes = (notes: Note[]) => {
    localStorage.setItem("notes", JSON.stringify(notes));
  };
  const [notes, setNotes] = useState<Note[]>(loadNotes);

  const addNote = (
    title: string,
    content: string,
    tags: string,
    color: "yellow" | "blue" | "green"
  ) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: title || "Untitled",
      content,
      tags,
      color,
      isPinned: false,
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    saveNotes(updated);
    toast.success("Note added successfully!");
  };

  const updateNote = (
    id: string,
    title: string,
    content: string,
    tags: string,
    color: "yellow" | "blue" | "green"
  ) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, title, content, tags, color } : note
    );
    setNotes(updatedNotes);
    saveNotes(updatedNotes);
    toast.success("Note updated successfully!");
  };

  const deleteNote = (id: string) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    saveNotes(updatedNotes);
    toast.success("Note deleted successfully!");
  };

  const pinNote = (id: string) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, isPinned: !note.isPinned } : note
    );
    const sortedNotes = [
      ...updatedNotes.filter((n) => n.isPinned),
      ...updatedNotes.filter((n) => !n.isPinned),
    ];
    setNotes(sortedNotes);
    saveNotes(sortedNotes);

    toast.success("Note Pinned!");
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note?.title?.toLowerCase().includes(search.toLowerCase()) ||
        note?.content?.toLowerCase().includes(search.toLowerCase());

      const matchesTag = selectedTag ? note.tags?.includes(selectedTag) : true;
      const matchesColor = selectedColor ? note.color === selectedColor : true;

      return matchesSearch && matchesTag && matchesColor;
    });
  }, [notes, search, selectedTag, selectedColor]);

  const handleClearFilters = () => {
    setSearch("");
    setSelectedTag("");
    setSelectedColor("");
  };
  return {
    notes,
    filteredNotes,
    addNote,
    updateNote,
    deleteNote,
    pinNote,
    search,
    setSearch,
    selectedTag,
    setSelectedTag,
    selectedColor,
    setSelectedColor,
    handleClearFilters,
  };
};

export default useNotes;
