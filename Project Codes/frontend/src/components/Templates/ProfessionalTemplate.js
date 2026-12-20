import React from 'react';
import PropTypes from 'prop-types';

const ProfessionalTemplate = ({ resumeData, theme }) => {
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
    sidebarBg: theme?.sidebarBg || 'gray-100',
    sidebarText: theme?.sidebarText || 'gray-900'
  };

  return (
    <div className={`min-h-screen font-serif text-${safeTheme.textColor} bg-${safeTheme.backgroundColor} grid grid-cols-1 md:grid-cols-4`}>
      
      {/* Sidebar */}
      <div className={`md:col-span-1 bg-${safeTheme.sidebarBg} text-${safeTheme.sidebarText} p-6 space-y-8`}>
        {/* Profile Section */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight">{personalInfo.name || 'Your Name'}</h1>
          {personalInfo.role && (
            <p className="text-sm mt-1 uppercase tracking-wider">{personalInfo.role}</p>
          )}
          {personalInfo.summary && (
            <p className="text-xs mt-2 italic">{personalInfo.summary}</p>
          )}
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider border-b border-gray-400 mb-3 pb-1">Contact</h2>
          <div className="space-y-2 text-sm">
            {personalInfo.email && (
              <div className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center">
                <span className="mr-2">📱</span>
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center">
                <span className="mr-2">🔗</span>
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center">
                <span className="mr-2">💻</span>
                <a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub
                </a>
              </div>
            )}
            {personalInfo.portfolio && (
              <div className="flex items-center">
                <span className="mr-2">🖥️</span>
                <a 
                  href={personalInfo.portfolio} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Portfolio
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Skills Section */}
        {skills.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider border-b border-gray-400 mb-3 pb-1">Skills</h2>
            <ul className="grid grid-cols-2 gap-2">
              {skills.map((skill, index) => (
                <li key={index} className="flex items-center">
                  {skill.icon && <span className="mr-1">{skill.icon}</span>}
                  <span className="text-xs bg-white bg-opacity-30 px-2 py-1 rounded">
                    {skill.name}
                    {skill.level && (
                      <span className="ml-1 text-xs opacity-70">({skill.level})</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Languages Section */}
        {languages.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider border-b border-gray-400 mb-3 pb-1">Languages</h2>
            <ul className="space-y-1 text-sm">
              {languages.map((lang, index) => (
                <li key={index} className="flex justify-between">
                  <span>{lang.name}</span>
                  <span className="text-gray-600">{lang.proficiency}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Certifications Section */}
        {certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider border-b border-gray-400 mb-3 pb-1">Certifications</h2>
            <ul className="space-y-2 text-xs">
              {certifications.map((cert, index) => (
                <li key={index}>
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-gray-600">{cert.issuer} • {cert.date}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="md:col-span-3 p-6 md:p-8 space-y-8">
        {/* Professional Summary */}
        {personalInfo.professionalSummary && (
          <section>
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
            <p className="text-sm">{personalInfo.professionalSummary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">Professional Experience</h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-sm">
                        {exp.company}
                        {exp.location && ` • ${exp.location}`}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 sm:text-right">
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
                              <span className="font-medium">Achievement:</span> {exp.achievements[i]}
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

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">Education</h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index}>
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <div>
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm">{edu.institution}</p>
                    </div>
                    <p className="text-xs text-gray-500 sm:text-right">
                      {edu.startDate} - {edu.endDate || 'Present'}
                      {edu.gpa && ` • GPA: ${edu.gpa}`}
                    </p>
                  </div>
                  {edu.achievements && edu.achievements.length > 0 && (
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

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">Projects</h2>
            <div className="grid grid-cols-1 gap-6">
              {projects.map((project, index) => (
                <div key={index} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between">
                    <div>
                      <h3 className="font-semibold">{project.name}</h3>
                      {project.role && (
                        <p className="text-sm">Role: {project.role}</p>
                      )}
                    </div>
                    {project.date && (
                      <p className="text-xs text-gray-500 sm:text-right">{project.date}</p>
                    )}
                  </div>
                  <p className="text-sm mt-1">{project.description}</p>
                  {project.technologies && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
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
  );
};

ProfessionalTemplate.propTypes = {
  resumeData: PropTypes.shape({
    personalInfo: PropTypes.shape({
      name: PropTypes.string,
      role: PropTypes.string,
      summary: PropTypes.string,
      professionalSummary: PropTypes.string,
      email: PropTypes.string,
      phone: PropTypes.string,
      location: PropTypes.string,
      linkedin: PropTypes.string,
      github: PropTypes.string,
      portfolio: PropTypes.string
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
        date: PropTypes.string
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
    sidebarBg: PropTypes.string,
    sidebarText: PropTypes.string
  })
};

ProfessionalTemplate.defaultProps = {
  resumeData: {},
  theme: {
    backgroundColor: 'white',
    textColor: 'gray-800',
    accentColor: 'blue-600',
    sidebarBg: 'gray-100',
    sidebarText: 'gray-900'
  }
};

export default ProfessionalTemplate;