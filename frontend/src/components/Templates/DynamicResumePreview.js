import React from "react";
import { Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award, Code2, Trophy } from "lucide-react";

const getInitials = (name = "YN") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("") || "YN";

const parseBullets = (text = "") =>
  String(text)
    .split(/\r?\n/)
    .map((l) => l.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);

const SectionHeading = ({ title, color, style = "hairline", icon: Icon }) => {
  if (style === "banner") {
    return (
      <h2
        className="mb-2.5 flex items-center gap-1.5 rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
        style={{ backgroundColor: color }}
      >
        {Icon && <Icon className="h-3 w-3 opacity-90" />}
        {title}
      </h2>
    );
  }
  if (style === "border-left") {
    return (
      <h2
        className="mb-2.5 border-l-[3px] pl-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900"
        style={{ borderColor: color }}
      >
        {title}
      </h2>
    );
  }
  if (style === "node") {
    return (
      <h2 className="mb-3 flex items-center gap-2 border-b border-slate-300 pb-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-slate-900">
        <span
          className="inline-flex h-5 w-5 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: color }}
        >
          {Icon ? <Icon className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-white" />}
        </span>
        {title}
      </h2>
    );
  }
  // Default ultra-crisp hairline rule (Harvard / ATS Minimal benchmark)
  return (
    <h2
      className="mb-2 border-b pb-1 text-[10.5px] font-bold uppercase tracking-[0.14em]"
      style={{ borderColor: "#cbd5e1", color }}
    >
      {title}
    </h2>
  );
};

const ContactLine = ({ contact = {}, centered = false, light = false, separator = " • " }) => {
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
      className={`flex flex-wrap items-center gap-y-1 text-[11px] ${
        centered ? "justify-center" : ""
      } ${light ? "text-white/90" : "text-slate-600"}`}
    >
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center">
          {idx > 0 && <span className="mx-1.5 opacity-50">{separator.trim()}</span>}
          {item}
        </span>
      ))}
    </div>
  );
};

const BulletList = ({ text }) => {
  const bullets = parseBullets(text);
  if (!bullets.length) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] leading-relaxed text-slate-700">
      {bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  );
};

