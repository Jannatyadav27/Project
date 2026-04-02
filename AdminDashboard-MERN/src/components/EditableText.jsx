import { Pencil, Save } from "lucide-react";
import React, { useState } from "react";

const EditableText = ({ value, onSave }) => {
  const [text, setText] = useState(value);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
    if (onSave) {
      onSave(text); // Notify the parent with the new value
    }
  };

  return (
    <div className="flex items-center gap-0.5">
      {isEditing ? (
        <input
          value={text}
          onChange={handleChange}
          className="w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <p className="text-lg font-bold">{text}</p>
      )}

      <div className="ml-4">
        {isEditing ? (
          <button
            onClick={handleSaveClick}
            className="text-blue-500 hover:text-blue-700 p-2 rounded-md"
          >
            <Save size={20} />
          </button>
        ) : (
          <button
            onClick={handleEditClick}
            className="text-gray-600 hover:text-gray-800 p-2 rounded-md"
          >
            <Pencil size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default EditableText;
