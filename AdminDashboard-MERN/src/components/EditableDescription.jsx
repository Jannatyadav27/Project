import { Pencil } from 'lucide-react';
import React, { useState } from 'react';

const EditableDescription = ({ initialDescription }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(initialDescription);

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
    // Here, you could add functionality to save the changes (e.g., send to an API)
  };

  return (
    <div className='p-2.5 border border-accent rounded-2xl'>
      <div className="flex items-center justify-between">
        <p className='list-disc pl-6 text-sm w-full'>
          {isEditing ? (
            <textarea
              value={description}
              onChange={handleDescriptionChange}
              className="border rounded-md w-full block p-2 text-sm bg-transparent"
            />
          ) : (
            description.split('\n').map((line, index) => (
              <span key={index}>
                - {line} <br />
              </span>
            ))
          )}
        </p>
        <button onClick={handleEditClick} className="text-accent p-2 rounded-full">
          <Pencil className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      </div>
      {isEditing && (
        <button 
          onClick={handleSaveClick} 
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm"
        >
          Save
        </button>
      )}
    </div>
  );
};

export default EditableDescription;
