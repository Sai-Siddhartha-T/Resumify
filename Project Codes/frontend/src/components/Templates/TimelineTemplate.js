import React from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';

const TimelineTemplate = ({ 
  resumeData, 
  theme, 
  config = {}, 
  onEdit, 
  isEditable = false 
}) => {
  const { 
    personalInfo = {}, 
    education = [], 
    experience = [], 
    skills = [], 
    projects = [], 
    certifications = [],
    languages = [],
    socialLinks = {}
  } = resumeData || {};

  const {
    showIcons = true,
    showSkillLevels = true,
    compactMode = false,
    showWatermark = true
  } = config;

  // Theme-based styling
  const themeStyles = {
    light: {
      backgroundColor: 'bg-gray-50',
      textColor: 'text-gray-800',
      accentColor: 'text-blue-600',
      skillBg: 'bg-blue-100',
      timelineDot: 'bg-blue-600'
    },
    dark: {
      backgroundColor: 'bg-gray-900',
      textColor: 'text-gray-100',
      accentColor: 'text-blue-400',
      skillBg: 'bg-blue-900',
      timelineDot: 'bg-blue-400'
    },
    professional: {
      backgroundColor: 'bg-white',
      textColor: 'text-gray-700',
      accentColor: 'text-indigo-600',
      skillBg: 'bg-indigo-100',
      timelineDot: 'bg-indigo-600'
    }
  };

  const currentTheme = themeStyles[theme] || themeStyles.light;

  // Skill level visualization
  const renderSkillLevel = (level) => {
    const levels = [1, 2, 3, 4, 5];
    return (
      <div className="flex items-center ml-2">
        {levels.map((l) => (
          <div 
            key={l} 
            className={`w-2 h-2 mx-px rounded-full ${l <= level ? currentTheme.skillBg : 'bg-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  // Date formatting
  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const options = { year: 'numeric', month: 'short' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Social icon mapping
  const socialIcons = {
    github: faGithub,
    linkedin: faLinkedin,
    twitter: faTwitter
  };

  return (
    <div 
      className={`min-h-screen px-6 md:px-12 py-10 ${currentTheme.backgroundColor} ${currentTheme.textColor} font-sans transition-colors duration-300`}
      style={{ maxWidth: '800px', margin: '0 auto' }}
    >      
      {/* Watermark */}
      {showWatermark && (
        <div className="fixed bottom-4 right-4 text-xs opacity-30">
          Generated with Advanced Resume Builder
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-10 relative">
        {isEditable && (
          <button 
            onClick={() => onEdit('personalInfo')}
            className="absolute top-0 right-0 text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition"
          >
            Edit
          </button>
        )}
        
        <h1 className="text-4xl font-bold mb-1">{personalInfo?.name}</h1>
        <p className={`text-lg ${currentTheme.accentColor} mb-3`}>{personalInfo?.role}</p>
        
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
          {personalInfo?.email && (
            <div className="flex items-center">
              {showIcons && <FontAwesomeIcon icon={faEnvelope} className="mr-2" />}
              <span>{personalInfo.email}</span>
            </div>
          )}
          
          {personalInfo?.phone && (
            <div className="flex items-center">
              {showIcons && <FontAwesomeIcon icon={faPhone} className="mr-2" />}
              <span>{personalInfo.phone}</span>
            </div>
          )}
          
          {personalInfo?.location && (
            <div className="flex items-center">
              {showIcons && <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" />}
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>

        {/* Social Links */}
        {Object.keys(socialLinks).length > 0 && (
          <div className="flex justify-center mt-3 space-x-4">
            {Object.entries(socialLinks).map(([platform, url]) => (
              <a 
                key={platform} 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`hover:${currentTheme.accentColor} transition-colors`}
              >
                <FontAwesomeIcon icon={socialIcons[platform]} size="lg" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {personalInfo?.summary && (
        <section className="mb-8">
          <h2 className={`text-xl font-semibold mb-2 ${currentTheme.accentColor} border-b pb-1`}>
            Summary
          </h2>
          <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Timeline */}
      <div className="border-l-4 border-blue-600 pl-6 space-y-8 relative">
        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className={`text-xl font-semibold mb-4 -ml-6 ${currentTheme.accentColor} sticky top-0 ${currentTheme.backgroundColor} py-2 z-10 border-b`}>
              Professional Experience
            </h2>
            {experience.map((exp, i) => (
              <div key={`exp-${i}`} className="relative mb-6 group">
                {isEditable && (
                  <button 
                    onClick={() => onEdit('experience', i)}
                    className="absolute -left-8 top-0 opacity-0 group-hover:opacity-100 text-xs bg-blue-500 text-white px-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}
                <div className={`absolute -left-3.5 top-1 w-5 h-5 ${currentTheme.timelineDot} rounded-full border-2 ${currentTheme.backgroundColor}`}></div>
                <div className={`p-4 rounded-lg ${compactMode ? '' : 'bg-opacity-20'} ${currentTheme.skillBg} transition-all hover:shadow-md`}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <h3 className="font-bold text-lg">{exp.title}</h3>
                    <div className="flex items-baseline">
                      <p className="font-medium">{exp.company}</p>
                      {exp.location && (
                        <span className="text-xs ml-2">({exp.location})</span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">
                    {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                  </p>
                  {exp.description && (
                    <p className="text-sm mb-2">{exp.description}</p>
                  )}
                  {exp.responsibilities?.length > 0 && (
                    <ul className="list-disc list-inside text-sm space-y-1">
                      {exp.responsibilities.map((point, j) => (
                        <li key={j}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {exp.technologies?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {exp.technologies.map((tech, k) => (
                        <span key={k} className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className={`text-xl font-semibold mb-4 -ml-6 ${currentTheme.accentColor} sticky top-0 ${currentTheme.backgroundColor} py-2 z-10 border-b`}>
              Education
            </h2>
            {education.map((edu, i) => (
              <div key={`edu-${i}`} className="relative mb-6 group">
                {isEditable && (
                  <button 
                    onClick={() => onEdit('education', i)}
                    className="absolute -left-8 top-0 opacity-0 group-hover:opacity-100 text-xs bg-blue-500 text-white px-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}
                <div className={`absolute -left-3.5 top-1 w-5 h-5 bg-green-600 rounded-full border-2 ${currentTheme.backgroundColor}`}></div>
                <div className="p-4 rounded-lg hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:justify-between">
                    <h3 className="font-bold text-lg">{edu.degree}</h3>
                    <p className="font-medium">{edu.institution}</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </p>
                  {edu.gpa && (
                    <p className="text-sm">GPA: {edu.gpa}</p>
                  )}
                  {edu.achievements?.length > 0 && (
                    <ul className="list-disc list-inside text-sm mt-1">
                      {edu.achievements.map((ach, j) => (
                        <li key={j}>{ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className={`text-xl font-semibold mb-4 -ml-6 ${currentTheme.accentColor} sticky top-0 ${currentTheme.backgroundColor} py-2 z-10 border-b`}>
              Projects
            </h2>
            {projects.map((proj, i) => (
              <div key={`proj-${i}`} className="relative mb-6 group">
                {isEditable && (
                  <button 
                    onClick={() => onEdit('projects', i)}
                    className="absolute -left-8 top-0 opacity-0 group-hover:opacity-100 text-xs bg-blue-500 text-white px-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}
                <div className={`absolute -left-3.5 top-1 w-5 h-5 bg-purple-600 rounded-full border-2 ${currentTheme.backgroundColor}`}></div>
                <div className="p-4 rounded-lg hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <h3 className="font-bold text-lg">{proj.name}</h3>
                    {proj.link && (
                      <a 
                        href={proj.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm flex items-center hover:underline"
                      >
                        {!compactMode && 'View Project '}
                        <FontAwesomeIcon icon={faExternalLinkAlt} className="ml-1" size="xs" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm mb-2">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {proj.technologies.map((tech, j) => (
                        <span key={j} className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            <h2 className={`text-xl font-semibold mb-4 -ml-6 ${currentTheme.accentColor} sticky top-0 ${currentTheme.backgroundColor} py-2 z-10 border-b`}>
              Certifications
            </h2>
            {certifications.map((cert, i) => (
              <div key={`cert-${i}`} className="relative mb-4 group">
                {isEditable && (
                  <button 
                    onClick={() => onEdit('certifications', i)}
                    className="absolute -left-8 top-0 opacity-0 group-hover:opacity-100 text-xs bg-blue-500 text-white px-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}
                <div className={`absolute -left-3.5 top-1 w-5 h-5 bg-yellow-500 rounded-full border-2 ${currentTheme.backgroundColor}`}></div>
                <div className="pl-4">
                  <h3 className="font-bold">{cert.name}</h3>
                  <p className="text-sm">{cert.issuer} • {formatDate(cert.date)}</p>
                  {cert.credentialId && (
                    <p className="text-xs text-gray-500">Credential ID: {cert.credentialId}</p>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Skills & Languages */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills */}
        <section>
          <h2 className={`text-xl font-semibold mb-4 ${currentTheme.accentColor} border-b pb-1`}>
            Skills
          </h2>
          <div className="space-y-3">
            {skills?.map((skill, i) => (
              <div key={i} className="flex items-center">
                <span className="font-medium min-w-[120px]">{skill.name}</span>
                {showSkillLevels && skill.level ? (
                  renderSkillLevel(skill.level)
                ) : (
                  <div className="flex flex-wrap gap-1 ml-2">
                    {skill.keywords?.map((kw, j) => (
                      <span 
                        key={j} 
                        className={`text-xs px-2 py-0.5 rounded-full ${currentTheme.skillBg}`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        {languages.length > 0 && (
          <section>
            <h2 className={`text-xl font-semibold mb-4 ${currentTheme.accentColor} border-b pb-1`}>
              Languages
            </h2>
            <div className="space-y-3">
              {languages.map((lang, i) => (
                <div key={i} className="flex items-center">
                  <span className="font-medium min-w-[120px]">{lang.language}</span>
                  <span className="text-sm text-gray-600">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

TimelineTemplate.propTypes = {
  resumeData: PropTypes.shape({
    personalInfo: PropTypes.shape({
      name: PropTypes.string,
      role: PropTypes.string,
      email: PropTypes.string,
      phone: PropTypes.string,
      location: PropTypes.string,
      summary: PropTypes.string,
    }),
    education: PropTypes.arrayOf(
      PropTypes.shape({
        degree: PropTypes.string,
        institution: PropTypes.string,
        startDate: PropTypes.string,
        endDate: PropTypes.string,
        gpa: PropTypes.string,
        achievements: PropTypes.arrayOf(PropTypes.string),
      })
    ),
    experience: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        company: PropTypes.string,
        location: PropTypes.string,
        startDate: PropTypes.string,
        endDate: PropTypes.string,
        description: PropTypes.string,
        responsibilities: PropTypes.arrayOf(PropTypes.string),
        technologies: PropTypes.arrayOf(PropTypes.string),
      })
    ),
    skills: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        level: PropTypes.number,
        keywords: PropTypes.arrayOf(PropTypes.string),
      })
    ),
    projects: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        description: PropTypes.string,
        link: PropTypes.string,
        technologies: PropTypes.arrayOf(PropTypes.string),
      })
    ),
    certifications: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        issuer: PropTypes.string,
        date: PropTypes.string,
        credentialId: PropTypes.string,
      })
    ),
    languages: PropTypes.arrayOf(
      PropTypes.shape({
        language: PropTypes.string,
        proficiency: PropTypes.string,
      })
    ),
    socialLinks: PropTypes.object,
  }),
  theme: PropTypes.oneOf(['light', 'dark', 'professional']),
  config: PropTypes.shape({
    showIcons: PropTypes.bool,
    showSkillLevels: PropTypes.bool,
    compactMode: PropTypes.bool,
    showWatermark: PropTypes.bool,
  }),
  onEdit: PropTypes.func,
  isEditable: PropTypes.bool,
};

TimelineTemplate.defaultProps = {
  resumeData: {},
  theme: 'light',
  config: {},
  isEditable: false,
};

export default TimelineTemplate;