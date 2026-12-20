import React from "react";

const availableSections = [
  { label: "Projects", key: "Projects" },
  { label: "Experience", key: "Experience" },
  { label: "Education", key: "Education" },
  { label: "Skills", key: "Skills" },
  { label: "Certifications", key: "Certifications" },
  { label: "Awards", key: "Awards" },
  { label: "Languages", key: "Languages" },
];

const SectionToggle = ({ resumeData = {}, setResumeData = () => {} }) => {
  const { sections = [] } = resumeData;

  const toggleSection = (key) => {
    const updatedSections = sections.includes(key)
      ? sections.filter((sec) => sec !== key)
      : [...sections, key];

    setResumeData({
      ...resumeData,
      sections: updatedSections,
    });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Toggle Sections</h3>
      <div className="grid grid-cols-2 gap-2">
        {availableSections.map(({ label, key }) => (
          <label key={key} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={sections.includes(key)}
              onChange={() => toggleSection(key)}
              className="accent-blue-600"
            />
            <span className="text-sm">{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default SectionToggle;
