import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Plus, Trash2 } from "lucide-react";

const STORAGE_KEY = "resumify_job_tracker_v1";

const STATUSES = ["Saved", "Applied", "Interview", "Offer", "Rejected"];

const STATUS_BADGE = {
  Saved: "bg-slate-100 text-slate-700",
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-amber-100 text-amber-800",
  Offer: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-rose-100 text-rose-700",
};

const INITIAL_JOBS = [
  {
    id: 1,
    company: "Google",
    role: "Software Engineer, Frontend",
    salary: "$160k – $195k",
    status: "Interview",
    date: "2026-12-18",
  },
  {
    id: 2,
    company: "Stripe",
    role: "Full-Stack Product Engineer",
    salary: "$170k – $210k",
    status: "Applied",
    date: "2026-12-20",
  },
  {
    id: 3,
    company: "Vercel",
    role: "Design Engineer",
    salary: "$155k – $190k",
    status: "Saved",
    date: "2026-12-22",
  },
];

const JobTracker = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_JOBS;
  });

  const [form, setForm] = useState({
    company: "",
    role: "",
    salary: "",
    status: "Applied",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    setJobs((prev) => [
      {
        id: Date.now(),
        ...form,
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setForm({ company: "", role: "", salary: "", status: "Applied" });
  };

  const updateStatus = (id, status) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  const removeJob = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </button>
            <h1 className="inline-flex items-center gap-2 text-lg font-bold">
              <Briefcase className="h-5 w-5 text-blue-600" />
              Job Application Tracker
            </h1>
          </div>
          <button
            onClick={() => navigate("/resume-builder")}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            Open Resume Studio
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {STATUSES.map((s) => (
            <div
              key={s}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-semibold text-slate-500">{s}</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {jobs.filter((j) => j.status === s).length}
              </p>
            </div>
          ))}
        </div>

        {/* Add Form */}
        <form
          onSubmit={addJob}
          className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-5"
        >
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Salary Range"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
          />
          <select
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" /> Track Job
          </button>
        </form>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Company</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Salary</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-bold text-slate-900">
                    {job.company}
                  </td>
                  <td className="px-5 py-3 text-slate-700">{job.role}</td>
                  <td className="px-5 py-3 text-slate-600">
                    {job.salary || "—"}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{job.date}</td>
                  <td className="px-5 py-3">
                    <select
                      value={job.status}
                      onChange={(e) => updateStatus(job.id, e.target.value)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        STATUS_BADGE[job.status] || "bg-slate-100"
                      }`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => removeJob(job.id)}
                      className="text-rose-500 hover:text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-8 text-center text-slate-400"
                  >
                    No tracked applications yet. Add your first one above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default JobTracker;
