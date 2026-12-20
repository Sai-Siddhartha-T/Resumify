// BuilderPage.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ResumePreview from "../customization/ResumePreview";

const BuilderPage = () => {
  const location = useLocation();

  /* ================= RESUME DATA ================= */
  const [resumeData, setResumeData] = useState({
    name: "John Doe",
    title: "Frontend Developer",
    contact: {
      email: "john@example.com",
      phone: "123-456-7890",
      linkedin: "https://linkedin.com/in/johndoe",
      github: "https://github.com/johndoe",
    },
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
    skills: ["React", "Node.js", "Tailwind", "MongoDB"],
    summary:
      "Frontend developer with experience building scalable and performant web applications.",
  });

  /* ================= CUSTOMIZATION ================= */
  const [selectedFont, setSelectedFont] = useState("Arial, sans-serif");
  const [selectedColor, setSelectedColor] = useState("#4f46e5"); // Indigo

  /* ================= TEMPLATE SYNC ================= */
  useEffect(() => {
    const template =
      location.state?.selectedTemplate ||
      localStorage.getItem("selectedTemplate") ||
      "professional";

    localStorage.setItem("selectedTemplate", template);
  }, [location.state]);

  return (
    <div className="p-6 flex flex-col lg:flex-row gap-6">
      {/* ================= CONTROLS ================= */}
      <div className="lg:w-1/3 w-full space-y-4">
        <div>
          <label className="block font-semibold mb-1">Font</label>
          <select
            className="w-full p-2 border rounded"
            value={selectedFont}
            onChange={(e) => setSelectedFont(e.target.value)}
          >
            <option value="Arial, sans-serif">Arial</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="Verdana, sans-serif">Verdana</option>
            <option value="'Courier New', monospace">Courier New</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Accent Color</label>
          <input
            type="color"
            className="w-full h-10 rounded"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
          />
        </div>
      </div>

      {/* ================= PREVIEW ================= */}
      <div className="lg:w-2/3 w-full border rounded-lg shadow-sm p-4 bg-white">
        <ResumePreview
          resumeData={resumeData}
          selectedFont={selectedFont}
          selectedColor={selectedColor}
          showDownloadButton
        />
      </div>
    </div>
  );
};

export default BuilderPage;
