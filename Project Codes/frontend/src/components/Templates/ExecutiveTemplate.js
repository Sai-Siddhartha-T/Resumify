import React from "react";

const ExecutiveTemplate = ({ formData = {} }) => {
  const {
    name = "",
    email = "",
    phone = "",
    address = "",
    summary = "",
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = formData;

  return (
    <div
      className="p-10 text-gray-900 font-sans"
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "850px",
        margin: "auto",
        backgroundColor: "#f9f9f9",
        border: "1px solid #d1d5db",
      }}
    >
      {/* Header */}
      <div className="text-center border-b-2 border-gray-400 pb-4 mb-8">
        <h1 className="text-4xl font-extrabold uppercase tracking-widest">{name}</h1>
        <p className="text-sm mt-2 text-gray-700">
          {[email, phone, address].filter(Boolean).join(" | ")}
        </p>
      </div>

      {/* Summary */}
      {summary && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-700 bg-gray-200 px-2 py-1 inline-block rounded">
            Executive Summary
          </h2>
          <p className="mt-3 text-sm text-gray-800 leading-relaxed text-justify">
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-700 bg-gray-200 px-2 py-1 inline-block rounded">
            Experience
          </h2>
          <ul className="mt-4 space-y-5">
            {experience.map((exp, index) => (
              <li key={index} className="text-sm">
                <div className="font-bold text-gray-900">
                  {exp.role} — {exp.company}
                </div>
                <div className="italic text-xs text-gray-600">
                  {[exp.startDate, exp.endDate].filter(Boolean).join(" - ")}
                </div>
                <p className="mt-1 text-justify">{exp.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-700 bg-gray-200 px-2 py-1 inline-block rounded">
            Education
          </h2>
          <ul className="mt-4 space-y-3">
            {education.map((edu, index) => (
              <li key={index} className="text-sm">
                <div className="font-bold text-gray-900">
                  {edu.degree} — {edu.institution}
                </div>
                <div className="italic text-xs text-gray-600">
                  {[edu.startYear, edu.endYear].filter(Boolean).join(" - ")}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-700 bg-gray-200 px-2 py-1 inline-block rounded">
            Core Competencies
          </h2>
          <ul className="flex flex-wrap gap-3 mt-3">
            {skills.map((skill, index) => (
              <li
                key={index}
                className="bg-gray-300 text-gray-800 px-3 py-1 rounded-full text-xs font-medium"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold uppercase tracking-wide text-gray-700 bg-gray-200 px-2 py-1 inline-block rounded">
            Notable Projects
          </h2>
          <ul className="mt-4 space-y-4">
            {projects.map((proj, index) => (
              <li key={index} className="text-sm">
                <div className="font-bold text-gray-900">{proj.name}</div>
                <div className="italic text-xs text-gray-600">
                  {[proj.startDate, proj.endDate].filter(Boolean).join(" - ")}
                </div>
                <p className="mt-1 text-justify">{proj.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ExecutiveTemplate;
