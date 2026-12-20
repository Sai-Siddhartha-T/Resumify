// BuilderPage.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ResumePreview from "../customization/ResumePreview";

const BuilderPage = () => {
  const location = useLocation();

  // Sample resume data (this would eventually be dynamic/user input)
  const [resumeData, setResumeData] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "123-456-7890",
    linkedin: "https://linkedin.com/in/johndoe",
    github: "https://github.com/johndoe",
    sections: ["Projects", "Experience", "Education", "Skills"],
    projects: [
      {
        title: "Cool Project",
        description: "Built a feature-rich web app using React and Node.js",
        link: "https://github.com/johndoe/project",
      },
    ],
    experience: [
      {
        role: "Frontend Developer",
        company: "TechCorp",
        duration: "Jan 2022 - Present",
        description: "Developed scalable UI components using React.",
      },
    ],
    education: [
      {
        degree: "B.Tech in CSE",
        university: "XYZ University",
        year: "2024",
      },
    ],
    skills: "React, Node.js, Tailwind, MongoDB",
  });

  // Customization state (font, color)
  const [customization, setCustomization] = useState({
    font: "Arial",
    color: "#4f46e5", // Indigo
  });

  // Effect: Check for template selection from navigation state or local storage
  useEffect(() => {
    const selectedTemplate = location.state?.selectedTemplate || localStorage.getItem("selectedTemplate");
    if (selectedTemplate) {
      console.log("Using Template:", selectedTemplate);

      // You can add additional logic to update customization settings based on template here
      // Example:
      // setCustomization({ font: ..., color: ... })
    }
  }, [location.state]);

  return (
    <div className="p-6 flex flex-col lg:flex-row gap-6">
      {/* Customization Controls */}
      <div className="lg:w-1/3 w-full space-y-4">
        <div>
          <label className="block font-semibold mb-1">Select Font:</label>
          <select
            className="w-full p-2 border rounded"
            value={customization.font}
            onChange={(e) =>
              setCustomization((prev) => ({ ...prev, font: e.target.value }))
            }
          >
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Verdana">Verdana</option>
            <option value="Courier New">Courier New</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Accent Color:</label>
          <input
            type="color"
            className="w-full h-10 rounded"
            value={customization.color}
            onChange={(e) =>
              setCustomization((prev) => ({ ...prev, color: e.target.value }))
            }
          />
        </div>
      </div>

      {/* Resume Preview Section */}
      <div className="lg:w-2/3 w-full border rounded-lg shadow-sm p-4 bg-white">
        <ResumePreview resumeData={resumeData} customization={customization} />
      </div>
    </div>
  );
};

export default BuilderPage;
