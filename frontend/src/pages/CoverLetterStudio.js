import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Sparkles, Mail } from "lucide-react";

const CoverLetterStudio = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const r = location.state?.resume || {};

  const [form, setForm] = useState({
    senderName: r.name || "Alex Morgan",
    senderTitle: r.title || "Senior Software Engineer",
    senderEmail: r.contact?.email || "alex.morgan@email.com",
    senderPhone: r.contact?.phone || "+1 (555) 234-5678",
    company: "Stripe",
    role: "Senior Frontend Engineer",
    hiringManager: "Hiring Team",
    body:
      "I am excited to apply for the Senior Frontend Engineer role at Stripe. With 5+ years of experience building high-performance web applications, REST APIs, and polished user interfaces, I have consistently delivered measurable improvements in speed, reliability, and user adoption.\n\nIn my current role, I led the redesign of our core dashboard using React and TypeScript—improving load speed by 42%—while mentoring junior engineers and scaling automated testing pipelines. I admire Stripe's craft and engineering rigor, and I would love to bring that same ownership to your team.\n\nThank you for your time and consideration. I look forward to the opportunity to discuss how my background can contribute to your upcoming goals.",
  });

  const generateDraft = () => {
    setForm((prev) => ({
      ...prev,
      body: `I am thrilled to apply for the ${prev.role} position at ${prev.company}. As a ${prev.senderTitle}, I bring hands-on experience designing scalable products, collaborating across teams, and turning complex requirements into clean, impactful solutions.\n\nThroughout my career, I have focused on measurable outcomes—optimizing performance, streamlining workflows, and maintaining high engineering standards. I am particularly drawn to ${prev.company}'s mission and would be excited to contribute from day one.\n\nThank you for considering my application. I would welcome the chance to speak further about how I can help ${prev.company} succeed.`,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="print:hidden sticky top-0 z-30 border-b border-slate-200 bg-white px-6 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </button>
            <h1 className="inline-flex items-center gap-2 text-lg font-bold">
              <Mail className="h-5 w-5 text-blue-600" />
              Cover Letter Studio
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={generateDraft}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              <Sparkles className="h-3.5 w-3.5" /> Auto-Draft
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <aside className="print:hidden space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h2 className="text-sm font-bold text-slate-800">Details</h2>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Your Name"
            value={form.senderName}
            onChange={(e) => setForm({ ...form, senderName: e.target.value })}
          />
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Your Title"
            value={form.senderTitle}
            onChange={(e) => setForm({ ...form, senderTitle: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Email"
              value={form.senderEmail}
              onChange={(e) =>
                setForm({ ...form, senderEmail: e.target.value })
              }
            />
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Phone"
              value={form.senderPhone}
              onChange={(e) =>
                setForm({ ...form, senderPhone: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Target Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Hiring Manager Name"
            value={form.hiringManager}
            onChange={(e) =>
              setForm({ ...form, hiringManager: e.target.value })
            }
          />
          <textarea
            rows={10}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
        </aside>

        <main className="lg:col-span-7 print:col-span-12">
          <div className="rounded-xl bg-white p-10 shadow-xl print:p-6 print:shadow-none">
            <header className="border-b-2 border-blue-600 pb-4">
              <h2 className="text-3xl font-extrabold text-slate-900">
                {form.senderName}
              </h2>
              <p className="text-sm font-semibold text-blue-600">
                {form.senderTitle}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {form.senderEmail} • {form.senderPhone}
              </p>
            </header>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
              <p className="text-xs text-slate-500">
                {new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <p className="font-semibold text-slate-900">
                {form.hiringManager}
                <br />
                {form.company}
              </p>
              <p className="font-semibold text-slate-900">
                Re: Application for {form.role}
              </p>
              <p className="whitespace-pre-line">{form.body}</p>
              <p className="pt-4">
                Sincerely,
                <br />
                <strong className="text-slate-900">{form.senderName}</strong>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CoverLetterStudio;
