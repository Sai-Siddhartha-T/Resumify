import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  Mail,
  Download,
  ArrowRight,
  Star,
  Zap,
  Layout,
  Target,
  ChevronRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: Target,
    title: "Real-Time ATS Score & Keyword Matcher",
    description:
      "Paste any job description to instantly see missing skills, action-verb strength, and an actionable 0–100 ATS compatibility score.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: Layout,
    title: "Canva-Style Design Freedom",
    description:
      "Switch layouts, fonts, accent colors, and section order with one click—while keeping clean, recruiter-approved PDF output.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: Sparkles,
    title: "Smart Bullet Point Enhancer",
    description:
      "Turn passive job duties into measurable, impact-driven achievements using built-in action verbs and role-specific templates.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Mail,
    title: "Matching Cover Letter Studio",
    description:
      "Generate a tailored, visually matching cover letter from your resume details in seconds—ready to export as PDF.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Briefcase,
    title: "Built-In Job Application Tracker",
    description:
      "Manage your entire job pipeline like Teal—track companies, roles, salaries, application dates, and interview stages.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Download,
    title: "Instant PDF & JSON Export",
    description:
      "Download crisp, watermark-free PDFs or back up and import your resume data anytime as clean JSON.",
    color: "from-rose-500 to-red-600",
  },
];

const TEMPLATES_PREVIEW = [
  {
    id: "modern-1",
    name: "Modern Apex",
    badge: "Most Popular",
    accent: "#2563eb",
    desc: "Clean hierarchy tailored for tech, product & leadership roles.",
  },
  {
    id: "ats-friendly-1",
    name: "ATS-Friendly Apex",
    badge: "ATS-Safe",
    accent: "#0f172a",
    desc: "Single-column perfection engineered for enterprise ATS parsers.",
  },
  {
    id: "creative-2",
    name: "Creative Meridian",
    badge: "Design Forward",
    accent: "#7c3aed",
    desc: "Balanced sidebar accent for designers, marketers & founders.",
  },
];

const FAQS = [
  {
    q: "Is Resumify really free with no watermarks?",
    a: "Yes! Build, ATS-check, customize, and download crisp PDF resumes right in your browser with zero watermarks.",
  },
  {
    q: "How does the ATS Score Checker work?",
    a: "Our analyzer checks contact completeness, summary length, measurable metrics, action verbs, and compares your resume against any pasted job description.",
  },
  {
    q: "Do I need an account to start building?",
    a: "You can start building immediately in Guest Mode with auto-save to your browser, or sign in to sync resumes across devices.",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500 selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div
            onClick={() => navigate("/")}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Resum<span className="text-blue-400">ify</span>
            </span>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#templates" className="transition hover:text-white">
              Templates
            </a>
            <button
              onClick={() => navigate("/cover-letter")}
              className="transition hover:text-white"
            >
              Cover Letter
            </button>
            <button
              onClick={() => navigate("/job-tracker")}
              className="transition hover:text-white"
            >
              Job Tracker
            </button>
            <button
              onClick={() => navigate("/interview-prep")}
              className="transition hover:text-white"
            >
              Interview Prep
            </button>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate("/resume-builder")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:from-blue-500 hover:to-indigo-500"
            >
              Build Free Resume
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pb-24 pt-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute right-0 top-40 h-[360px] w-[420px] rounded-full bg-purple-600/20 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Free, No Watermarks • Built-in ATS Score &amp; Job Tracker
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Build a Resume That{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Beats the ATS
            </span>{" "}
            &amp; Wins Interviews
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Everything Canva, Teal, and Enhancv offer—combined in one lightning-fast
            studio. Design stunning resumes, check your ATS score in real time,
            generate cover letters, and track every application.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => navigate("/resume-builder")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-600/30 transition hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500 sm:w-auto"
            >
              <Zap className="h-5 w-5" />
              Create My Resume — Free
            </button>
            <button
              onClick={() => navigate("/select-template")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto"
            >
              Browse Templates
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Trust bar */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              No signup required to start
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              100% private &amp; local auto-save
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              4.9/5 rated by 2,840+ job seekers
            </span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            More Powerful Than Ordinary Resume Builders
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-400">
            Built around what real job seekers need in 2026: visual polish,
            machine-readable ATS precision, and an all-in-one career workflow.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <article
                key={f.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/40 hover:bg-white/[0.06]"
              >
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} shadow-lg`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Templates Preview */}
      <section id="templates" className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Recruiter-Tested Templates
            </h2>
            <p className="mt-2 text-slate-400">
              Start with a crisp layout and switch styles anytime without losing a word.
            </p>
          </div>
          <button
            onClick={() => navigate("/select-template")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            View all templates <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TEMPLATES_PREVIEW.map((t) => (
            <div
              key={t.id}
              onClick={() =>
                navigate("/resume-builder", {
                  state: { selectedTemplate: t.id },
                })
              }
              className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-400/50"
            >
              <div className="mb-4 flex h-44 flex-col justify-between rounded-xl bg-white p-4 text-slate-900 shadow-inner">
                <div>
                  <div
                    className="h-2.5 w-24 rounded-full"
                    style={{ backgroundColor: t.accent }}
                  />
                  <div className="mt-2 h-2 w-40 rounded bg-slate-200" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full rounded bg-slate-100" />
                  <div className="h-2 w-5/6 rounded bg-slate-100" />
                  <div className="h-2 w-4/6 rounded bg-slate-100" />
                </div>
                <div className="flex gap-2">
                  <span
                    className="rounded px-2 py-0.5 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: t.accent }}
                  >
                    {t.badge}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="text-base font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Resumify. Built for modern job seekers.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
