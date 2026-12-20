import React from "react";

const Preview = ({ formData }) => {
  const { fullName, email, phone, summary, experience, education, skills } = formData;

  const renderList = (items, placeholder) => {
    if (!items || items.length === 0 || items.every(item => item.trim() === "")) {
      return <p className="text-gray-500">{placeholder}</p>;
    }

    return (
      <ul className="list-disc pl-5 space-y-1">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <div className="p-6 bg-gray-100 shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Resume Preview</h2>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold">{fullName || "Your Name"}</h3>
          <p className="text-gray-700">
            {email || "your.email@example.com"} | {phone || "123-456-7890"}
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Summary</h4>
          <p className="text-gray-800">{summary || "A brief summary about yourself..."}</p>
        </div>

        <div>
          <h4 className="font-semibold">Experience</h4>
          {renderList(experience, "Your work experience goes here...")}
        </div>

        <div>
          <h4 className="font-semibold">Education</h4>
          {renderList(education, "Your education details go here...")}
        </div>

        <div>
          <h4 className="font-semibold">Skills</h4>
          {renderList(skills, "Your skills go here...")}
        </div>
      </div>
    </div>
  );
};

export default Preview;
