// src/components/Templates/MinimalistTemplate.js

import React from 'react';

const MinimalistTemplate = ({ resumeData, theme }) => {
  const {
    personalInfo = {},
    summary,
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = resumeData || {};

  return (
    <div
      className="px-6 py-10 md:px-20 font-sans min-h-screen"
      style={{
        backgroundColor: theme?.backgroundColor || '#ffffff',
        color: theme?.textColor || '#111111',
        fontFamily: theme?.fontFamily || 'sans-serif',
      }}
    >
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <p className="text-sm mt-1">
          {personalInfo.email} | {personalInfo.phone} | {personalInfo.location}
        </p>
        <p className="text-sm">
          {personalInfo.linkedin} | {personalInfo.github}
        </p>
      </header>

      <div className="space-y-10">
        {/* Summary */}
        {summary && (
          <section>
            <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-2">Summary</h2>
            <p className="text-sm leading-relaxed">{summary}</p>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-2">Education</h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-3">
                <p className="font-medium">{edu.degree} - {edu.institution}</p>
                <p className="text-sm text-gray-600">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-2">Experience</h2>
            {experience.map((exp, index) => (
              <div key={index} className="mb-3">
                <p className="font-medium">{exp.title} - {exp.company}</p>
                <p className="text-sm text-gray-600">{exp.startDate} - {exp.endDate}</p>
                <ul className="list-disc ml-6 text-sm mt-1 space-y-1">
                  {exp.responsibilities?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2 text-sm">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-2">Projects</h2>
            {projects.map((project, index) => (
              <div key={index} className="mb-3">
                <p className="font-medium">{project.name}</p>
                <p className="text-sm">{project.description}</p>
                {project.link && (
                  <a
                    href={project.link}
                    className="text-sm text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.link}
                  </a>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default MinimalistTemplate;
