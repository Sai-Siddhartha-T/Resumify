import React from "react";

const CreativeTemplate = ({ resumeData = {}, theme = {} }) => {
  const {
    name = "",
    email = "",
    phone = "",
    address = "",
    summary = "",
    education = [],
    experience = [],
    skills = [],
    projects = [],
  } = resumeData;

  const {
    font = "cursive",
    backgroundColor = "linear-gradient(to bottom right, #fce7f3, #ddd6fe)",
    color = "#1f2937",
  } = theme;

  return (
    <div
      className="p-8 rounded-xl shadow-2xl max-w-5xl mx-auto my-6"
      style={{
        fontFamily: font,
        background: backgroundColor,
        color: color,
      }}
    >
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-purple-800">{name}</h1>
        {summary && <p className="text-xl italic mt-2">{summary}</p>}
      </header>

      {/* Contact */}
      {(email || phone || address) && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b border-purple-500 pb-1 mb-3">
            Contact
          </h2>
          <div className="space-y-1">
            {email && <p><strong>Email:</strong> {email}</p>}
            {phone && <p><strong>Phone:</strong> {phone}</p>}
            {address && <p><strong>Address:</strong> {address}</p>}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b border-purple-500 pb-1 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu, index) => (
              <div key={index}>
                <p className="font-bold">
                  {edu.degree} - {edu.institution}
                </p>
                <p className="text-sm italic">{edu.year}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b border-purple-500 pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp, index) => (
              <div key={index}>
                <p className="font-bold">
                  {exp.position} at {exp.company}
                </p>
                <p className="text-sm italic">{exp.duration}</p>
                {Array.isArray(exp.description) ? (
                  <ul className="list-disc list-inside ml-4">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b border-purple-500 pb-1 mb-3">
            Skills
          </h2>
          <ul className="list-disc list-inside grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-1">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold border-b border-purple-500 pb-1 mb-3">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div key={index}>
                <p className="font-bold">{project.name}</p>
                {project.link && (
                  <p className="text-sm text-blue-600 underline">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.link}
                    </a>
                  </p>
                )}
                {Array.isArray(project.description) ? (
                  <ul className="list-disc list-inside ml-4">
                    {project.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{project.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CreativeTemplate;
