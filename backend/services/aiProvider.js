/**
 * Configurable AI Provider Abstraction for Resumify.
 * Supports: gemini (GEMINI_API_KEY), groq (GROQ_API_KEY), openai (OPENAI_API_KEY),
 * and zero-fabrication local smart NLP fallback (local-smart-nlp).
 * Set AI_PROVIDER=gemini|groq|openai|local in backend/.env.
 */

const WEAK_PHRASES = [
  { phrase: "responsible for", suggestion: "Led / Managed / Executed" },
  { phrase: "worked on", suggestion: "Built / Engineered / Delivered" },
  { phrase: "helped with", suggestion: "Supported / Contributed to / Accelerated" },
  { phrase: "duties included", suggestion: "Start directly with a strong action verb" },
  { phrase: "team player", suggestion: "Collaborated across [N] teams to deliver..." },
  { phrase: "hard worker", suggestion: "Demonstrate impact with a concrete outcome" },
  { phrase: "good communication", suggestion: "Presented technical specs to stakeholders..." },
];

const ACTION_VERBS = [
  "Led", "Engineered", "Designed", "Architected", "Launched",
  "Optimized", "Automated", "Scaled", "Delivered", "Streamlined",
  "Mentored", "Spearheaded", "Implemented", "Reduced", "Improved",
];

function enhanceBulletLocal(bullet = "") {
  const clean = bullet.replace(/^[•\-*]\s*/, "").trim();
  if (!clean) {
    return "Led [initiative] using [skill/tool], resulting in [measurable outcome].";
  }

  let improved = clean;
  improved = improved.replace(/^responsible for\s+/i, "Managed ");
  improved = improved.replace(/^worked on\s+/i, "Engineered ");
  improved = improved.replace(/^helped (to |with )?/i, "Collaborated to ");
  improved = improved.replace(/^assisted (in |with )?/i, "Supported ");

  improved = improved.charAt(0).toUpperCase() + improved.slice(1);

  const startsStrong = ACTION_VERBS.some((v) =>
    improved.toLowerCase().startsWith(v.toLowerCase())
  );
  if (!startsStrong) {
    improved = `Delivered ${improved.charAt(0).toLowerCase()}${improved.slice(1)}`;
  }

  if (!/[.!?]$/.test(improved)) improved += ".";
  if (!/\d/.test(improved)) {
    improved += " [Add real metric if available, e.g., time saved or % impact]";
  }
  return improved;
}

function generateSummaryLocal(resume = {}) {
  const title = resume.title || "Professional";
  const skills = (resume.skills || []).slice(0, 5).join(", ");
  const latestExp = (resume.experience || [])[0];
  const companyBit = latestExp?.company ? ` with recent experience at ${latestExp.company}` : "";
  const skillBit = skills ? ` Skilled in ${skills}.` : "";
  return `${title}${companyBit}, focused on delivering reliable, high-impact work and clear outcomes.${skillBit} Seeking to apply hands-on experience to solve meaningful problems and contribute to team goals.`;
}

function checkWeakLanguageLocal(text = "") {
  const lower = text.toLowerCase();
  const findings = [];
  for (const item of WEAK_PHRASES) {
    if (lower.includes(item.phrase)) {
      findings.push({
        issue: `Weak phrase detected: "${item.phrase}"`,
        suggestion: item.suggestion,
        severity: "medium",
      });
    }
  }
  if (/!/.test(text)) {
    findings.push({
      issue: "Avoid exclamation marks in formal resumes.",
      suggestion: "Replace '!' with a period for executive tone.",
      severity: "low",
    });
  }
  return findings;
}

function generateInterviewQuestionsLocal(role = "Software Engineer", skills = []) {
  const topSkill = skills[0] || "your core technical stack";
  const secondSkill = skills[1] || "system design";
  return [
    {
      category: "Technical",
      question: `Walk me through a challenging problem you solved using ${topSkill}. What trade-offs did you make?`,
      tip: "Use the STAR method: Situation, Task, Action, Result.",
    },
    {
      category: "Architecture",
      question: `How would you design a scalable feature involving ${secondSkill} for a ${role} team?`,
      tip: "Clarify requirements, bottlenecks, failure modes, and observability.",
    },
    {
      category: "Behavioral",
      question: "Tell me about a time you disagreed with a teammate or stakeholder on a priority. How did you resolve it?",
      tip: "Focus on data, empathy, and the outcome for the user.",
    },
    {
      category: "Impact",
      question: `In your most recent ${role} work, which achievement are you proudest of and how did you measure success?`,
      tip: "Stick strictly to real outcomes and metrics you can defend.",
    },
    {
      category: "Role Alignment",
      question: `What excites you most about this ${role} position, and what would you focus on in your first 90 days?`,
      tip: "Connect your past experience directly to the team's roadmap.",
    },
  ];
}

async function callOpenAI(prompt, system) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.35,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

async function callGroq(prompt, system) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.35,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

async function callGemini(prompt, system) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.35 },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

async function runLLM(prompt, system) {
  const active = aiProvider.getActiveProvider();
  if (active === "gemini") return { text: await callGemini(prompt, system), provider: "gemini" };
  if (active === "groq") return { text: await callGroq(prompt, system), provider: "groq" };
  if (active === "openai") return { text: await callOpenAI(prompt, system), provider: "openai" };
  return { text: null, provider: "local-smart-nlp" };
}

const aiProvider = {
  getActiveProvider() {
    const pref = (process.env.AI_PROVIDER || "").toLowerCase();
    if (pref === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
    if (pref === "groq" && process.env.GROQ_API_KEY) return "groq";
    if (pref === "openai" && process.env.OPENAI_API_KEY) return "openai";
    if (process.env.GEMINI_API_KEY) return "gemini";
    if (process.env.GROQ_API_KEY) return "groq";
    if (process.env.OPENAI_API_KEY) return "openai";
    return "local-smart-nlp";
  },

  async enhanceBullet(bullet) {
    const { text, provider } = await runLLM(
      `Rewrite this resume bullet with a strong action verb and clear impact. NEVER invent metrics or facts not present:\n"${bullet}"`,
      "You are a factual, concise career coach. Never fabricate numbers, companies, or achievements."
    );
    if (text) return { improved: text, provider };
    return { improved: enhanceBulletLocal(bullet), provider: "local-smart-nlp" };
  },

  async generateSummary(resume) {
    const { text, provider } = await runLLM(
      `Write a concise 2-3 sentence resume summary using ONLY this real data (do not fabricate metrics):\n${JSON.stringify(
        {
          title: resume.title,
          skills: resume.skills,
          experience: (resume.experience || []).slice(0, 2),
          education: (resume.education || []).slice(0, 1),
        }
      )}`,
      "You are a professional resume writer. Strictly use only facts provided by the user."
    );
    if (text) return { summary: text, provider };
    return { summary: generateSummaryLocal(resume), provider: "local-smart-nlp" };
  },

  async checkLanguage(text) {
    return { findings: checkWeakLanguageLocal(text), provider: "local-smart-nlp" };
  },

  async interviewQuestions(role, skills) {
    return {
      questions: generateInterviewQuestionsLocal(role, skills),
      provider: this.getActiveProvider(),
    };
  },
};

module.exports = aiProvider;
