// Real-time ATS Score & Job Description Keyword Matcher
const ACTION_VERBS = [
  "led", "built", "designed", "developed", "launched", "scaled", "optimized",
  "increased", "reduced", "improved", "automated", "architected", "delivered",
  "managed", "mentored", "spearheaded", "streamlined", "generated", "achieved",
  "engineered", "implemented", "accelerated", "transformed", "drove", "created",
];

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "will", "your", "have",
  "are", "you", "our", "can", "all", "not", "but", "was", "were", "has", "had",
  "been", "their", "they", "what", "when", "who", "how", "more", "about", "into",
  "over", "such", "also", "other", "than", "then", "them", "these", "those",
  "work", "working", "team", "role", "job", "experience", "years", "strong",
  "ability", "skills", "required", "preferred", "including", "using", "across",
]);

export function extractKeywords(text = "") {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  const freq = {};
  for (const w of words) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([w]) => w);
}

export function resumeToPlainText(resume = {}) {
  const parts = [
    resume.name,
    resume.title,
    resume.summary,
    resume.contact?.email,
    resume.contact?.phone,
    resume.contact?.location,
    ...(resume.skills || []),
    ...(resume.experience || []).flatMap((e) => [e.role, e.company, e.description]),
    ...(resume.education || []).flatMap((e) => [e.degree, e.school, e.details]),
    ...(resume.projects || []).flatMap((p) => [p.title, p.tech, p.description]),
    ...(resume.certifications || []).map((c) => `${c.name || ""} ${c.issuer || ""}`),
  ];
  return parts.filter(Boolean).join(" ").toLowerCase();
}

export function analyzeATS(resume = {}, jobDescription = "") {
  const checks = [];
  let score = 0;

  // 1. Contact info (15 pts)
  const hasContact = Boolean(resume.name && resume.contact?.email && resume.contact?.phone);
  checks.push({
    label: "Complete contact details (Name, Email, Phone)",
    passed: hasContact,
    tip: "Include your full name, professional email, and phone number.",
  });
  if (hasContact) score += 15;

  // 2. Summary (15 pts)
  const summaryWords = (resume.summary || "").trim().split(/\s+/).filter(Boolean).length;
  const hasGoodSummary = summaryWords >= 20 && summaryWords <= 120;
  checks.push({
    label: `Professional summary (${summaryWords} words; ideal 20–120)`,
    passed: hasGoodSummary,
    tip: "Write a punchy 2–4 sentence summary highlighting your impact and target role.",
  });
  if (hasGoodSummary) score += 15;
  else if (summaryWords > 0) score += 7;

  // 3. Experience (25 pts)
  const expCount = (resume.experience || []).filter((e) => e.role || e.company).length;
  const hasExp = expCount >= 1;
  checks.push({
    label: `Work experience entries (${expCount})`,
    passed: hasExp,
    tip: "Add at least one relevant role with measurable achievements.",
  });
  if (hasExp) score += 15;

  const fullText = resumeToPlainText(resume);
  const hasMetrics = /\d+%|\$\d+|\d+\+/.test(fullText);
  checks.push({
    label: "Quantified impact metrics (%, $, numbers)",
    passed: hasMetrics,
    tip: "Add numbers like 'Increased conversion by 28%' or 'Built API serving 10k+ users'.",
  });
  if (hasMetrics) score += 10;

  // 4. Action verbs (15 pts)
  const usedVerbs = ACTION_VERBS.filter((v) => fullText.includes(v));
  const hasVerbs = usedVerbs.length >= 3;
  checks.push({
    label: `Strong action verbs used (${usedVerbs.length}/3+ recommended)`,
    passed: hasVerbs,
    tip: "Start bullet points with verbs like Led, Built, Optimized, Launched, or Scaled.",
  });
  if (hasVerbs) score += 15;
  else score += Math.min(usedVerbs.length * 4, 12);

  // 5. Skills (15 pts)
  const skillCount = (resume.skills || []).filter(Boolean).length;
  const hasSkills = skillCount >= 5;
  checks.push({
    label: `Skills listed (${skillCount}/5+ recommended)`,
    passed: hasSkills,
    tip: "List 6–12 core technical and domain skills matching your target job.",
  });
  if (hasSkills) score += 15;
  else score += Math.min(skillCount * 2, 10);

  // 6. Education (15 pts)
  const eduCount = (resume.education || []).filter((e) => e.school || e.degree).length;
  const hasEdu = eduCount >= 1;
  checks.push({
    label: `Education section (${eduCount})`,
    passed: hasEdu,
    tip: "Include your degree, institution, and graduation year.",
  });
  if (hasEdu) score += 15;

  // Job Description Keyword Match (bonus / detailed breakdown)
  let matchedKeywords = [];
  let missingKeywords = [];
  let matchPercent = null;
  if (jobDescription.trim().length > 10) {
    const jdKeywords = extractKeywords(jobDescription);
    matchedKeywords = jdKeywords.filter((k) => fullText.includes(k));
    missingKeywords = jdKeywords.filter((k) => !fullText.includes(k));
    matchPercent = jdKeywords.length
      ? Math.round((matchedKeywords.length / jdKeywords.length) * 100)
      : 0;
  }

  return {
    score: Math.min(score, 100),
    checks,
    matchedKeywords,
    missingKeywords,
    matchPercent,
  };
}

export const BULLET_ENHANCERS = [
  "Led cross-functional team to deliver [feature], reducing latency by 35%.",
  "Architected scalable REST APIs serving 50,000+ monthly active users with 99.9% uptime.",
  "Automated CI/CD deployment pipeline, cutting release time from 2 hours to 12 minutes.",
  "Optimized database queries and caching layer, saving $1,200/month in cloud costs.",
  "Mentored 4 junior developers through code reviews, pairing, and design docs.",
];
