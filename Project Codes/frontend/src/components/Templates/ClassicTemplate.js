import React from "react";

const ClassicTemplate = ({ formData = {}, theme = {} }) => {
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

  const {
    font = "Georgia, serif",
    backgroundColor = "#ffffff",
    color = "#1f2937", // Tailwind's gray-800
  } = theme;

  return (
    <div
      className="p-10 border border-gray-300 shadow-lg rounded-md max-w-4xl mx-auto"
      style={{
        fontFamily: font,
        backgroundColor,
        color,
      }}
    >
      {/* Name */}
      <h1 className="text-4xl font-bold border-b-2 border-black pb-2 mb-4 uppercase tracking-wide">
        {name}
      </h1>

      {/* Contact Info */}
      {(email || phone || address) && (
        <div className="mb-6 text-sm font-medium text-gray-700 space-y-1">
          {email && <p>Email: {email}</p>}
          {phone && <p>Phone: {phone}</p>}
          {address && <p>Address: {address}</p>}
        </div>
      )}

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold border-b border-gray-500 mb-2">
            Professional Summary
          </h2>
          <p className="text-base leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold border-b border-gray-500 mb-2">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <p className="font-semibold">
                {edu.degree} — {edu.institution}
              </p>
              <p className="text-sm italic">{edu.year}</p>
              {edu.description && (
                <p className="text-sm mt-1">{edu.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold border-b border-gray-500 mb-2">
            Experience
          </h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-3">
              <p className="font-semibold">
                {exp.role} — {exp.company}
              </p>
              <p className="text-sm italic mb-1">{exp.duration}</p>
              <p className="text-sm">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold border-b border-gray-500 mb-2">
            Projects
          </h2>
          {projects.map((project, index) => (
            <div key={index} className="mb-3">
              <p className="font-semibold">{project.name}</p>
              <p className="text-sm">{project.description}</p>
              {project.technologies?.length > 0 && (
                <p className="text-xs italic mt-1 text-gray-600">
                  Tech: {project.technologies.join(", ")}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-xl font-bold border-b border-gray-500 mb-2">
            Skills
          </h2>
          <ul className="list-disc list-inside text-sm">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;