const ExperienceBlock = ({ items = [], color, headingStyle, timeline = false, academic = false }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Professional Experience" color={color} style={headingStyle} icon={Briefcase} />
      {academic ? (
        <div className="space-y-3">
          {items.map((exp, i) => (
            <div key={i} className="grid grid-cols-1 gap-1 sm:grid-cols-4 sm:gap-4">
              <div className="text-[11px] font-medium text-slate-700">{exp.period}</div>
              <div className="sm:col-span-3">
                <p className="text-[12.5px] font-bold text-slate-900">{exp.role}</p>
                <p className="text-[11.5px] italic text-slate-700">{exp.company}</p>
                <BulletList text={exp.description} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className={timeline ? "space-y-3.5 border-l-2 pl-4" : "space-y-3.5"}
          style={timeline ? { borderColor: `${color}45` } : undefined}
        >
          {items.map((exp, i) => (
            <div key={i} className={timeline ? "relative" : ""}>
              {timeline && (
                <span
                  className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                />
              )}
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[12.5px] font-bold text-slate-900">{exp.company || exp.role}</h3>
                <span className="shrink-0 text-[11px] font-semibold text-slate-600">{exp.period}</span>
              </div>
              {exp.company && exp.role && (
                <p className="text-[11.5px] italic text-slate-700">{exp.role}</p>
              )}
              <BulletList text={exp.description} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const EducationBlock = ({ items = [], color, headingStyle, academic = false }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Education" color={color} style={headingStyle} icon={GraduationCap} />
      {academic ? (
        <div className="space-y-3">
          {items.map((edu, i) => (
            <div key={i} className="grid grid-cols-1 gap-1 sm:grid-cols-4 sm:gap-4">
              <div className="text-[11px] font-medium text-slate-700">{edu.period}</div>
              <div className="sm:col-span-3">
                <p className="text-[12.5px] font-bold text-slate-900">{edu.degree}</p>
                <p className="text-[11.5px] text-slate-800">{edu.school}</p>
                {edu.details && <p className="text-[11px] italic text-slate-600">{edu.details}</p>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((edu, i) => (
            <div key={i}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[12.5px] font-bold text-slate-900">{edu.school || edu.degree}</h3>
                <span className="shrink-0 text-[11px] font-semibold text-slate-600">{edu.period}</span>
              </div>
              <p className="text-[11.5px] italic text-slate-700">
                {edu.degree}
                {edu.details ? ` — ${edu.details}` : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const ProjectsBlock = ({ items = [], color, headingStyle, card = false }) => {
  if (!items.length) return null;
  return (
    <section>
      <SectionHeading title="Projects" color={color} style={headingStyle} icon={Code2} />
      <div className={card ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : "space-y-2.5"}>
        {items.map((p, i) => (
          <div key={i} className={card ? "rounded-lg border border-slate-200 bg-slate-50/80 p-3" : ""}>
            <h3 className="text-[12.5px] font-bold text-slate-900">
              {p.title}{" "}
              {p.tech && (
                <span className="text-[11px] font-normal italic text-slate-500">
                  | {p.tech}
                </span>
              )}
            </h3>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-700">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

const SkillsBlock = ({ skills = [], color, headingStyle, light = false, bars = false }) => {
  if (!skills.length) return null;
  if (bars && light) {
    return (
      <section>
        <h2 className="mb-2.5 border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
          Expertise
        </h2>
        <div className="space-y-2">
          {skills.slice(0, 8).map((s, i) => {
            const pct = Math.max(62, 96 - i * 4);
            return (
              <div key={i}>
                <div className="mb-0.5 flex justify-between text-[10.5px] font-medium text-white/90">
                  <span>{s}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
  return (
    <section>
      {light ? (
        <h2 className="mb-2 border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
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
                ? "rounded bg-white/15 px-2 py-0.5 text-[10.5px] font-medium text-white"
                : "rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-800"
            }
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
};

const AchievementsBlock = ({ items = [], color, headingStyle }) => {
  const valid = items.filter((a) => (typeof a === "string" ? a.trim() : a?.title?.trim()));
  if (!valid.length) return null;
  return (
    <section>
      <SectionHeading title="Achievements & Hackathons" color={color} style={headingStyle} icon={Trophy} />
      <ul className="list-disc space-y-1 pl-4 text-[11.5px] text-slate-700">
        {valid.map((a, i) => (
          <li key={i}>{typeof a === "string" ? a : a.title}</li>
        ))}
      </ul>
    </section>
  );
};

const CertsBlock = ({ items = [], color, headingStyle, light = false }) => {
  if (!items.length) return null;
  return (
    <section>
      {light ? (
        <h2 className="mb-2 border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
          Certifications
        </h2>
      ) : (
        <SectionHeading title="Certifications" color={color} style={headingStyle} icon={Award} />
      )}
      <ul className={`space-y-1 text-[11px] ${light ? "text-white/90" : "text-slate-700"}`}>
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

const LanguagesBlock = ({ languages = [], color, headingStyle, light = false }) => {
  const valid = languages.filter(Boolean);
  if (!valid.length) return null;
  return (
    <section>
      {light ? (
        <h2 className="mb-2 border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
          Languages
        </h2>
      ) : (
        <SectionHeading title="Languages" color={color} style={headingStyle} />
      )}
      <p className={`text-[11px] ${light ? "text-white/90" : "text-slate-700"}`}>
        {valid.join(" • ")}
      </p>
    </section>
  );
};

const DynamicResumePreview = ({ resume = {}, templateConfig, color, font }) => {
  const layout = templateConfig?.layout || "single";
  const headerStyle = templateConfig?.headerStyle || "left";
  const spacing = templateConfig?.spacing || "balanced";
  const accent = color || templateConfig?.accent || "#0f172a";
  const fontFamily = font || templateConfig?.font || "'Inter', sans-serif";
  const isStudent = resume.mode === "student";

  const gapClass =
    spacing === "compact"
      ? "space-y-3.5"
      : spacing === "relaxed"
      ? "space-y-6"
      : "space-y-4.5";

  const padClass =
    spacing === "compact" ? "p-6" : spacing === "relaxed" ? "p-10" : "p-8";

  const headingStyle =
    headerStyle === "banner"
      ? "banner"
      : headerStyle === "border-left"
      ? "border-left"
      : layout === "sidebar-left" || layout === "sidebar-right"
      ? "node"
      : "hairline";

  const renderOrderedBody = (opts = {}) => {
    const { timeline = false, academic = false, card = false, omitSkills = false, omitCerts = false, omitLangs = false } = opts;
    const summaryEl = resume.summary ? (
      <section key="summary">
        <SectionHeading title="Profile" color={accent} style={headingStyle} />
        <p className="text-[11.5px] leading-relaxed text-slate-700">{resume.summary}</p>
      </section>
    ) : null;
    const expEl = <ExperienceBlock key="exp" items={resume.experience} color={accent} headingStyle={headingStyle} timeline={timeline} academic={academic} />;
    const eduEl = <EducationBlock key="edu" items={resume.education} color={accent} headingStyle={headingStyle} academic={academic} />;
    const projEl = <ProjectsBlock key="proj" items={resume.projects} color={accent} headingStyle={headingStyle} card={card} />;
    const skillsEl = omitSkills ? null : <SkillsBlock key="skills" skills={resume.skills} color={accent} headingStyle={headingStyle} />;
    const achieveEl = <AchievementsBlock key="achieve" items={resume.achievements} color={accent} headingStyle={headingStyle} />;
    const certsEl = omitCerts ? null : <CertsBlock key="certs" items={resume.certifications} color={accent} headingStyle={headingStyle} />;
    const langEl = omitLangs ? null : <LanguagesBlock key="langs" languages={resume.languages} color={accent} headingStyle={headingStyle} />;

    return isStudent
      ? [summaryEl, eduEl, projEl, skillsEl, expEl, achieveEl, certsEl, langEl]
      : [summaryEl, eduEl, expEl, projEl, skillsEl, achieveEl, certsEl, langEl];
  };

  /* ─────────────────────────────────────────────────────────────────────────
   * ARCHETYPE 2: HIGH-CONTRAST EXECUTIVE SIDEBAR (Top-Right Benchmark)
   * Photo/Monogram, Circular Contact Icons, Skill Proficiency Bars, Timeline Nodes
   * ───────────────────────────────────────────────────────────────────────── */
  if (layout === "sidebar-left" || layout === "sidebar-right") {
    const sidebarBg = accent === "#2563eb" ? "#0f172a" : accent;
    return (
      <div
        className={`flex w-full max-w-[820px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl print:max-w-none print:rounded-none print:shadow-none ${
          layout === "sidebar-right" ? "md:flex-row-reverse" : "md:flex-row"
        }`}
        style={{ fontFamily }}
      >
        <aside
          className="w-full space-y-6 p-6 text-white md:w-[32%]"
          style={{ backgroundColor: sidebarBg }}
        >
          {/* Photo / Monogram Frame */}
          <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-sm border-2 border-white/80 bg-white/10 shadow-inner">
            {resume.photoUrl ? (
              <img
                src={resume.photoUrl}
                alt={resume.name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-3xl font-extrabold tracking-widest text-white/95">
                {getInitials(resume.name)}
              </span>
            )}
          </div>

          {/* Contact with crisp circular icons */}
          <div className="space-y-2.5 text-[11px] text-white/90">
            <h2 className="border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
              Contact
            </h2>
            {resume.contact?.email && (
              <p className="flex items-center gap-2 break-all">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-slate-900">
                  <Mail className="h-3 w-3" />
                </span>
                {resume.contact.email}
              </p>
            )}
            {resume.contact?.phone && (
              <p className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-slate-900">
                  <Phone className="h-3 w-3" />
                </span>
                {resume.contact.phone}
              </p>
            )}
            {resume.contact?.location && (
              <p className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-slate-900">
                  <MapPin className="h-3 w-3" />
                </span>
                {resume.contact.location}
              </p>
            )}
            {(resume.contact?.portfolio || resume.contact?.linkedin) && (
              <p className="flex items-center gap-2 break-all">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-slate-900">
                  <Globe className="h-3 w-3" />
                </span>
                {resume.contact.portfolio || resume.contact.linkedin}
              </p>
            )}
          </div>

          <SkillsBlock skills={resume.skills} color={sidebarBg} light bars />
          <CertsBlock items={resume.certifications} color={sidebarBg} light />
          <LanguagesBlock languages={resume.languages} color={sidebarBg} light />
        </aside>

        <div className={`flex-1 ${padClass} ${gapClass}`}>
          <header className="border-b-2 border-slate-900 pb-3">
            <h1 className="text-3xl font-black uppercase tracking-tight text-slate-900">
              {resume.name || "Your Name"}
            </h1>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              {resume.title || "Professional Title"}
            </p>
          </header>
          {renderOrderedBody({ timeline: true, omitSkills: true, omitCerts: true, omitLangs: true })}
        </div>
      </div>
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * ARCHETYPE 3: EDITORIAL EXECUTIVE MAGAZINE (Bottom-Left Benchmark)
   * Warm cream header, gold eyebrow, Playfair Display serif, bold impact headline
   * ───────────────────────────────────────────────────────────────────────── */
  if (layout === "banner") {
    return (
      <div
        className="w-full max-w-[820px] overflow-hidden rounded-xl bg-white shadow-2xl print:max-w-none print:rounded-none print:shadow-none"
        style={{ fontFamily }}
      >
        <header
          className="flex flex-col items-start justify-between gap-6 border-b px-8 py-8 sm:flex-row sm:items-center"
          style={{ backgroundColor: "#faf6f0", borderColor: "#e6dfd3" }}
        >
          <div className="max-w-lg">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.26em]"
              style={{ color: "#b48a3c" }}
            >
              {isStudent ? "Emerging Talent Profile" : "Executive Profile"}
            </p>
            <h1
              className="mt-2 text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl"
              style={{ color: accent, fontFamily: "'Playfair Display', 'Merriweather', serif" }}
            >
              {resume.name || "Your Name"}
            </h1>
            <div className="my-3 h-[1.5px] w-28" style={{ backgroundColor: "#b48a3c" }} />
            <p
              className="text-sm font-extrabold uppercase tracking-[0.06em]"
              style={{ color: accent }}
            >
              {resume.title || "Driving Measurable Impact & Growth"}
            </p>
            <div className="mt-3">
              <ContactLine contact={resume.contact} />
            </div>
          </div>
          {resume.photoUrl ? (
            <img
              src={resume.photoUrl}
              alt={resume.name || "Portrait"}
              className="h-32 w-32 shrink-0 rounded-full border-4 border-white object-cover shadow-md"
            />
          ) : null}
        </header>

        <div className={`${padClass} ${gapClass}`}>
          {renderOrderedBody({})}
        </div>
      </div>
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * ARCHETYPE 4: ACADEMIC / RESEARCH CV (Bottom-Right Benchmark)
   * Centered classic serif header, thin black rule, two-column hanging dates
   * ───────────────────────────────────────────────────────────────────────── */
  if (layout === "academic") {
    return (
      <div
        className={`w-full max-w-[820px] rounded-xl bg-white shadow-2xl print:max-w-none print:rounded-none print:shadow-none ${padClass} ${gapClass}`}
        style={{ fontFamily: "'Merriweather', 'Lora', Georgia, serif" }}
      >
        <header className="pb-4 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            {resume.name || "Your Name"}
          </h1>
          <p className="mt-0.5 text-[12.5px] text-slate-800">
            {resume.title || "Your Lab / Title"}
          </p>
          {resume.contact?.location && (
            <p className="text-[12px] text-slate-700">{resume.contact.location}</p>
          )}
          <p className="text-[11.5px] italic text-slate-700">
            {[resume.contact?.email, resume.contact?.phone, resume.contact?.linkedin]
              .filter(Boolean)
              .join(" • ")}
          </p>
        </header>

        <div className={gapClass}>
          {renderOrderedBody({ academic: true })}
        </div>
      </div>
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * ARCHETYPE 1: ULTRA-CLEAN MINIMALIST ATS (Top-Left Benchmark)
   * Also supports split-header, timeline, card, compact variants
   * ───────────────────────────────────────────────────────────────────────── */
  const isCentered = headerStyle === "center";
  const isSplit = headerStyle === "split" || layout === "split-header";

  return (
    <div
      className={`w-full max-w-[820px] rounded-xl bg-white shadow-2xl print:max-w-none print:rounded-none print:shadow-none ${padClass} ${gapClass}`}
      style={{ fontFamily }}
    >
      <header
        className={`pb-3 ${
          headerStyle === "border-left"
            ? "border-l-4 pl-4"
            : isCentered
            ? "text-center"
            : ""
        }`}
        style={{ borderColor: accent }}
      >
        <div className={isSplit ? "flex flex-wrap items-end justify-between gap-2" : ""}>
          <div>
            <h1
              className="text-3xl font-semibold tracking-tight"
              style={{ color: layout === "single" || layout === "compact" ? "#0f172a" : accent }}
            >
              {resume.name || "Full Name"}
            </h1>
            {resume.title && (
              <p className="mt-0.5 text-xs font-semibold text-slate-600">
                {resume.title}
              </p>
            )}
          </div>
          {isSplit && <ContactLine contact={resume.contact} />}
        </div>
        {!isSplit && (
          <div className="mt-1.5">
            <ContactLine contact={resume.contact} centered={isCentered} />
          </div>
        )}
      </header>

      <div className={gapClass}>
        {renderOrderedBody({
          timeline: layout === "timeline",
          card: layout === "card",
        })}
      </div>
    </div>
  );
};

export default DynamicResumePreview;
