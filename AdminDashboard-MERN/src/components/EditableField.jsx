import { Pencil } from "lucide-react";
import { useState } from "react";


const EditableField = ({ label, value, onEdit, type = "text", options = [] }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);

  const handleSave = () => {
    onEdit(currentValue);
    setIsEditing(false);
  };

  return (
    <div className="relative group">
      <div className="flex items-center gap-2">
        <span className="font-medium text-gray-700">{label}</span>
        <button
          onClick={() => setIsEditing(true)}
          className="opacity-100 transition-opacity"
        >
          <Pencil className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      </div>
      
      {isEditing ? (
        <div className="mt-1 flex items-center gap-2">
          {type === "select" ? (
            <select
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              {options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value)}
              className="border rounded-lg px-3 py-2"
            />
          )}
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-blue-500 text-white rounded-lg"
          >
            Save
          </button>
        </div>
      ) : (
        <div className="mt-1">{value}</div>
      )}
    </div>
  );
};


export default EditableField;