import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Wrench,
  Award,
  Palette,
  Target,
  Plus,
  Trash2,
  Download,
  Save,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  FileJson,
  Upload,
  Mail,
} from "lucide-react";
import { analyzeATS, BULLET_ENHANCERS } from "../utils/atsAnalyzer";

const API_BASE = "http://localhost:5000/api";
const STORAGE_KEY = "resumify_draft_v2";

const DEFAULT_RESUME = {
  name: "Alex Morgan",
  title: "Senior Software Engineer",
  summary:
    "Product-minded Software Engineer with 5+ years of experience building scalable web applications, REST APIs, and intuitive user interfaces. Passionate about performance, clean architecture, and delivering measurable business impact.",
  contact: {
    email: "alex.morgan@email.com",
    phone: "+1 (555) 234-5678",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    portfolio: "alexmorgan.dev",
  },
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Acme Cloud Systems",
      period: "2023 – Present",
      description:
        "• Led redesign of core dashboard using React and TypeScript, improving load speed by 42%.\n• Architected microservices handling 120k+ daily API requests with 99.95% uptime.\n• Mentored 3 junior engineers and introduced automated testing pipelines.",
    },
    {
      role: "Software Engineer",
      company: "Nova Labs",
      period: "2021 – 2023",
      description:
        "• Built end-to-end customer onboarding workflow, increasing activation rate by 28%.\n• Optimized PostgreSQL queries and Redis caching, reducing infrastructure cost by 22%.",
    },
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      school: "University of California, Berkeley",
      period: "2017 – 2021",
      details: "GPA: 3.8/4.0 • Dean's Honors List",
    },
  ],
  projects: [
    {
      title: "Resumify Open Studio",
      tech: "React, Node.js, PostgreSQL, Prisma",
      description:
        "Built a full-stack resume builder with real-time ATS keyword matching and instant PDF export.",
    },
  ],
  skills: [
    "React",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "REST APIs",
    "Docker",
    "Git",
  ],
  certifications: [
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      year: "2024",
    },
  ],
};

const COLOR_PRESETS = [
  { name: "Royal Blue", value: "#2563eb" },
  { name: "Indigo", value: "#4f46e5" },
  { name: "Emerald", value: "#059669" },
  { name: "Slate", value: "#0f172a" },
  { name: "Purple", value: "#7c3aed" },
  { name: "Rose", value: "#e11d48" },
  { name: "Teal", value: "#0d9488" },
];

const FONT_OPTIONS = [
  { label: "Inter (Modern Sans)", value: "'Inter', sans-serif" },
  { label: "Poppins (Clean Geometric)", value: "'Poppins', sans-serif" },
  { label: "Roboto (Classic Sans)", value: "'Roboto', sans-serif" },
  { label: "Lora (Editorial Serif)", value: "'Lora', serif" },
  { label: "Merriweather (Executive Serif)", value: "'Merriweather', serif" },
];

const TABS = [
  { id: "basics", label: "Basics", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "certs", label: "Certs", icon: Award },
  { id: "design", label: "Design", icon: Palette },
  { id: "ats", label: "ATS Score", icon: Target },
];

