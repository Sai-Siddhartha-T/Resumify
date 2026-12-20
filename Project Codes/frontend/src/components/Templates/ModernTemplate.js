// src/components/Templates/ModernTemplate.js

import React from 'react';
import {
  Briefcase,
  GraduationCap,
  Code,
  Star,
  Github,
  Linkedin,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';

const ModernTemplate = ({ resumeData = {}, theme = {} }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
    projects = [],
    summary = '',
  } = resumeData;

  const {
    backgroundColor = '#ffffff',
    textColor = '#000000',
    fontFamily = 'sans-serif',
  } = theme;

  return (
    <div
      className="min-h-screen p-10"
      style={{ backgroundColor, color: textColor, fontFamily }}
    >
      {/* Header */}
      <div className="border-b pb-6 mb-10 text-center">
        <h1 className="text-4xl font-bold uppercase">{personalInfo.name}</h1>
        <div className="mt-2 text-sm space-y-1">
          <p className="flex justify-center gap-2 items-center">
            <Mail className="w-4 h-4" /> {personalInfo.email}
          </p>
          <p className="flex justify-center gap-2 items-center">
            <Phone className="w-4 h-4" /> {personalInfo.phone}
          </p>
          <p className="flex justify-center gap-2 items-center">
            <MapPin className="w-4 h-4" /> {personalInfo.location}
          </p>
          <p className="flex justify-center gap-4 items-center mt-1">
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <Github size={16} /> GitHub
              </a>
            )}
          </p>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2 border-b pb-1">Professional Summary</h2>
          <p className="text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Sections */}
      <div className="space-y-8">

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold flex items-center gap-2 border-b pb-1">
              <GraduationCap size={20} /> Education
            </h2>
            <div className="mt-2 space-y-2">
              {education.map((edu, index) => (
                <div key={index}>
                  <p className="font-medium">{edu.degree} - {edu.institution}</p>
                  <p className="text-sm text-gray-600">{edu.startDate} – {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold flex items-center gap-2 border-b pb-1">
              <Briefcase size={20} /> Experience
            </h2>
            <div className="mt-2 space-y-3">
              {experience.map((exp, index) => (
                <div key={index}>
                  <p className="font-medium">{exp.title} at {exp.company}</p>
                  <p className="text-sm text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  <ul className="list-disc ml-5 mt-1 text-sm text-gray-800">
                    {exp.responsibilities?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {Array.isArray(skills) && skills.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold flex items-center gap-2 border-b pb-1">
              <Star size={20} /> Skills
            </h2>
            <div className="flex flex-wrap gap-2 mt-2 text-sm">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full"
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
            <h2 className="text-xl font-semibold flex items-center gap-2 border-b pb-1">
              <Code size={20} /> Projects
            </h2>
            <div className="mt-2 space-y-2">
              {projects.map((project, index) => (
                <div key={index}>
                  <p className="font-medium">{project.name}</p>
                  <p className="text-sm">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {project.link}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
