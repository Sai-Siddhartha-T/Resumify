import React from 'react';
import PropTypes from 'prop-types';

const OnePageTemplate = ({ resumeData, theme }) => {
  const { 
    personalInfo = {}, 
    education = [], 
    experience = [], 
    skills = [], 
    projects = [],
    certifications = [],
    languages = []
  } = resumeData || {};

  // Theme fallbacks
  const safeTheme = {
    backgroundColor: theme?.backgroundColor || 'white',
    textColor: theme?.textColor || 'gray-800',
    accentColor: theme?.accentColor || 'blue-600',
    borderColor: theme?.borderColor || 'gray-300'
  };

  return (
    <div className={`min-h-screen bg-${safeTheme.backgroundColor} text-${safeTheme.textColor} font-sans p-6 md:p-10`}>
      {/* Header with accent color */}
      <header className={`text-center border-b-2 border-${safeTheme.accentColor} pb-4 mb-6`}>
        <h1 className="text-3xl font-bold tracking-tight">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-x-4 mt-2">
          {personalInfo.email && <span className="text-sm">{personalInfo.email}</span>}
          {personalInfo.phone && <span className="text-sm">{personalInfo.phone}</span>}
          {personalInfo.location && <span className="text-sm">{personalInfo.location}</span>}
        </div>
        <div className="flex justify-center gap-x-4 mt-1">
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} className={`text-sm text-${safeTheme.accentColor} hover:underline`}>
              LinkedIn
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} className={`text-sm text-${safeTheme.accentColor} hover:underline`}>
              GitHub
            </a>
          )}
          {personalInfo.portfolio && (
            <a href={personalInfo.portfolio} className={`text-sm text-${safeTheme.accentColor} hover:underline`}>
              Portfolio
            </a>
          )}
        </div>
        {personalInfo.summary && (
          <p className="mt-3 text-sm max-w-2xl mx-auto">{personalInfo.summary}</p>
        )}
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column (1/3 width) */}
        <div className="space-y-6 md:col-span-1">
          {/* Education */}
          {education.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="font-medium">{edu.degree}</h3>
                    <p className="text-sm">{edu.institution}</p>
                    <p className="text-xs text-gray-500">
                      {edu.startDate} - {edu.endDate || 'Present'}
                      {edu.gpa && ` | GPA: ${edu.gpa}`}
                    </p>
                    {edu.achievements && (
                      <ul className="mt-1 text-xs list-disc list-inside">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Skills
              </h2>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-center">
                    {skill.icon && <span className="mr-1">{skill.icon}</span>}
                    <span className={`bg-${safeTheme.backgroundColor} border border-${safeTheme.borderColor} px-2 py-1 rounded-full`}>
                      {skill.name}
                      {skill.level && (
                        <span className="ml-1 text-xs opacity-70">({skill.level})</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Certifications
              </h2>
              <ul className="space-y-2 text-sm">
                {certifications.map((cert, index) => (
                  <li key={index}>
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-xs text-gray-500">
                      {cert.issuer} • {cert.date}
                      {cert.credentialId && ` • ID: ${cert.credentialId}`}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Languages
              </h2>
              <ul className="space-y-1 text-sm">
                {languages.map((lang, index) => (
                  <li key={index} className="flex justify-between">
                    <span>{lang.name}</span>
                    <span className="text-gray-500">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right Column (2/3 width) */}
        <div className="space-y-6 md:col-span-2">
          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Professional Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div key={index} className="break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{exp.title}</h3>
                        <p className="text-sm">
                          {exp.company}
                          {exp.location && ` • ${exp.location}`}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 whitespace-nowrap">
                        {exp.startDate} - {exp.endDate || 'Present'}
                      </p>
                    </div>
                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="mt-2 text-sm list-disc list-inside space-y-1">
                        {exp.responsibilities.map((item, i) => (
                          <li key={i} className="text-justify">
                            {item}
                            {exp.achievements && exp.achievements[i] && (
                              <span className="block text-xs text-gray-500 mt-1">
                                Achievement: {exp.achievements[i]}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className={`text-lg font-semibold border-b border-${safeTheme.borderColor} mb-2 pb-1`}>
                Projects
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((project, index) => (
                  <div key={index} className="break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{project.name}</h3>
                        {project.role && (
                          <p className="text-sm">Role: {project.role}</p>
                        )}
                      </div>
                      {project.date && (
                        <p className="text-xs text-gray-500">{project.date}</p>
                      )}
                    </div>
                    <p className="text-sm mt-1">{project.description}</p>
                    {project.technologies && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-1 flex flex-wrap gap-2">
                      {project.link && (
                        <a 
                          href={project.link} 
                          className={`text-xs text-${safeTheme.accentColor} hover:underline`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                        </a>
                      )}
                      {project.codeLink && (
                        <a 
                          href={project.codeLink} 
                          className={`text-xs text-${safeTheme.accentColor} hover:underline`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

OnePageTemplate.propTypes = {
  resumeData: PropTypes.shape({
    personalInfo: PropTypes.shape({
      name: PropTypes.string,
      email: PropTypes.string,
      phone: PropTypes.string,
      location: PropTypes.string,
      linkedin: PropTypes.string,
      github: PropTypes.string,
      portfolio: PropTypes.string,
      summary: PropTypes.string
    }),
    education: PropTypes.arrayOf(
      PropTypes.shape({
        degree: PropTypes.string,
        institution: PropTypes.string,
        startDate: PropTypes.string,
        endDate: PropTypes.string,
        gpa: PropTypes.string,
        achievements: PropTypes.arrayOf(PropTypes.string)
      })
    ),
    experience: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        company: PropTypes.string,
        location: PropTypes.string,
        startDate: PropTypes.string,
        endDate: PropTypes.string,
        responsibilities: PropTypes.arrayOf(PropTypes.string),
        achievements: PropTypes.arrayOf(PropTypes.string),
        technologies: PropTypes.arrayOf(PropTypes.string)
      })
    ),
    skills: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        level: PropTypes.string,
        icon: PropTypes.node
      })
    ),
    projects: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        role: PropTypes.string,
        description: PropTypes.string,
        technologies: PropTypes.arrayOf(PropTypes.string),
        link: PropTypes.string,
        codeLink: PropTypes.string,
        date: PropTypes.string
      })
    ),
    certifications: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        issuer: PropTypes.string,
        date: PropTypes.string,
        credentialId: PropTypes.string
      })
    ),
    languages: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        proficiency: PropTypes.string
      })
    )
  }),
  theme: PropTypes.shape({
    backgroundColor: PropTypes.string,
    textColor: PropTypes.string,
    accentColor: PropTypes.string,
    borderColor: PropTypes.string
  })
};

OnePageTemplate.defaultProps = {
  resumeData: {},
  theme: {
    backgroundColor: 'white',
    textColor: 'gray-800',
    accentColor: 'blue-600',
    borderColor: 'gray-300'
  }
};

export default OnePageTemplate;