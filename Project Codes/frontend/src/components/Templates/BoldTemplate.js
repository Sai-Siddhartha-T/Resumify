import React from "react";

const BoldTemplate = ({ formData = {}, theme = {} }) => {
  const {
    name = "",
    email = "",
    phone = "",
    summary = "",
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = formData;

  const {
    font = "Arial, sans-serif",
    backgroundColor = "#ffffff",
    color = "#000000",
  } = theme;

  return (
    <div
      className="p-10 max-w-4xl mx-auto shadow-md rounded-xl"
      style={{
        fontFamily: font,
        backgroundColor,
        color,
      }}
    >
      {/* Header */}
      <header className="text-center border-b-4 border-black mb-8 pb-4">
        <h1 className="text-4xl font-extrabold uppercase tracking-wide">
          {name}
        </h1>
        <p className="text-lg font-semibold mt-1">
          {email} | {phone}
        </p>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold border-b-2 border-gray-600 mb-3">
            Professional Summary
          </h2>
          <p className="text-base leading-relaxed font-medium">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold border-b-2 border-gray-600 mb-3">
            Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-bold">
                {exp.role} at {exp.company}
              </h3>
              <p className="italic text-sm mb-1">
                {exp.startDate} - {exp.endDate}
              </p>
              <p className="text-base">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold border-b-2 border-gray-600 mb-3">
            Projects
          </h2>
          {projects.map((proj, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-bold">{proj.name}</h3>
              {proj.technologies?.length > 0 && (
                <p className="text-sm italic text-gray-600 mb-1">
                  {proj.technologies.join(", ")}
                </p>
              )}
              <p className="text-base">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold border-b-2 border-gray-600 mb-3">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-bold">
                {edu.degree} - {edu.institution}
              </h3>
              <p className="italic text-sm">
                {edu.startYear} - {edu.endYear}
              </p>
              {edu.description && (
                <p className="text-base">{edu.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold border-b-2 border-gray-600 mb-3">
            Skills
          </h2>
          <ul className="flex flex-wrap gap-3 text-base">
            {skills.map((skill, index) => (
              <li
                key={index}
                className="bg-gray-200 px-3 py-1 rounded-md text-black"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default BoldTemplate;
