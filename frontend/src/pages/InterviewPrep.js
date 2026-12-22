import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";

const API_BASE = "http://localhost:5000/api/ai";

const DEFAULT_QUESTIONS = [
  {
    category: "Technical",
    question:
      "Walk me through a challenging problem you solved using React. What trade-offs did you make?",
    tip: "Use the STAR method: Situation, Task, Action, Result.",
  },
  {
    category: "Architecture",
    question:
      "How would you design a scalable frontend & API workflow for a high-traffic SaaS dashboard?",
    tip: "Clarify requirements, bottlenecks, failure modes, and observability.",
  },
  {
    category: "Behavioral",
    question:
      "Tell me about a time you disagreed with a teammate or stakeholder on a priority. How did you resolve it?",
    tip: "Focus on data, empathy, and the outcome for the user.",
  },
  {
    category: "Impact",
    question:
      "Which achievement on your resume are you proudest of and how did you measure success?",
    tip: "Stick strictly to real outcomes and metrics you can defend.",
  },
];

const InterviewPrep = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("Senior Software Engineer");
  const [skillsText, setSkillsText] = useState("React, Node.js, PostgreSQL");
  const [questions, setQuestions] = useState(DEFAULT_QUESTIONS);
  const [notes, setNotes] = useState({});
  const [loading, setLoading] = useState(false);

  const generate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      const res = await fetch(`${API_BASE}/interview-questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, skills }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.questions?.length) setQuestions(data.questions);
      }
    } catch {
      // keep local questions if backend is offline
      const top = skills[0] || "your core stack";
      setQuestions([
        {
          category: "Technical",
          question: `Describe a project where you used ${top} in your ${role} work. What went well and what would you improve?`,
          tip: "Focus on concrete decisions and lessons learned.",
        },
        ...DEFAULT_QUESTIONS.slice(1),
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </button>
            <h1 className="inline-flex items-center gap-2 text-lg font-extrabold">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              AI Interview Prep
            </h1>
          </div>
          <button
            onClick={() => navigate("/job-tracker")}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
          >
            Job Tracker
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-6">
        <form
          onSubmit={generate}
          className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-4"
        >
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-1"
            placeholder="Target Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
            placeholder="Key Skills (comma separated)"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? "Generating..." : "Generate Questions"}
          </button>
        </form>

        <div className="space-y-4">
          {questions.map((q, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                  {q.category}
                </span>
                {notes[i]?.trim() && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Drafted
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900">
                {q.question}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                <strong>Tip:</strong> {q.tip}
              </p>
              <textarea
                rows={3}
                className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                placeholder="Draft your STAR answer here..."
                value={notes[i] || ""}
                onChange={(e) =>
                  setNotes((prev) => ({ ...prev, [i]: e.target.value }))
                }
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default InterviewPrep;