const ResumeBuilder = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("basics");
  const [resumeTitle, setResumeTitle] = useState("My Software Engineer Resume");
  const [skillInput, setSkillInput] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const [template, setTemplate] = useState(
    location.state?.selectedTemplate ||
      localStorage.getItem("selectedTemplate") ||
      "modern"
  );

  const [customization, setCustomization] = useState({
    color: "#2563eb",
    font: "'Inter', sans-serif",
  });

  const [resume, setResume] = useState(() => {
    if (location.state?.resume?.content) {
      const c = location.state.resume.content;
      return typeof c === "string" ? JSON.parse(c) : c;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore parse error
    }
    return DEFAULT_RESUME;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // ignore storage quota errors
    }
  }, [resume]);

  useEffect(() => {
    localStorage.setItem("selectedTemplate", template);
  }, [template]);

  const ats = useMemo(
    () => analyzeATS(resume, jobDescription),
    [resume, jobDescription]
  );

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const updateField = (field, value) =>
    setResume((prev) => ({ ...prev, [field]: value }));

  const updateContact = (field, value) =>
    setResume((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));

  const updateArrayItem = (section, index, field, value) => {
    setResume((prev) => {
      const next = [...(prev[section] || [])];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, [section]: next };
    });
  };

  const addArrayItem = (section, emptyItem) => {
    setResume((prev) => ({
      ...prev,
      [section]: [...(prev[section] || []), emptyItem],
    }));
  };

  const removeArrayItem = (section, index) => {
    setResume((prev) => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== index),
    }));
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if ((resume.skills || []).includes(trimmed)) {
      setSkillInput("");
      return;
    }
    setResume((prev) => ({
      ...prev,
      skills: [...(prev.skills || []), trimmed],
    }));
    setSkillInput("");
  };

  const handleSaveToCloud = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Saved locally! Sign in to sync to cloud.", "info");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/resumes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: resumeTitle,
          content: resume,
          template,
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      showToast("Resume saved to your account!");
    } catch {
      showToast("Saved locally (backend offline).", "info");
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(resume.name || "resume").toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported JSON backup!");
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        setResume(parsed);
        showToast("Imported resume JSON successfully!");
      } catch {
        showToast("Invalid JSON file.", "error");
      }
    };
    reader.readAsText(file);
  };

  const scoreColor =
    ats.score >= 80
      ? "text-emerald-600"
      : ats.score >= 55
      ? "text-amber-600"
      : "text-rose-600";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Top Studio Bar (hidden on print) */}
      <header className="print:hidden sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>
            <input
              value={resumeTitle}
              onChange={(e) => setResumeTitle(e.target.value)}
              className="rounded-lg border border-transparent bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Live ATS Score Pill */}
            <button
              onClick={() => setActiveTab("ats")}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold hover:bg-slate-100"
            >
              <Target className="h-3.5 w-3.5 text-blue-600" />
              ATS Score: <span className={scoreColor}>{ats.score}/100</span>
            </button>

            <button
              onClick={() => navigate("/cover-letter", { state: { resume } })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Mail className="h-3.5 w-3.5" />
              Cover Letter
            </button>

            <button
              onClick={handleExportJSON}
              title="Export JSON backup"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FileJson className="h-3.5 w-3.5" />
            </button>

            <label
              title="Import JSON backup"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleImportJSON}
              />
            </label>

            <button
              onClick={handleSaveToCloud}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save"}
            </button>

            <button
              onClick={handleExportPDF}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="print:hidden fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
          {toast.msg}
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 p-4 lg:grid-cols-12">
        {/* LEFT EDITOR PANEL (hidden on print) */}
        <aside className="print:hidden flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
          {/* Section Tabs */}
          <div className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 p-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Tab Body */}
          <div className="max-h-[calc(100vh-170px)] space-y-4 overflow-y-auto p-5">
            {activeTab === "basics" && (
              <div className="space-y-3">
                <h2 className="text-base font-bold text-slate-900">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Full Name"
                    value={resume.name || ""}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Job Title (e.g. Senior Engineer)"
                    value={resume.title || ""}
                    onChange={(e) => updateField("title", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Email"
                    value={resume.contact?.email || ""}
                    onChange={(e) => updateContact("email", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Phone"
                    value={resume.contact?.phone || ""}
                    onChange={(e) => updateContact("phone", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Location (City, State)"
                    value={resume.contact?.location || ""}
                    onChange={(e) => updateContact("location", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Portfolio / Website"
                    value={resume.contact?.portfolio || ""}
                    onChange={(e) => updateContact("portfolio", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="LinkedIn URL"
                    value={resume.contact?.linkedin || ""}
                    onChange={(e) => updateContact("linkedin", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="GitHub URL"
                    value={resume.contact?.github || ""}
                    onChange={(e) => updateContact("github", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Professional Summary
                  </label>
                  <textarea
                    rows={4}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Write a concise 2–4 sentence summary highlighting your impact..."
                    value={resume.summary || ""}
                    onChange={(e) => updateField("summary", e.target.value)}
                  />
                </div>
              </div>
            )}

            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Work Experience</h2>
                  <button
                    onClick={() =>
                      addArrayItem("experience", {
                        role: "",
                        company: "",
                        period: "",
                        description: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Role
                  </button>
                </div>

                {(resume.experience || []).map((exp, i) => (
                  <div
                    key={i}
                    className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">
                        Role #{i + 1}
                      </span>
                      <button
                        onClick={() => removeArrayItem("experience", i)}
                        className="text-rose-500 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="Job Title"
                      value={exp.role || ""}
                      onChange={(e) =>
                        updateArrayItem("experience", i, "role", e.target.value)
                      }
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="Company"
                        value={exp.company || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "experience",
                            i,
                            "company",
                            e.target.value
                          )
                        }
                      />
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="Period (e.g. 2022 – Present)"
                        value={exp.period || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "experience",
                            i,
                            "period",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <textarea
                      rows={4}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="• Led ... achieving ..."
                      value={exp.description || ""}
                      onChange={(e) =>
                        updateArrayItem(
                          "experience",
                          i,
                          "description",
                          e.target.value
                        )
                      }
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const sample =
                          BULLET_ENHANCERS[
                            Math.floor(Math.random() * BULLET_ENHANCERS.length)
                          ];
                        const next = exp.description
                          ? `${exp.description}\n• ${sample}`
                          : `• ${sample}`;
                        updateArrayItem("experience", i, "description", next);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Insert high-impact bullet idea
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Education</h2>
                  <button
                    onClick={() =>
                      addArrayItem("education", {
                        degree: "",
                        school: "",
                        period: "",
                        details: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Education
                  </button>
                </div>
                {(resume.education || []).map((edu, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeArrayItem("education", i)}
                        className="text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="Degree (e.g. B.S. in Computer Science)"
                      value={edu.degree || ""}
                      onChange={(e) =>
                        updateArrayItem("education", i, "degree", e.target.value)
                      }
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="University / School"
                        value={edu.school || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "education",
                            i,
                            "school",
                            e.target.value
                          )
                        }
                      />
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="Years"
                        value={edu.period || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "education",
                            i,
                            "period",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="GPA, Honors, or Relevant Coursework"
                      value={edu.details || ""}
                      onChange={(e) =>
                        updateArrayItem(
                          "education",
                          i,
                          "details",
                          e.target.value
                        )
                      }
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "projects" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Projects</h2>
                  <button
                    onClick={() =>
                      addArrayItem("projects", {
                        title: "",
                        tech: "",
                        description: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Project
                  </button>
                </div>
                {(resume.projects || []).map((proj, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeArrayItem("projects", i)}
                        className="text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="Project Name"
                      value={proj.title || ""}
                      onChange={(e) =>
                        updateArrayItem("projects", i, "title", e.target.value)
                      }
                    />
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="Tech Stack (e.g. React, Node.js, AWS)"
                      value={proj.tech || ""}
                      onChange={(e) =>
                        updateArrayItem("projects", i, "tech", e.target.value)
                      }
                    />
                    <textarea
                      rows={3}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="What did you build and what was the impact?"
                      value={proj.description || ""}
                      onChange={(e) =>
                        updateArrayItem(
                          "projects",
                          i,
                          "description",
                          e.target.value
                        )
                      }
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "skills" && (
              <div className="space-y-3">
                <h2 className="text-base font-bold">Skills</h2>
                <div className="flex gap-2">
                  <input
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    placeholder="Add a skill (press Enter)"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                  />
                  <button
                    onClick={addSkill}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(resume.skills || []).map((skill, i) => (
                    <span
                      key={`${skill}-${i}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                    >
                      {skill}
                      <button
                        onClick={() => removeArrayItem("skills", i)}
                        className="text-blue-400 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "certs" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Certifications</h2>
                  <button
                    onClick={() =>
                      addArrayItem("certifications", {
                        name: "",
                        issuer: "",
                        year: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
                {(resume.certifications || []).map((c, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeArrayItem("certifications", i)}
                        className="text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      placeholder="Certification Name"
                      value={c.name || ""}
                      onChange={(e) =>
                        updateArrayItem(
                          "certifications",
                          i,
                          "name",
                          e.target.value
                        )
                      }
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="Issuer"
                        value={c.issuer || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "certifications",
                            i,
                            "issuer",
                            e.target.value
                          )
                        }
                      />
                      <input
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        placeholder="Year"
                        value={c.year || ""}
                        onChange={(e) =>
                          updateArrayItem(
                            "certifications",
                            i,
                            "year",
                            e.target.value
                          )
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "design" && (
              <div className="space-y-5">
                <div>
                  <h2 className="mb-2 text-base font-bold">Template Layout</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "modern", label: "Modern" },
                      { id: "minimal", label: "ATS Minimal" },
                      { id: "creative", label: "Creative Sidebar" },
                    ].map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => setTemplate(tpl.id)}
                        className={`rounded-xl border px-3 py-3 text-xs font-bold transition ${
                          template === tpl.id
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold">Accent Color</h3>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {COLOR_PRESETS.map((c) => (
                      <button
                        key={c.value}
                        title={c.name}
                        onClick={() =>
                          setCustomization((prev) => ({
                            ...prev,
                            color: c.value,
                          }))
                        }
                        className={`h-8 w-8 rounded-full border-2 transition ${
                          customization.color === c.value
                            ? "scale-110 border-slate-900"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                    <input
                      type="color"
                      value={customization.color}
                      onChange={(e) =>
                        setCustomization((prev) => ({
                          ...prev,
                          color: e.target.value,
                        }))
                      }
                      className="h-8 w-10 cursor-pointer rounded border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold">Typography</h3>
                  <select
                    value={customization.font}
                    onChange={(e) =>
                      setCustomization((prev) => ({
                        ...prev,
                        font: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {activeTab === "ats" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <h2 className="text-sm font-bold text-slate-700">
                      Overall ATS Score
                    </h2>
                    <p className="text-xs text-slate-500">
                      Based on formatting, metrics, verbs &amp; completeness
                    </p>
                  </div>
                  <div className={`text-3xl font-extrabold ${scoreColor}`}>
                    {ats.score}
                    <span className="text-sm text-slate-400">/100</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {ats.checks.map((c, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-white p-2.5 text-xs"
                    >
                      {c.passed ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      )}
                      <div>
                        <p className="font-semibold text-slate-800">{c.label}</p>
                        {!c.passed && (
                          <p className="mt-0.5 text-slate-500">{c.tip}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Job Description Keyword Matcher
                  </label>
                  <textarea
                    rows={4}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                    placeholder="Paste the job description here to see matched and missing keywords..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                  />
                </div>

                {ats.matchPercent !== null && (
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <div className="flex items-center justify-between font-bold">
                      <span>Keyword Match Rate</span>
                      <span className="text-blue-600">{ats.matchPercent}%</span>
                    </div>
                    {ats.matchedKeywords.length > 0 && (
                      <div>
                        <p className="mb-1 font-semibold text-emerald-700">
                          Matched ({ats.matchedKeywords.length})
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {ats.matchedKeywords.map((k) => (
                            <span
                              key={k}
                              className="rounded bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800"
                            >
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {ats.missingKeywords.length > 0 && (
                      <div>
                        <p className="mb-1 font-semibold text-rose-700">
                          Missing ({ats.missingKeywords.length})
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {ats.missingKeywords.map((k) => (
                            <span
                              key={k}
                              className="rounded bg-rose-100 px-2 py-0.5 font-medium text-rose-800"
                            >
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT LIVE PREVIEW PANEL */}
        <main className="flex justify-center lg:col-span-7 print:col-span-12">
          <div
            className="w-full max-w-[820px] rounded-xl bg-white p-8 shadow-xl print:max-w-none print:rounded-none print:p-6 print:shadow-none"
            style={{ fontFamily: customization.font }}
          >
            {template === "creative" ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Sidebar */}
                <div
                  className="rounded-lg p-5 text-white"
                  style={{ backgroundColor: customization.color }}
                >
                  <h1 className="text-2xl font-extrabold leading-tight">
                    {resume.name || "Your Name"}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-white/85">
                    {resume.title || "Professional Title"}
                  </p>
                  <div className="mt-5 space-y-1.5 text-xs text-white/90">
                    {resume.contact?.email && <p>{resume.contact.email}</p>}
                    {resume.contact?.phone && <p>{resume.contact.phone}</p>}
                    {resume.contact?.location && <p>{resume.contact.location}</p>}
                    {resume.contact?.linkedin && <p>{resume.contact.linkedin}</p>}
                    {resume.contact?.github && <p>{resume.contact.github}</p>}
                  </div>
                  {(resume.skills || []).length > 0 && (
                    <div className="mt-6">
                      <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-white/80">
                        Skills
                      </h2>
                      <div className="flex flex-wrap gap-1.5">
                        {resume.skills.map((s, i) => (
                          <span
                            key={i}
                            className="rounded bg-white/20 px-2 py-0.5 text-[11px] font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Main Column */}
                <div className="space-y-5 md:col-span-2">
                  {resume.summary && (
                    <section>
                      <h2
                        className="mb-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: customization.color }}
                      >
                        Profile
                      </h2>
                      <p className="text-xs leading-relaxed text-slate-700">
                        {resume.summary}
                      </p>
                    </section>
                  )}

                  {(resume.experience || []).length > 0 && (
                    <section>
                      <h2
                        className="mb-2 text-xs font-bold uppercase tracking-wider"
                        style={{ color: customization.color }}
                      >
                        Experience
                      </h2>
                      <div className="space-y-3">
                        {resume.experience.map((exp, i) => (
                          <div key={i}>
                            <div className="flex items-baseline justify-between gap-2">
                              <h3 className="text-sm font-bold text-slate-900">
                                {exp.role}
                              </h3>
                              <span className="text-[11px] text-slate-500">
                                {exp.period}
                              </span>
                            </div>
                            <p className="text-xs font-medium text-slate-600">
                              {exp.company}
                            </p>
                            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {(resume.projects || []).length > 0 && (
                    <section>
                      <h2
                        className="mb-2 text-xs font-bold uppercase tracking-wider"
                        style={{ color: customization.color }}
                      >
                        Projects
                      </h2>
                      <div className="space-y-2.5">
                        {resume.projects.map((p, i) => (
                          <div key={i}>
                            <h3 className="text-sm font-bold text-slate-900">
                              {p.title}{" "}
                              {p.tech && (
                                <span className="text-xs font-normal text-slate-500">
                                  | {p.tech}
                                </span>
                              )}
                            </h3>
                            <p className="text-xs text-slate-700">
                              {p.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {(resume.education || []).length > 0 && (
                    <section>
                      <h2
                        className="mb-2 text-xs font-bold uppercase tracking-wider"
                        style={{ color: customization.color }}
                      >
                        Education
                      </h2>
                      <div className="space-y-2">
                        {resume.education.map((edu, i) => (
                          <div key={i}>
                            <div className="flex items-baseline justify-between">
                              <h3 className="text-sm font-bold text-slate-900">
                                {edu.degree}
                              </h3>
                              <span className="text-[11px] text-slate-500">
                                {edu.period}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">{edu.school}</p>
                            {edu.details && (
                              <p className="text-[11px] text-slate-500">
                                {edu.details}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            ) : (
              /* Modern & ATS Minimal single-column layouts */
              <div className="space-y-5">
                <header
                  className={
                    template === "modern"
                      ? "border-b-2 pb-4"
                      : "border-b border-slate-300 pb-3 text-center"
                  }
                  style={{
                    borderColor:
                      template === "modern" ? customization.color : undefined,
                  }}
                >
                  <h1
                    className="text-3xl font-extrabold tracking-tight"
                    style={{
                      color:
                        template === "modern" ? customization.color : "#0f172a",
                    }}
                  >
                    {resume.name || "Your Name"}
                  </h1>
                  <p className="mt-0.5 text-sm font-semibold text-slate-600">
                    {resume.title || "Professional Title"}
                  </p>
                  <div
                    className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600 ${
                      template === "minimal" ? "justify-center" : ""
                    }`}
                  >
                    {[
                      resume.contact?.email,
                      resume.contact?.phone,
                      resume.contact?.location,
                      resume.contact?.linkedin,
                      resume.contact?.github,
                      resume.contact?.portfolio,
                    ]
                      .filter(Boolean)
                      .map((item, idx) => (
                        <span key={idx}>{item}</span>
                      ))}
                  </div>
                </header>

                {resume.summary && (
                  <section>
                    <h2
                      className="mb-1.5 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Summary
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-700">
                      {resume.summary}
                    </p>
                  </section>
                )}

                {(resume.experience || []).length > 0 && (
                  <section>
                    <h2
                      className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Experience
                    </h2>
                    <div className="space-y-3.5">
                      {resume.experience.map((exp, i) => (
                        <div key={i}>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="text-sm font-bold text-slate-900">
                              {exp.role}
                            </h3>
                            <span className="text-xs font-medium text-slate-500">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-600">
                            {exp.company}
                          </p>
                          <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(resume.projects || []).length > 0 && (
                  <section>
                    <h2
                      className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Projects
                    </h2>
                    <div className="space-y-2.5">
                      {resume.projects.map((p, i) => (
                        <div key={i}>
                          <h3 className="text-sm font-bold text-slate-900">
                            {p.title}{" "}
                            {p.tech && (
                              <span className="text-xs font-normal text-slate-500">
                                — {p.tech}
                              </span>
                            )}
                          </h3>
                          <p className="text-xs leading-relaxed text-slate-700">
                            {p.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(resume.education || []).length > 0 && (
                  <section>
                    <h2
                      className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Education
                    </h2>
                    <div className="space-y-2">
                      {resume.education.map((edu, i) => (
                        <div key={i}>
                          <div className="flex items-baseline justify-between">
                            <h3 className="text-sm font-bold text-slate-900">
                              {edu.degree}
                            </h3>
                            <span className="text-xs text-slate-500">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-slate-600">
                            {edu.school}
                          </p>
                          {edu.details && (
                            <p className="text-xs text-slate-500">
                              {edu.details}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(resume.skills || []).length > 0 && (
                  <section>
                    <h2
                      className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {resume.skills.map((s, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {(resume.certifications || []).length > 0 && (
                  <section>
                    <h2
                      className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
                      style={{ color: customization.color }}
                    >
                      Certifications
                    </h2>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {resume.certifications.map((c, i) => (
                        <li key={i}>
                          <strong>{c.name}</strong>
                          {c.issuer ? ` — ${c.issuer}` : ""}
                          {c.year ? ` (${c.year})` : ""}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ResumeBuilder;
