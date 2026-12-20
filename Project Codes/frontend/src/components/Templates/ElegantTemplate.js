import React from 'react';

const ElegantTemplate = ({ formData = {} }) => {
  const {
    name = '',
    email = '',
    phone = '',
    address = '',
    summary = '',
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = formData;

  return (
    <div className="font-serif bg-white text-gray-800 p-10 max-w-4xl mx-auto shadow-xl rounded-xl border border-gray-200">
      {/* Header */}
      <header className="border-b border-gray-300 pb-4 mb-8">
        <h1 className="text-4xl font-bold text-center tracking-wider">{name}</h1>
        <p className="text-center text-gray-600 mt-2 text-sm">
          {[email, phone, address].filter(Boolean).join(' | ')}
        </p>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 border-b border-gray-300 pb-2 mb-3">Profile</h2>
          <p className="text-gray-700 leading-relaxed text-justify">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 border-b border-gray-300 pb-2 mb-3">Education</h2>
          {education.map((edu, idx) => (
            <div key={idx} className="mb-4">
              <p className="text-lg font-semibold">{edu.degree} — {edu.institution}</p>
              <p className="text-sm text-gray-600">{edu.startYear} - {edu.endYear}</p>
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 border-b border-gray-300 pb-2 mb-3">Experience</h2>
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-4">
              <p className="text-lg font-semibold">{exp.role} at {exp.company}</p>
              <p className="text-sm text-gray-600 italic">{exp.startDate} - {exp.endDate}</p>
              <p className="text-gray-700 mt-1 text-justify">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 border-b border-gray-300 pb-2 mb-3">Projects</h2>
          {projects.map((proj, idx) => (
            <div key={idx} className="mb-4">
              <p className="text-lg font-semibold">{proj.name}</p>
              <p className="text-gray-700 text-justify">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold text-gray-700 border-b border-gray-300 pb-2 mb-3">Skills</h2>
          <ul className="flex flex-wrap gap-3 mt-2">
            {skills.map((skill, idx) => (
              <li key={idx} className="bg-gray-100 border border-gray-300 px-4 py-1 rounded-full text-sm font-medium text-gray-800">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default ElegantTemplate;
