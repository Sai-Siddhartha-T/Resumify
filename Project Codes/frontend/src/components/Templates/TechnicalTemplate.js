import React from 'react';

const TechnicalTemplate = ({ resumeData, theme = {} }) => {
  // Fallback for missing resumeData or nested fields
  const { 
    personalInfo = {}, 
    education = [], 
    experience = [], 
    skills = [], 
    projects = [] 
  } = resumeData || {};

  // Safe theme colors with defaults
  const safeTheme = {
    textColor: theme.textColor || 'gray-800',
    backgroundColor: theme.backgroundColor || 'white',
    accentColor: theme.accentColor || 'blue-600'
  };

  return (
    <div 
      className={`min-h-screen font-mono text-${safeTheme.textColor} bg-${safeTheme.backgroundColor} px-4 py-8 md:px-8 md:py-12`}
    >
      {/* Header */}
      <header className="text-center border-b border-gray-300 pb-6 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-1">
          {personalInfo.name || 'Your Name'}
        </h1>
        <p className="text-sm text-gray-600">
          {personalInfo.role || 'Professional Role'}
        </p>
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs mt-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>

        <div className="flex justify-center gap-3 mt-2">
          {personalInfo.linkedin && (
            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`text-xs text-${safeTheme.accentColor} hover:underline`}
            >
              LinkedIn
            </a>
          )}
          {personalInfo.github && (
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`text-xs text-${safeTheme.accentColor} hover:underline`}
            >
              GitHub
            </a>
          )}
        </div>
      </header>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span 
                key={i} 
                className={`bg-gray-100 px-3 py-1 rounded text-sm text-${safeTheme.textColor}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <article key={i} className="break-inside-avoid">
                <h3 className="font-semibold">
                  {exp.title || 'Position'} — {exp.company || 'Company'}
                </h3>
                {exp.startDate && (
                  <p className="text-xs text-gray-500">
                    {exp.startDate} {exp.endDate ? `to ${exp.endDate}` : 'to Present'}
                  </p>
                )}
                {exp.responsibilities?.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm pl-5 list-disc">
                    {exp.responsibilities.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">
            Projects
          </h2>
          <div className="grid gap-4">
            {projects.map((proj, i) => (
              <article key={i}>
                <h3 className="font-bold text-sm mb-1">
                  {proj.name || 'Project Name'}
                </h3>
                {proj.description && (
                  <p className="text-sm mb-1">{proj.description}</p>
                )}
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs text-${safeTheme.accentColor} hover:underline`}
                  >
                    {proj.link.replace(/(^\w+:|^)\/\//, '')}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-1 mb-3">
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <article key={i}>
                <h3 className="font-semibold text-sm">
                  {edu.degree || 'Degree'} — {edu.institution || 'Institution'}
                </h3>
                {edu.startDate && (
                  <p className="text-xs text-gray-500">
                    {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default TechnicalTemplate;