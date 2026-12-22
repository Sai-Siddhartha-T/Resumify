/**
 * Clean Word-compatible (.doc) HTML document export for Resumify.
 * Opens natively in Microsoft Word, Google Docs, and LibreOffice Writer.
 */
export function exportResumeToDocx(resume = {}, filename = "resume.doc") {
  const esc = (s = "") =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const expHtml = (resume.experience || [])
    .map(
      (e) => `
      <div style="margin-bottom:10pt;">
        <p style="margin:0;font-weight:bold;">${esc(e.role)} — ${esc(e.company)} <span style="font-weight:normal;color:#555;">(${esc(e.period)})</span></p>
        <p style="margin:3pt 0 0 0;white-space:pre-line;">${esc(e.description)}</p>
      </div>`
    )
    .join("");

  const eduHtml = (resume.education || [])
    .map(
      (e) => `
      <p style="margin:0 0 6pt 0;"><strong>${esc(e.degree)}</strong>, ${esc(e.school)} (${esc(e.period)})${e.details ? ` — ${esc(e.details)}` : ""}</p>`
    )
    .join("");

  const projHtml = (resume.projects || [])
    .map(
      (p) => `
      <div style="margin-bottom:8pt;">
        <p style="margin:0;font-weight:bold;">${esc(p.title)}${p.tech ? ` <span style="font-weight:normal;color:#555;">| ${esc(p.tech)}</span>` : ""}</p>
        <p style="margin:2pt 0 0 0;">${esc(p.description)}</p>
      </div>`
    )
    .join("");

  const html = `
  <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'>
  <head><meta charset='utf-8'><title>${esc(resume.name || "Resume")}</title></head>
  <body style="font-family:Calibri,Arial,sans-serif;font-size:10.5pt;color:#111;line-height:1.4;">
    <h1 style="margin:0;font-size:20pt;color:#1e3a8a;">${esc(resume.name)}</h1>
    <p style="margin:2pt 0 4pt 0;font-size:12pt;font-weight:bold;color:#334155;">${esc(resume.title)}</p>
    <p style="margin:0 0 12pt 0;font-size:9.5pt;color:#475569;">
      ${[resume.contact?.email, resume.contact?.phone, resume.contact?.location, resume.contact?.linkedin, resume.contact?.github]
        .filter(Boolean)
        .map(esc)
        .join(" | ")}
    </p>
    ${resume.summary ? `<h2 style="font-size:11pt;text-transform:uppercase;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:2pt;">Summary</h2><p>${esc(resume.summary)}</p>` : ""}
    ${expHtml ? `<h2 style="font-size:11pt;text-transform:uppercase;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:2pt;">Experience</h2>${expHtml}` : ""}
    ${projHtml ? `<h2 style="font-size:11pt;text-transform:uppercase;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:2pt;">Projects</h2>${projHtml}` : ""}
    ${eduHtml ? `<h2 style="font-size:11pt;text-transform:uppercase;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:2pt;">Education</h2>${eduHtml}` : ""}
    ${(resume.skills || []).length ? `<h2 style="font-size:11pt;text-transform:uppercase;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:2pt;">Skills</h2><p>${esc(resume.skills.join(", "))}</p>` : ""}
  </body></html>`;

  const blob = new Blob(["\ufeff", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
