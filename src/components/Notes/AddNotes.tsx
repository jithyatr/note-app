import { Form, Input, TextArea, Select } from "informed";
import type { Note } from "../../type/Note";
import RichtextInput from "../RichtextInput";

interface PropTypes {
  note: Note | null;
  addNote: (
    title: string,
    content: string,
    tags: string,
    color: "yellow" | "blue" | "green"
  ) => void;
  editNote: (
    id: string,
    title: string,
    content: string,
    tags: string,
    color: "yellow" | "blue" | "green"
  ) => void;
  onClose: () => void;
}
interface FormValues {
  title: string;
  content: string;
  tags: string;
  color: "yellow" | "blue" | "green";
}
const TAG_OPTIONS = ["#work", "#personal", "#important", "#study", "#hobby"];
const COLOR_OPTIONS = ["yellow", "blue", "green"] as const;
const AddNotes: React.FC<PropTypes> = ({
  note,
  addNote,
  editNote,
  onClose,
}) => {
  return (
    <div className="p-4 ">
      <h1 className="font-bold p-3">{note ? "Update" : "Create Note"}</h1>
      <Form
        initialValues={
          note
            ? {
                title: note.title,
                content: note.content,
                tags: note.tags,
                color: note.color || "yellow",
              }
            : { tags: "", color: "yellow" }
        }
        onSubmit={({ values }) => {
          const formValues = values as unknown as FormValues;

          if (note) {
            editNote(
              note.id,
              formValues.title,
              formValues.content,
              formValues.tags,
              formValues.color
            );
          } else {
            addNote(
              formValues.title,
              formValues.content,
              formValues.tags,
              formValues.color
            );
          }
          onClose();
        }}
      >
        <Input
          name="title"
          placeholder="Title"
          className="border w-full p-2 rounded mb-3"
          validate={(value) => {
            if (!value) return "This field is required";
          }}
        />
        <RichtextInput name="content" className="p-1" />
        <Select
          name="tags"
          placeholder="Select tags"
          className="border w-full p-2 rounded mb-3"
          validate={(value) => {
            if (!value) return "This field is required";
          }}
        >
          {TAG_OPTIONS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </Select>
        <Select
          name="color"
          placeholder="Select background color"
          className="border w-full p-2 rounded mb-3"
          validate={(value) => {
            if (!value) return "This field is required";
          }}
        >
          {COLOR_OPTIONS.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </Select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {note ? "Update Note" : "Add Note"}
        </button>
      </Form>
    </div>
  );
};
export default AddNotes;
