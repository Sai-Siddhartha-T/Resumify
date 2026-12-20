// src/components/Templates/UniversalTemplate.jsx
import React from "react";

/**
 * Universal Resume Template
 * - Single source of truth
 * - Layout & style driven
 * - AI ready
 */
const UniversalTemplate = ({
  resumeData = {},
  customization = {},
  enabledSections = {
    summary: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
  },
}) => {
  /* ---------------- SAFE DATA ---------------- */
  const {
    personalInfo = {},
    summary = "",
    skills = [],
    experience = [],
    projects = [],
    education = [],
  } = resumeData;

  const {
    name = "Your Name",
    role = "Professional Title",
    email = "",
    phone = "",
    location = "",
    linkedin = "",
    github = "",
  } = personalInfo;

  /* ---------------- THEME ---------------- */
  const {
    font = "Inter, system-ui, sans-serif",
    background = "#ffffff",
    color = "#111827",
    accent = "#2563eb",
    border = "#e5e7eb",
    muted = "#6b7280",
  } = customization;

  /* ---------------- HELPERS ---------------- */
  const safeArray = (value) => (Array.isArray(value) ? value : []);

  /* ---------------- UI ---------------- */
  return (
    <div
      className="min-h-screen p-6 md:p-10"
      style={{ fontFamily: font, backgroundColor: background, color }}
    >
      {/* ================= HEADER ================= */}
      <header className="border-b pb-4 mb-6" style={{ borderColor: border }}>
        <h1 className="text-2xl font-bold">{name}</h1>
        {role && <p className="text-sm">{role}</p>}

        <div className="flex flex-wrap gap-x-4 text-xs mt-2" style={{ color: muted }}>
          {email && <span>{email}</span>}
          {phone && <span>{phone}</span>}
          {location && <span>{location}</span>}
          {linkedin && <span>{linkedin}</span>}
          {github && <span>{github}</span>}
        </div>
      </header>

      {/* ================= SUMMARY ================= */}
      {enabledSections.summary && summary && (
        <section className="mb-6">
          <SectionTitle title="Summary" border={border} />
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* ================= SKILLS ================= */}
      {enabledSections.skills && safeArray(skills).length > 0 && (
        <section className="mb-6">
          <SectionTitle title="Skills" border={border} />
          <div className="flex flex-wrap gap-2 text-xs">
            {safeArray(skills).map((skill, i) => (
              <span
                key={i}
                className="px-2 py-[2px] border rounded"
                style={{ borderColor: border }}
              >
                {typeof skill === "string" ? skill : skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ================= EXPERIENCE ================= */}
      {enabledSections.experience && safeArray(experience).length > 0 && (
        <section className="mb-6">
          <SectionTitle title="Experience" border={border} />

          {safeArray(experience).map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between text-sm font-medium">
                <span>
                  {exp.title} {exp.company && `· ${exp.company}`}
                </span>
                <span className="text-xs" style={{ color: muted }}>
                  {exp.startDate} – {exp.endDate || "Present"}
                </span>
              </div>

              {safeArray(exp.responsibilities).length > 0 && (
                <ul className="list-disc ml-4 mt-1 text-sm space-y-[2px]">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j}>{r}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ================= PROJECTS ================= */}
      {enabledSections.projects && safeArray(projects).length > 0 && (
        <section className="mb-6">
          <SectionTitle title="Projects" border={border} />

          {safeArray(projects).map((p, i) => (
            <div key={i} className="mb-3">
              <p className="text-sm font-medium">{p.name}</p>
              <p className="text-sm">{p.description}</p>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline"
                  style={{ color: accent }}
                >
                  {p.link}
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ================= EDUCATION ================= */}
      {enabledSections.education && safeArray(education).length > 0 && (
        <section>
          <SectionTitle title="Education" border={border} />

          {safeArray(education).map((edu, i) => (
            <div key={i} className="mb-2 text-sm">
              <div className="flex justify-between">
                <span>
                  {edu.degree} — {edu.institution}
                </span>
                <span className="text-xs" style={{ color: muted }}>
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

/* ================= SMALL REUSABLE COMPONENT ================= */
const SectionTitle = ({ title, border }) => (
  <h2
    className="text-sm font-semibold mb-2 border-b uppercase tracking-wide"
    style={{ borderColor: border }}
  >
    {title}
  </h2>
);

export default UniversalTemplate;
