import React from "react";

const DarkModeTemplate = ({ formData = {}, theme = {} }) => {
  const {
    name = "",
    email = "",
    phone = "",
    address = "",
    website = "",
    summary = "",
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = formData;

  const {
    font = "monospace",
    backgroundColor = "#18181b", // zinc-900
    color = "#f4f4f5", // zinc-100
  } = theme;

  const formatDates = (start, end) => {
    return start && end ? `${start} - ${end}` : start || end || "";
  };

  return (
    <div
      className="w-full p-8 rounded-lg shadow-md"
      style={{
        backgroundColor,
        color,
        fontFamily: font,
      }}
    >
      <header className="border-b border-zinc-700 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-emerald-400">{name}</h1>
        <p className="text-sm mt-2 text-zinc-300">
          {[email, phone, address, website].filter(Boolean).join(" | ")}
        </p>
      </header>

      {summary && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-emerald-400 border-b border-zinc-700 pb-1 mb-2">
            Summary
          </h2>
          <p className="text-sm">{summary}</p>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-emerald-400 border-b border-zinc-700 pb-1 mb-2">
            Education
          </h2>
          {education.map((edu, idx) => (
            <div key={idx} className="mb-3">
              <p className="font-semibold">
                {edu.degree} - {edu.institution}
              </p>
              <p className="text-xs text-zinc-400">
                {formatDates(edu.startYear, edu.endYear)}
              </p>
            </div>
          ))}
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-emerald-400 border-b border-zinc-700 pb-1 mb-2">
            Experience
          </h2>
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-3">
              <p className="font-semibold">
                {exp.role} at {exp.company}
              </p>
              <p className="text-xs text-zinc-400">
                {formatDates(exp.startDate, exp.endDate)}
              </p>
              {exp.description && <p className="text-sm mt-1">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-emerald-400 border-b border-zinc-700 pb-1 mb-2">
            Projects
          </h2>
          {projects.map((proj, idx) => (
            <div key={idx} className="mb-3">
              <p className="font-semibold">{proj.name}</p>
              {proj.description && <p className="text-sm">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold text-emerald-400 border-b border-zinc-700 pb-1 mb-2">
            Skills
          </h2>
          <ul className="flex flex-wrap gap-2 mt-2 text-sm">
            {skills.map((skill, idx) => (
              <li
                key={idx}
                className="bg-emerald-700 px-3 py-1 rounded-full shadow-sm text-zinc-100"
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

export default DarkModeTemplate;
