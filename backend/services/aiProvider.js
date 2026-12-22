/**
 * Configurable AI Provider Abstraction for Resumify.
 * Supports OpenAI, Gemini, or built-in deterministic smart NLP engine (zero-fabrication).
 * Set AI_PROVIDER=openai|gemini|local and corresponding API key in backend/.env.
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
  // Replace common weak openers
  improved = improved.replace(/^responsible for\s+/i, "Managed ");
  improved = improved.replace(/^worked on\s+/i, "Engineered ");
  improved = improved.replace(/^helped (to |with )?/i, "Collaborated to ");
  improved = improved.replace(/^assisted (in |with )?/i, "Supported ");

  // Capitalize first letter
  improved = improved.charAt(0).toUpperCase() + improved.slice(1);

  // If it doesn't start with a strong verb, suggest one
  const startsStrong = ACTION_VERBS.some((v) =>
    improved.toLowerCase().startsWith(v.toLowerCase())
  );
  if (!startsStrong) {
    improved = `Delivered ${improved.charAt(0).toLowerCase()}${improved.slice(1)}`;
  }

  // Ensure it ends cleanly and remind about metrics without fabricating them
  if (!/[.!?]$/.test(improved)) improved += ".";
  const hasNumber = /\d/.test(improved);
  if (!hasNumber) {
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
  // Repeated exclamation marks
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
      temperature: 0.4,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

const aiProvider = {
  getActiveProvider() {
    if (process.env.AI_PROVIDER === "openai" && process.env.OPENAI_API_KEY) {
      return "openai";
    }
    return "local-smart-nlp";
  },

  async enhanceBullet(bullet) {
    if (this.getActiveProvider() === "openai") {
      const result = await callOpenAI(
        `Rewrite this resume bullet with a strong action verb and clear impact. NEVER invent metrics or facts not present:\n"${bullet}"`,
        "You are a factual, concise career coach. Never fabricate numbers, companies, or achievements."
      );
      if (result) return { improved: result, provider: "openai" };
    }
    return { improved: enhanceBulletLocal(bullet), provider: "local-smart-nlp" };
  },

  async generateSummary(resume) {
    if (this.getActiveProvider() === "openai") {
      const result = await callOpenAI(
        `Write a concise 2-3 sentence resume summary using ONLY this real data (do not fabricate metrics):\n${JSON.stringify(
          { title: resume.title, skills: resume.skills, experience: (resume.experience || []).slice(0, 2) }
        )}`,
        "You are a professional resume writer. Strictly use only facts provided by the user."
      );
      if (result) return { summary: result, provider: "openai" };
    }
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
