// src/components/Templates/FreelancerTemplate.js

import React from "react";

const FreelancerTemplate = ({ resumeData, theme }) => {
  const {
    name,
    title,
    summary,
    experience = [],
    projects = [],
    skills = [],
    contact = {},
  } = resumeData || {};

  return (
    <div
      className="p-8 font-mono"
      style={{
        backgroundColor: theme?.background || "#ffffff",
        color: theme?.text || "#000000",
        maxWidth: "900px",
        margin: "auto",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      }}
    >
      <header className="mb-6 text-center border-b pb-4">
        <h1 className="text-4xl font-bold uppercase">{name}</h1>
        {title && <h2 className="text-lg italic text-gray-500">{title}</h2>}
        <div className="text-sm mt-2 space-y-1">
          <p>
            {contact.email} | {contact.phone} | {contact.location}
          </p>
          <p>
            {contact.website && <span>{contact.website} | </span>}
            {contact.linkedin && <span>{contact.linkedin} | </span>}
            {contact.github && <span>{contact.github}</span>}
          </p>
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold border-b mb-2 pb-1">About Me</h3>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold border-b mb-2 pb-1">Projects</h3>
          {projects.map((project, idx) => (
            <div key={idx} className="mb-3">
              <h4 className="font-bold text-sm">{project.name}</h4>
              {project.link && (
                <p className="text-xs italic text-blue-600">{project.link}</p>
              )}
              <p className="text-sm">{project.description}</p>
            </div>
          ))}
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold border-b mb-2 pb-1">Experience</h3>
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-3">
              <h4 className="font-bold text-sm">
                {exp.role} - {exp.company}
              </h4>
              <p className="text-xs italic text-gray-500">
                {exp.startDate} - {exp.endDate}
              </p>
              <p className="text-sm">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h3 className="text-xl font-semibold border-b mb-2 pb-1">Skills</h3>
          <ul className="flex flex-wrap gap-2 mt-2">
            {skills.map((skill, idx) => (
              <li
                key={idx}
                className="bg-gray-200 text-black px-3 py-1 text-xs rounded-full"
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

export default FreelancerTemplate;
