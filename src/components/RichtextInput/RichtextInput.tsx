import React from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { useField } from "informed";

interface CustomEditorProps {
  name: string;
  placeholder?: string;
  readOnly?: boolean;
  modules?: any;
  className?: string;
}

const RichtextInput: React.FC<CustomEditorProps> = ({
  name,
  placeholder = "Content...",
  readOnly = false,
  modules,
  className,
}) => {
  const { fieldState, fieldApi } = useField({ name });

  const defaultModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      ["link", "image"],
      ["clean"],
    ],
  };

  const defaultFormats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
  ];

  return (
    <ReactQuill
      value={typeof fieldState.value === "string" ? fieldState.value : ""}
      onChange={(val) => fieldApi.setValue(val)}
      placeholder={placeholder}
      readOnly={readOnly}
      modules={modules || defaultModules}
      formats={defaultFormats}
      className={className}
    />
  );
};

export default RichtextInput;
