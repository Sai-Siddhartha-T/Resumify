import React from "react";

const AcademicTemplate = ({ resumeData = {}, theme = {} }) => {
  const {
    name = "Your Name",
    email = "you@example.com",
    phone = "123-456-7890",
    education = [],
    skills = [],
    experience = [],
    projects = [],
    summary = "",
  } = resumeData;

  const {
    font = "Georgia",
    backgroundColor = "#f9fafb",
    color = "#111827",
  } = theme;

  return (
    <div
      className="p-6 md:p-10 w-full max-w-4xl mx-auto"
      style={{
        fontFamily: font,
        backgroundColor,
        color,
      }}
    >
      {/* Header */}
      <header className="border-b-2 border-gray-400 pb-4 mb-6 text-center">
        <h1 className="text-3xl font-bold">{name}</h1>
        <p className="text-sm text-gray-700">
          {email} | {phone}
        </p>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold border-b pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold border-b pb-1 mb-2">Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <p className="font-medium text-base">
                {edu.degree || "Degree"} - {edu.institution || "Institution"}
              </p>
              <p className="text-sm italic text-gray-600">
                {edu.startDate || "Start"} - {edu.endDate || "End"}
              </p>
              <p className="text-sm">{edu.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold border-b pb-1 mb-2">Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-3">
              <p className="font-medium text-base">
                {exp.title || "Role"} - {exp.company || "Company"}
              </p>
              <p className="text-sm italic text-gray-600">
                {exp.startDate || "Start"} - {exp.endDate || "End"}
              </p>
              <p className="text-sm">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold border-b pb-1 mb-2">Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className="mb-3">
              <p className="font-medium text-base">{proj.name || "Project Name"}</p>
              {proj.technologies?.length > 0 && (
                <p className="text-sm italic text-gray-600">
                  {proj.technologies.join(", ")}
                </p>
              )}
              <p className="text-sm">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-2">
          <h2 className="text-xl font-semibold border-b pb-1 mb-2">Skills</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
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

export default AcademicTemplate;
