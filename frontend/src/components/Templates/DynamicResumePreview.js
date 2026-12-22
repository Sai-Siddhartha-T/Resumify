import React from "react";

const SectionHeading = ({ title, color, style = "underline" }) => {
  if (style === "banner") {
    return (
      <h2
        className="mb-2 rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white"
        style={{ backgroundColor: color }}
      >
        {title}
      </h2>
    );
  }
  if (style === "border-left") {
    return (
      <h2
        className="mb-2 border-l-4 pl-2 text-xs font-bold uppercase tracking-wider"
        style={{ borderColor: color, color }}
      >
        {title}
      </h2>
    );
  }
  return (
    <h2
      className="mb-2 border-b pb-1 text-xs font-bold uppercase tracking-wider"
      style={{ borderColor: `${color}40`, color }}
    >
      {title}
    </h2>
  );
};

const ContactLine = ({ contact = {}, centered = false, light = false }) => {
  const items = [
    contact.email,
    contact.phone,
    contact.location,
    contact.linkedin,
    contact.github,
    contact.portfolio,
  ].filter(Boolean);
  if (!items.length) return null;
  return (
    <div
      className={`flex flex-wrap gap-x-3 gap-y-1 text-xs ${
        centered ? "justify-center" : ""
      } ${light ? "text-white/90" : "text-slate-600"}`}
    >
      {items.map((item, idx) => (
        <span key={idx}>{item}</span>
      ))}
    </div>
  );
};

