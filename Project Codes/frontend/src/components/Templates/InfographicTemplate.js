// src/components/Templates/InfographicTemplate.js

import React from 'react';

const InfographicTemplate = ({ resumeData, theme }) => {
  const {
    name,
    title,
    contact = {},
    summary,
    experience = [],
    education = [],
    skills = [],
  } = resumeData || {};

  return (
    <div
      className="w-full min-h-screen p-8"
      style={{
        fontFamily: theme?.fontFamily || 'sans-serif',
        backgroundColor: theme?.backgroundColor || '#f9fafb',
        color: theme?.textColor || '#1f2937',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto rounded-xl overflow-hidden shadow-lg">
        {/* Sidebar */}
        <aside
          className="md:col-span-1 p-6"
          style={{ backgroundColor: theme?.sidebarBg || '#e5e7eb' }}
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2 border-b border-gray-400 pb-1">Contact</h2>
            <p className="text-sm">{contact.email}</p>
            <p className="text-sm">{contact.phone}</p>
            <p className="text-sm">{contact.address}</p>
          </div>

          {skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2 border-b border-gray-400 pb-1">Skills</h2>
              <ul className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="bg-white text-black px-2 py-1 text-xs rounded shadow-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-2 border-b border-gray-400 pb-1">Education</h2>
              {education.map((edu, idx) => (
                <div key={idx} className="mb-4">
                  <p className="font-semibold">{edu.institution}</p>
                  <p className="text-sm italic">{edu.degree} ({edu.year})</p>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="md:col-span-2 p-6 bg-white rounded-tr-xl rounded-br-xl">
          <div className="mb-6 border-b border-gray-300 pb-3">
            <h1 className="text-4xl font-bold">{name}</h1>
            <p className="text-lg text-gray-600">{title}</p>
          </div>

          {summary && (
            <section className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Summary</h2>
              <p className="text-sm leading-relaxed">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-4">Experience</h2>
              {experience.map((exp, idx) => (
                <div key={idx} className="mb-6">
                  <p className="font-bold text-lg">{exp.position}</p>
                  <p className="italic text-sm text-gray-500">
                    {exp.company} ({exp.duration})
                  </p>
                  {exp.responsibilities?.length > 0 && (
                    <ul className="list-disc ml-6 mt-2 text-sm text-gray-700">
                      {exp.responsibilities.map((res, rIdx) => (
                        <li key={rIdx}>{res}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default InfographicTemplate;
