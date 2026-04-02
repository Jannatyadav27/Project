import React, { useState } from 'react';
import { PencilIcon, PlusIcon, XIcon } from 'lucide-react';

const EditableTags = ({ 
  title = 'Tools Used',
  initialTools = ['Docker', 'Kubernetes', 'Express.JS', 'Socket.IO', 'ESLint / Prettier'],
  onToolsChange = () => {}
}) => {
  const [tools, setTools] = useState(initialTools);
  const [editing, setEditing] = useState(false);

  const handleAddTool = () => {
    const newTool = prompt('Enter the new tool:');
    if (newTool) {
      const updatedTools = [...tools, newTool];
      setTools(updatedTools);
      onToolsChange(updatedTools);
    }
  };

  const handleRemoveTool = (index) => {
    const updatedTools = [...tools];
    updatedTools.splice(index, 1);
    setTools(updatedTools);
    onToolsChange(updatedTools);
  };

  return (
    <div className="bg-gray-100 py-3 rounded-md">
      <div className="flex gap-4 items-center mb-3">
        <h2 className="text-lg font-medium">{title}</h2>
        {!editing ? (
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => setEditing(true)}
          >
            <PencilIcon className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              className="text-green-500 hover:text-green-700"
              onClick={handleAddTool}
            >
              <PlusIcon className="w-5 h-5" />
            </button>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => setEditing(false)}
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 pr-8 border-2 border-[#aaa] rounded-lg p-3">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="bg-white py-1 px-2.5 rounded-full flex justify-between items-center border border-text1"
          >
            <span className='text-[12px] font-bold'>{tool}</span>
            {editing && (
              <button
                className="text-red-500 hover:text-red-700  border border-text1 ml-2 rounded-full"
                onClick={() => handleRemoveTool(index)}
              >
                <XIcon className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditableTags;