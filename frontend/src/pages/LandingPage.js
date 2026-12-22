import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ArrowRight,
  Plus,
  Sparkles,
  Target,
  Mail,
  Briefcase,
  MessageSquare,
  Download,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Play,
  Pause,
} from "lucide-react";

const SHOWCASE_SLIDES = [
  {
    id: "modern-1",
    title: "MODERN",
    subtitle: "APEX",
    label: "Modern Apex",
    tag: "Most Popular",
    layout: "single",
    accent: "#2563eb",
    bg: "from-[#0b1220] via-[#101e3a] to-[#0b1220]",
    chipBg: "#eff6ff",
    chipText: "#1d4ed8",
    note: "Hairline ATS hierarchy • Inter Sans",
    bubbleTitle: "ATS Diagnostic: 98/100",
    bubbleSub: "Clean single-column parse",
  },
  {
    id: "creative-2",
    title: "EXECUTIVE",
    subtitle: "NOIR",
    label: "Executive Noir",
    tag: "Design Forward",
    layout: "sidebar-left",
    accent: "#0f172a",
    bg: "from-[#0a0a0a] via-[#1c1917] to-[#0a0a0a]",
    chipBg: "#f5f5f4",
    chipText: "#1c1917",
    note: "Dark contrast sidebar • Skill bars",
    bubbleTitle: "Recruiter Favorite",
    bubbleSub: "High-impact visual hierarchy",
  },
  {
    id: "executive-5",
    title: "EDITORIAL",
    subtitle: "GOLD",
    label: "Editorial Gold",
    tag: "Executive",
    layout: "banner",
    accent: "#b48a3c",
    bg: "from-[#1c1917] via-[#2c251c] to-[#1c1917]",
    chipBg: "#fefce8",
    chipText: "#854d0e",
    note: "Cream cover band • Playfair Display",
    bubbleTitle: "Director Ready",
    bubbleSub: "Magazine-grade typography",
  },
  {
    id: "academic-1",
    title: "ACADEMIC",
    subtitle: "SERIF",
    label: "Academic Serif",
    tag: "ATS-Safe",
    layout: "academic",
    accent: "#334155",
    bg: "from-[#0f172a] via-[#1e293b] to-[#0f172a]",
    chipBg: "#f1f5f9",
    chipText: "#0f172a",
    note: "Hanging dates • Merriweather Serif",
    bubbleTitle: "Research & CV Ready",
    bubbleSub: "Two-column date alignment",
  },
  {
    id: "ats-friendly-1",
    title: "HARVARD",
    subtitle: "CLEAN",
    label: "Harvard Clean",
    tag: "ATS-Safe",
    layout: "single",
    accent: "#059669",
    bg: "from-[#052e16] via-[#064e3b] to-[#052e16]",
    chipBg: "#ecfdf5",
    chipText: "#047857",
    note: "Pure minimalist • Zero clutter",
    bubbleTitle: "Keyword Match: +34%",
    bubbleSub: "Instant JD gap detection",
  },
];

const FEATURES = [
  {
    icon: Target,
    title: "Transparent ATS Diagnostics",
    desc: "Separate parsing-safety checks and job-description keyword matching—no fake guaranteed scores.",
    tint: "bg-blue-50 text-blue-600",
  },
  {
    icon: Sparkles,
    title: "Multi-Provider AI Studio",
    desc: "Built-in Gemini, Groq, OpenAI, and zero-fabrication local NLP fallback for bullet rewriting and summaries.",
    tint: "bg-amber-50 text-amber-600",
  },
  {
    icon: Mail,
    title: "Cover Letter Studio",
    desc: "Draft personalized, matching cover letters synced directly to your resume data and export as PDF.",
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Briefcase,
    title: "Job Application Tracker",
    desc: "Track companies, roles, salary ranges, dates, and pipeline stages from Saved to Offer.",
    tint: "bg-purple-50 text-purple-600",
  },
  {
    icon: MessageSquare,
    title: "AI Interview Prep",
    desc: "Generate role- and skill-specific STAR questions with tips and a built-in answer drafting workspace.",
    tint: "bg-rose-50 text-rose-600",
  },
  {
    icon: Download,
    title: "PDF, Word (.doc) & JSON",
    desc: "Export watermark-free PDFs, Word-compatible .doc files, or back up your entire resume as JSON.",
    tint: "bg-slate-100 text-slate-800",
  },
];

const SlideMockCard = ({ slide, compact = false }) => {
  const isSidebar = slide.layout === "sidebar-left";
  const isBanner = slide.layout === "banner";
  const isAcademic = slide.layout === "academic";

  return (
    <div
      className={`overflow-hidden rounded-lg bg-white text-slate-900 shadow-2xl ${
        compact ? "h-24 w-full" : "h-[300px] w-[225px] sm:h-[330px] sm:w-[250px]"
      }`}
    >
      {isBanner ? (
        <div className="flex h-full flex-col">
          <div
            className={`border-b ${compact ? "px-2 py-1.5" : "px-4 py-4"}`}
            style={{ backgroundColor: "#faf6f0", borderColor: "#e6dfd3" }}
          >
            <div className={`${compact ? "h-0.5 w-6" : "h-1 w-12"} rounded bg-[#b48a3c]`} />
            <div
              className={`${compact ? "mt-1 h-2 w-14" : "mt-2 h-4 w-28"} rounded`}
              style={{ backgroundColor: "#1c1917" }}
            />
            <div className={`${compact ? "mt-1 h-[1px] w-8" : "mt-2 h-[1.5px] w-14"} bg-[#b48a3c]`} />
          </div>
          <div className={`flex-1 space-y-2 ${compact ? "p-2" : "p-4"}`}>
            <div className="h-1.5 w-full rounded bg-slate-200" />
            <div className="h-1.5 w-4/5 rounded bg-slate-100" />
            <div className="h-1.5 w-3/4 rounded bg-slate-100" />
            {!compact && (
              <>
                <div className="pt-2 text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Experience
                </div>
                <div className="h-2 w-3/5 rounded bg-slate-800" />
                <div className="h-1.5 w-full rounded bg-slate-100" />
                <div className="h-1.5 w-5/6 rounded bg-slate-100" />
                <div className="pt-2 h-2 w-2/5 rounded bg-slate-800" />
                <div className="h-1.5 w-full rounded bg-slate-100" />
              </>
            )}
          </div>
        </div>
      ) : isSidebar ? (
        <div className="flex h-full">
          <div
            className={`${compact ? "w-1/3 p-1.5" : "w-[36%] p-3"} flex flex-col gap-1.5 bg-slate-950 text-white`}
          >
            <div className={`mx-auto rounded-sm border border-white/60 bg-white/15 ${compact ? "h-5 w-5" : "h-12 w-12"}`} />
            <div className="mt-1 h-1 w-full rounded bg-white/30" />
            <div className="h-1 w-4/5 rounded bg-white/30" />
            <div className="mt-2 h-1 w-full overflow-hidden rounded bg-white/20">
              <div className="h-full w-4/5 bg-white" />
            </div>
            <div className="h-1 w-full overflow-hidden rounded bg-white/20">
              <div className="h-full w-3/5 bg-white" />
            </div>
          </div>
          <div className={`flex-1 space-y-2 ${compact ? "p-2" : "p-3.5"}`}>
            <div className={`border-b-2 border-slate-900 pb-1 ${compact ? "" : "pb-2"}`}>
              <div className={`${compact ? "h-1.5 w-10" : "h-3 w-24"} rounded bg-slate-900`} />
              <div className="mt-1 h-1 w-14 rounded bg-slate-400" />
            </div>
            <div className="h-1.5 w-full rounded bg-slate-200" />
            <div className="h-1.5 w-5/6 rounded bg-slate-100" />
            {!compact && (
              <>
                <div className="pt-2 h-2 w-20 rounded bg-slate-800" />
                <div className="h-1.5 w-full rounded bg-slate-100" />
                <div className="h-1.5 w-4/5 rounded bg-slate-100" />
                <div className="pt-2 h-2 w-16 rounded bg-slate-800" />
                <div className="h-1.5 w-full rounded bg-slate-100" />
              </>
            )}
          </div>
        </div>
      ) : isAcademic ? (
        <div className={`flex h-full flex-col ${compact ? "p-2" : "p-4"}`}>
          <div className="border-b border-slate-900 pb-2 text-center">
            <div className={`mx-auto rounded bg-slate-900 ${compact ? "h-1.5 w-12" : "h-3 w-24"}`} />
            <div className="mx-auto mt-1 h-1 w-16 rounded bg-slate-400" />
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            <div className="h-1.5 rounded bg-slate-400" />
            <div className="col-span-3 space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-800" />
              <div className="h-1 w-4/5 rounded bg-slate-200" />
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            <div className="h-1.5 rounded bg-slate-400" />
            <div className="col-span-3 space-y-1">
              <div className="h-1.5 w-5/6 rounded bg-slate-800" />
              <div className="h-1 w-3/4 rounded bg-slate-200" />
            </div>
          </div>
          {!compact && (
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              <div className="h-1.5 rounded bg-slate-400" />
              <div className="col-span-3 space-y-1">
                <div className="h-1.5 w-4/5 rounded bg-slate-800" />
                <div className="h-1 w-full rounded bg-slate-100" />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className={`flex h-full flex-col ${compact ? "p-2" : "p-4"}`}>
          <div className="border-b border-slate-300 pb-2">
            <div
              className={`${compact ? "h-2 w-12" : "h-3.5 w-28"} rounded`}
              style={{ backgroundColor: slide.accent }}
            />
            <div className="mt-1 h-1 w-20 rounded bg-slate-400" />
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-1 w-12 rounded" style={{ backgroundColor: slide.accent, opacity: 0.7 }} />
            <div className="h-1.5 w-full rounded bg-slate-200" />
            <div className="h-1.5 w-5/6 rounded bg-slate-100" />
          </div>
          {!compact && (
            <div className="mt-3 space-y-1.5">
              <div className="h-1 w-16 rounded" style={{ backgroundColor: slide.accent, opacity: 0.7 }} />
              <div className="h-2 w-3/5 rounded bg-slate-800" />
              <div className="h-1.5 w-full rounded bg-slate-100" />
              <div className="h-1.5 w-4/5 rounded bg-slate-100" />
              <div className="pt-2 flex flex-wrap gap-1">
                <span className="h-3 w-10 rounded bg-slate-100" />
                <span className="h-3 w-12 rounded bg-slate-100" />
                <span className="h-3 w-9 rounded bg-slate-100" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeSlide = SHOWCASE_SLIDES[activeIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const openTemplate = (id) => {
    navigate("/resume-builder", { state: { selectedTemplate: id } });
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-slate-900 selection:bg-[#ffe156] selection:text-slate-900">
      {/* Floating Centered Pill Navbar (Benchmark: Oddjob) */}
      <header className="sticky top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 font-extrabold tracking-tight text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm">
              <FileText className="h-4 w-4" />
            </span>
            <span className="text-lg">resumify</span>
          </button>

          {/* Centered Floating Pill */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/90 p-1.5 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.12)] backdrop-blur-md md:flex">
            <button
              onClick={() => navigate("/select-template")}
              className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800"
            >
              108 Templates
            </button>
            <button
              onClick={() => navigate("/cover-letter")}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cover Letter
            </button>
            <button
              onClick={() => navigate("/job-tracker")}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Job Tracker
            </button>
            <button
              onClick={() => navigate("/interview-prep")}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Interview Prep
            </button>
          </div>

          {/* Right Auth / CTA */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate("/login")}
              className="rounded-full px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:text-slate-950"
            >
              Log in
            </button>
            <button
              onClick={() => navigate("/resume-builder")}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:scale-[1.03] hover:bg-slate-800"
            >
              Start free
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      </header>

      {/* HERO SECTION (Benchmark: Oddjob warm cream + highlighter mark + floating bubbles) */}
      <section className="mx-auto max-w-5xl px-6 pb-14 pt-14 text-center sm:pt-20">
        {/* Live dot pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
        >
          <span className="flex -space-x-1.5">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-blue-500" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-400" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-rose-500" />
          </span>
          108 distinct templates ready right now
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl font-black leading-[1.04] tracking-[-0.04em] text-slate-900 sm:text-6xl md:text-7xl"
        >
          Build a resume for
          <br />
          every{" "}
          <span className="relative inline-block">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="absolute -inset-x-2 bottom-1 top-1 -z-0 -rotate-1 rounded-2xl bg-[#ffe156]"
            />
            <span className="relative z-10 px-1">dream job.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
        >
          Resumify combines publication-grade templates, real-time ATS diagnostics,
          AI bullet coaching, cover letters, and job tracking in one seamless studio.
        </motion.p>

        {/* Dual Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => navigate("/resume-builder")}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition hover:scale-[1.03] hover:bg-slate-800"
          >
            Build my resume
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate("/select-template")}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-slate-900 hover:bg-slate-50"
          >
            Browse 108 templates
          </button>
        </motion.div>
      </section>

      {/* INTERACTIVE PRODUCT SHOWCASE SLIDESHOW (Benchmark: AERO FROST) */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div
          className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${activeSlide.bg} p-6 text-white shadow-2xl transition-colors duration-700 sm:p-10`}
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Top showcase bar */}
          <div className="mb-8 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-bold tracking-wider text-white/80">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-black text-slate-900">
                R
              </span>
              TEMPLATE SHOWCASE
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur hover:bg-white/20"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() =>
                  setActiveIdx((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length)
                }
                aria-label="Previous template"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length)}
                aria-label="Next template"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Animated Display Stage */}
          <div className="relative grid min-h-[340px] grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Left Big Typography (AERO FROST style) */}
            <div className="z-10 md:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white/90 backdrop-blur">
                    {activeSlide.tag}
                  </span>
                  <h2 className="mt-4 text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl">
                    {activeSlide.title}
                    <br />
                    <span className="text-white/55">{activeSlide.subtitle}</span>
                  </h2>
                  <p className="mt-4 text-sm text-white/75">{activeSlide.note}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => openTemplate(activeSlide.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold text-slate-900 shadow-lg transition hover:scale-[1.03]"
                    >
                      Use this template
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => navigate("/select-template")}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20"
                    >
                      See all 108
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Animated Live Resume Preview Card + Floating Status Bubble */}
            <div className="relative flex justify-center md:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 2 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="relative"
                >
                  <SlideMockCard slide={activeSlide} />

                  {/* Floating speech-bubble notification (Oddjob touch) */}
                  <motion.div
                    initial={{ opacity: 0, x: 16, y: 8 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.35 }}
                    className="absolute -right-6 top-8 rounded-2xl bg-white px-3.5 py-2 text-left text-slate-900 shadow-xl"
                  >
                    <p className="flex items-center gap-1.5 text-[11px] font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      {activeSlide.bubbleTitle}
                    </p>
                    <p className="text-[10px] text-slate-500">{activeSlide.bubbleSub}</p>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Frosted Selector Cards Row (Benchmark: AERO FROST cards) */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SHOWCASE_SLIDES.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex flex-col justify-between rounded-2xl p-3 text-left transition duration-300 ${
                    active
                      ? "scale-[1.03] bg-white text-slate-900 shadow-xl"
                      : "border border-white/15 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                  }`}
                >
                  <SlideMockCard slide={s} compact />
                  <div className="mt-2.5 flex items-center justify-between gap-1">
                    <span className="truncate text-xs font-bold">{s.label}</span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        openTemplate(s.id);
                      }}
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                        active
                          ? "bg-slate-900 text-white hover:bg-blue-600"
                          : "bg-white/20 text-white hover:bg-white hover:text-slate-900"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Feature Section on Warm Cream */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Everything you need
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            One calm workspace for your entire job search.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${f.tint}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-6">
        <div className="rounded-[2rem] bg-slate-900 px-8 py-14 text-center text-white shadow-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Free, private &amp; zero watermarks
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Ready to land your next role?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300">
            Start in guest mode with instant autosave, switch across 108 templates, and export cleanly in seconds.
          </p>
          <button
            onClick={() => navigate("/resume-builder")}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ffe156] px-8 py-3.5 text-sm font-black text-slate-900 shadow-lg transition hover:scale-[1.04]"
          >
            Launch Resume Studio
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 px-6 py-8 text-center text-xs font-medium text-slate-500">
        © {new Date().getFullYear()} Resumify — Built for modern job seekers.
      </footer>
    </div>
  );
};

export default LandingPage;