const ExperienceBlock = ({ items = [], color, headingStyle, timeline = false }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Experience" color={color} style={headingStyle} />
      <div className={timeline ? "space-y-3 border-l-2 pl-4" : "space-y-3"} style={timeline ? { borderColor: `${color}55` } : undefined}>
        {items.map((exp, i) => (
          <div key={i} className={timeline ? "relative" : ""}>
            {timeline && (
              <span
                className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white"
                style={{ backgroundColor: color }}
              />
            )}
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{exp.role}</h3>
              <span className="shrink-0 text-[11px] font-medium text-slate-500">
                {exp.period}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-600">{exp.company}</p>
            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProjectsBlock = ({ items = [], color, headingStyle, card = false }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Projects" color={color} style={headingStyle} />
      <div className={card ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : "space-y-2.5"}>
        {items.map((p, i) => (
          <div
            key={i}
            className={card ? "rounded-lg border border-slate-200 bg-slate-50/70 p-2.5" : ""}
          >
            <h3 className="text-sm font-bold text-slate-900">
              {p.title}{" "}
              {p.tech && (
                <span className="text-xs font-normal text-slate-500">
                  — {p.tech}
                </span>
              )}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

const EducationBlock = ({ items = [], color, headingStyle }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Education" color={color} style={headingStyle} />
      <div className="space-y-2">
        {items.map((edu, i) => (
          <div key={i}>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
              <span className="text-[11px] text-slate-500">{edu.period}</span>
            </div>
            <p className="text-xs font-medium text-slate-600">{edu.school}</p>
            {edu.details && (
              <p className="text-[11px] text-slate-500">{edu.details}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const SkillsBlock = ({ skills = [], color, headingStyle, light = false }) => {
  if (!skills.length) return null;
  return (
    <section>
      {light ? (
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
          Skills
        </h2>
      ) : (
        <SectionHeading title="Skills" color={color} style={headingStyle} />
      )}
      <div className="flex flex-wrap gap-1.5">
        {skills.map((s, i) => (
          <span
            key={i}
            className={
              light
                ? "rounded bg-white/20 px-2 py-0.5 text-[11px] font-medium text-white"
                : "rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-800"
            }
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
};

const CertsBlock = ({ items = [], color, headingStyle, light = false }) => {
  if (!items.length) return null;
  return (
    <section>
      {light ? (
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
          Certifications
        </h2>
      ) : (
        <SectionHeading title="Certifications" color={color} style={headingStyle} />
      )}
      <ul className={`space-y-1 text-xs ${light ? "text-white/90" : "text-slate-700"}`}>
        {items.map((c, i) => (
          <li key={i}>
            <strong>{c.name}</strong>
            {c.issuer ? ` — ${c.issuer}` : ""}
            {c.year ? ` (${c.year})` : ""}
          </li>
        ))}
      </ul>
    </section>
  );
};

const DynamicResumePreview = ({ resume, templateConfig, color, font }) => {
  const layout = templateConfig?.layout || "single";
  const headerStyle = templateConfig?.headerStyle || "left";
  const spacing = templateConfig?.spacing || "balanced";
  const accent = color || templateConfig?.accent || "#2563eb";
  const fontFamily = font || templateConfig?.font || "'Inter', sans-serif";

  const gapClass =
    spacing === "compact"
      ? "space-y-3"
      : spacing === "relaxed"
      ? "space-y-6"
      : "space-y-4";

  const padClass =
    spacing === "compact" ? "p-6" : spacing === "relaxed" ? "p-10" : "p-8";

  const headingStyle =
    headerStyle === "banner"
      ? "banner"
      : headerStyle === "border-left"
      ? "border-left"
      : "underline";

  // 1. SIDEBAR LEFT / SIDEBAR RIGHT LAYOUTS
  if (layout === "sidebar-left" || layout === "sidebar-right") {
    return (
      <div
        className={`w-full max-w-[820px] overflow-hidden rounded-xl bg-white shadow-xl print:max-w-none print:rounded-none print:shadow-none ${
          layout === "sidebar-right" ? "md:flex-row-reverse" : "md:flex-row"
        } flex flex-col`}
        style={{ fontFamily }}
      >
        <aside
          className="w-full space-y-5 p-6 text-white md:w-1/3"
          style={{ backgroundColor: accent }}
        >
          <div>
            <h1 className="text-2xl font-extrabold leading-tight">
              {resume.name || "Your Name"}
            </h1>
            <p className="mt-1 text-sm font-medium text-white/85">
              {resume.title || "Professional Title"}
            </p>
          </div>
          <div className="space-y-1 border-t border-white/20 pt-4 text-xs text-white/90">
            {resume.contact?.email && <p>{resume.contact.email}</p>}
            {resume.contact?.phone && <p>{resume.contact.phone}</p>}
            {resume.contact?.location && <p>{resume.contact.location}</p>}
            {resume.contact?.linkedin && <p>{resume.contact.linkedin}</p>}
            {resume.contact?.github && <p>{resume.contact.github}</p>}
            {resume.contact?.portfolio && <p>{resume.contact.portfolio}</p>}
          </div>
          <SkillsBlock skills={resume.skills} color={accent} light />
          <CertsBlock items={resume.certifications} color={accent} light />
        </aside>

        <div className={`flex-1 ${padClass} ${gapClass}`}>
          {resume.summary && (
            <section>
              <SectionHeading title="Profile" color={accent} style={headingStyle} />
              <p className="text-xs leading-relaxed text-slate-700">
                {resume.summary}
              </p>
            </section>
          )}
          <ExperienceBlock
            items={resume.experience}
            color={accent}
            headingStyle={headingStyle}
          />
          <ProjectsBlock
            items={resume.projects}
            color={accent}
            headingStyle={headingStyle}
          />
          <EducationBlock
            items={resume.education}
            color={accent}
            headingStyle={headingStyle}
          />
        </div>
      </div>
    );
  }

  // 2. BANNER TOP LAYOUT
  if (layout === "banner") {
    return (
      <div
        className="w-full max-w-[820px] overflow-hidden rounded-xl bg-white shadow-xl print:max-w-none print:rounded-none print:shadow-none"
        style={{ fontFamily }}
      >
        <header className="px-8 py-6 text-white" style={{ backgroundColor: accent }}>
          <h1 className="text-3xl font-extrabold tracking-tight">
            {resume.name || "Your Name"}
          </h1>
          <p className="mt-1 text-sm font-medium text-white/90">
            {resume.title || "Professional Title"}
          </p>
          <div className="mt-3">
            <ContactLine contact={resume.contact} light />
          </div>
        </header>
        <div className={`${padClass} ${gapClass}`}>
          {resume.summary && (
            <section>
              <SectionHeading title="Summary" color={accent} style={headingStyle} />
              <p className="text-xs leading-relaxed text-slate-700">{resume.summary}</p>
            </section>
          )}
          <ExperienceBlock items={resume.experience} color={accent} headingStyle={headingStyle} />
          <ProjectsBlock items={resume.projects} color={accent} headingStyle={headingStyle} />
          <EducationBlock items={resume.education} color={accent} headingStyle={headingStyle} />
          <SkillsBlock skills={resume.skills} color={accent} headingStyle={headingStyle} />
          <CertsBlock items={resume.certifications} color={accent} headingStyle={headingStyle} />
        </div>
      </div>
    );
  }

  // 3. SINGLE, SPLIT-HEADER, TIMELINE, CARD, COMPACT, ACADEMIC
  const isCentered = headerStyle === "center" || layout === "academic";
  const isSplit = headerStyle === "split" || layout === "split-header";

  return (
    <div
      className={`w-full max-w-[820px] rounded-xl bg-white shadow-xl print:max-w-none print:rounded-none print:shadow-none ${padClass} ${gapClass}`}
      style={{ fontFamily }}
    >
      <header
        className={`pb-4 ${
          layout === "academic"
            ? "border-b-2 border-slate-900 text-center"
            : headerStyle === "border-left"
            ? "border-l-4 pl-4"
            : isCentered
            ? "border-b text-center"
            : "border-b-2"
        }`}
        style={{
          borderColor: layout === "academic" ? "#0f172a" : accent,
        }}
      >
        <div className={isSplit ? "flex flex-wrap items-end justify-between gap-2" : ""}>
          <div>
            <h1
              className="text-3xl font-extrabold tracking-tight"
              style={{ color: layout === "academic" ? "#0f172a" : accent }}
            >
              {resume.name || "Your Name"}
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-slate-600">
              {resume.title || "Professional Title"}
            </p>
          </div>
          {isSplit && <ContactLine contact={resume.contact} />}
        </div>
        {!isSplit && (
          <div className="mt-2">
            <ContactLine contact={resume.contact} centered={isCentered} />
          </div>
        )}
      </header>

      {resume.summary && (
        <section>
          <SectionHeading title="Summary" color={accent} style={headingStyle} />
          <p className="text-xs leading-relaxed text-slate-700">{resume.summary}</p>
        </section>
      )}

      <ExperienceBlock
        items={resume.experience}
        color={accent}
        headingStyle={headingStyle}
        timeline={layout === "timeline"}
      />
      <ProjectsBlock
        items={resume.projects}
        color={accent}
        headingStyle={headingStyle}
        card={layout === "card"}
      />
      <EducationBlock items={resume.education} color={accent} headingStyle={headingStyle} />
      <SkillsBlock skills={resume.skills} color={accent} headingStyle={headingStyle} />
      <CertsBlock items={resume.certifications} color={accent} headingStyle={headingStyle} />
    </div>
  );
};

export default DynamicResumePreview;
