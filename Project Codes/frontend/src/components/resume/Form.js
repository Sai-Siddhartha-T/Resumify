import React, { useState } from "react";

const Form = ({ onUpdate }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    experience: [""],
    education: [""],
    skills: [""],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  const handleArrayChange = (section, index, value) => {
    const updatedArray = [...formData[section]];
    updatedArray[index] = value;
    const updatedData = { ...formData, [section]: updatedArray };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  const addField = (section) => {
    const updated = { ...formData, [section]: [...formData[section], ""] };
    setFormData(updated);
    onUpdate(updated);
  };

  const removeField = (section, index) => {
    const updatedArray = formData[section].filter((_, i) => i !== index);
    const updatedData = { ...formData, [section]: updatedArray };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg space-y-6">
      <h2 className="text-xl font-semibold">Resume Details</h2>

      <div className="space-y-4">
        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded" />
        <textarea name="summary" placeholder="Professional Summary" value={formData.summary} onChange={handleChange} className="w-full p-2 border rounded" />
      </div>

      {["experience", "education", "skills"].map((section) => (
        <div key={section}>
          <h3 className="text-lg font-medium capitalize mb-2">{section}</h3>
          <div className="space-y-2">
            {formData[section].map((item, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <textarea
                  value={item}
                  onChange={(e) => handleArrayChange(section, idx, e.target.value)}
                  placeholder={`Enter ${section.slice(0, -1)} ${idx + 1}`}
                  className="w-full p-2 border rounded"
                />
                <button
                  type="button"
                  onClick={() => removeField(section, idx)}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addField(section)}
              className="text-sm text-blue-600 hover:underline"
            >
              + Add {section.slice(0, -1)}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Form;
