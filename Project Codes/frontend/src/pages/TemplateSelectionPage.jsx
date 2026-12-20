import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import templateThumbnails from '../data/templateThumbnails';

const TemplateSelectionPage = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleSelect = (templateKey) => {
    localStorage.setItem('selectedTemplate', templateKey);
    navigate('/customization');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Choose Your Resume Template</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {templateThumbnails.map(({ key, name, image }) => (
          <div
            key={key}
            className={`border rounded-xl overflow-hidden transition duration-300 hover:shadow-xl cursor-pointer ${
              selectedTemplate === key ? 'ring-4 ring-blue-500' : ''
            }`}
            onClick={() => handleSelect(key)}
          >
            <img
              src={image}
              alt={`Preview of ${name} Template`}
              className="w-full h-48 object-cover"
            />
            <div className="p-3 text-center bg-white">
              <p className="font-medium text-lg">{name}</p>
              {/* Optional Preview Button */}
              {/* <button className="text-blue-600 text-sm mt-2 underline">Preview</button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelectionPage;
