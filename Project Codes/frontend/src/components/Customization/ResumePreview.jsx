import React, { useRef, forwardRef, useImperativeHandle, useMemo } from "react";
import TemplateRenderer from "../Templates/TemplateRenderer";
import templateNameAlias from "../../utils/templateAlias";
import html2pdf from "html2pdf.js";

const ResumePreview = forwardRef((props, ref) => {
  const {
    resumeData = {},
    selectedFont = "sans-serif",
    selectedColor = "#1E3A8A",
    uploadedPhoto = null,
    theme = {},
    showDownloadButton = false,
    className = "",
  } = props;

  const contentRef = useRef(null);

  const resumeClassMap = {
    template1: "bg-white text-gray-900 p-6 rounded-xl shadow-md",
    template2: "bg-gray-50 text-gray-800 p-6 border-l-4 border-blue-600",
    template3: "bg-blue-50 text-blue-900 p-6 rounded-lg",
    template4: "bg-gray-900 text-gray-100 p-6 rounded-lg",
    template5: "bg-gradient-to-r from-green-50 to-green-100 p-6 shadow-sm",
    template6: "bg-yellow-50 text-yellow-900 p-6 border-l-4 border-yellow-500",
    template7: "bg-white text-gray-900 p-6 border border-gray-200 shadow-sm rounded-md",
    template8: "bg-indigo-50 text-indigo-900 p-6 border-l-4 border-indigo-600",
    template9: "bg-red-50 text-red-900 p-6 rounded-lg border-l-4 border-red-600",
    template10: "bg-teal-50 text-teal-900 p-6 shadow rounded border-l-4 border-teal-600",
    template11: "bg-white text-gray-900 p-6 border-t-4 border-purple-600 rounded-md",
    template12: "bg-gray-800 text-gray-100 p-6 shadow-xl rounded-lg",
    template13: "bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 p-6 rounded-lg shadow",
    template14: "bg-lime-50 text-lime-900 p-6 border-l-4 border-lime-600 rounded",
    template15: "bg-pink-50 text-pink-900 p-6 rounded-lg border-l-4 border-pink-600",
  };

  const selectedTemplate = useMemo(() => {
    try {
      const stored = localStorage.getItem("selectedTemplate");
      return stored && resumeClassMap[stored] ? stored : "professional";
    } catch (error) {
      console.error("Error accessing localStorage:", error);
      return "professional";
    }
  }, []);

  const resumeClass = resumeClassMap[selectedTemplate] || resumeClassMap.template1;

  const isValidResume = useMemo(() => {
    return (
      resumeData &&
      typeof resumeData === 'object' &&
      Object.keys(resumeData).length > 0 &&
      (resumeData.name || (resumeData.sections && resumeData.sections.length > 0))
    );
  }, [resumeData]);

  const downloadPDF = async () => {
    if (!isValidResume) {
      alert("Cannot generate PDF: Resume data is incomplete or missing.");
      return;
    }

    const element = contentRef.current;
    if (!element) {
      alert("PDF Generation Error: No content element found.");
      return;
    }

    const tempContainer = document.createElement("div");
    tempContainer.style.position = "fixed";
    tempContainer.style.left = "-9999px";
    document.body.appendChild(tempContainer);

    try {
      const clonedElement = element.cloneNode(true);
      tempContainer.appendChild(clonedElement);

      clonedElement.querySelectorAll("button, a, input, select, textarea").forEach(el => el.remove());
      clonedElement.querySelectorAll("[style*='position: sticky']").forEach(el => el.style.position = "static");

      const opt = {
        margin: [10, 5],
        filename: `${(resumeData?.name || "resume").toLowerCase().replace(/\s+/g, "_")}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          scrollX: 0,
          scrollY: 0,
          windowWidth: clonedElement.scrollWidth,
          windowHeight: clonedElement.scrollHeight,
          ignoreElements: (element) => element.classList.contains("no-export"),
        },
        jsPDF: { 
          unit: "mm", 
          format: "a4", 
          orientation: "portrait",
          compress: true
        }
      };

      await html2pdf()
        .set(opt)
        .from(clonedElement)
        .save();

      console.log("PDF generated successfully");
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("PDF Generation Failed: " + (err.message || "An error occurred"));
    } finally {
      document.body.removeChild(tempContainer);
    }
  };

  useImperativeHandle(ref, () => ({
    downloadPDF,
    isValidResume,
  }));

  const renderListSection = (title, data, renderItem) => {
    if (!data || !Array.isArray(data) || data.length === 0) return null;
    
    return (
      <section className="mb-6">
        <h3 className="font-semibold text-xl mb-3" style={{ color: selectedColor }}>
          {title}
        </h3>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="border-l-2 pl-4 border-gray-200">
              {renderItem(item)}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderBulletSection = (title, data) => {
    if (!data || (Array.isArray(data) && data.length === 0)) return null;
    
    const items = Array.isArray(data) ? data : [data];
    return (
      <section className="mb-6">
        <h3 className="font-semibold text-xl mb-3" style={{ color: selectedColor }}>
          {title}
        </h3>
        <ul className="list-disc list-inside space-y-1">
          {items.filter(Boolean).map((item, i) => (
            <li key={i} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      </section>
    );
  };

  const sectionComponents = {
    Projects: () => renderListSection("Projects", resumeData.projects, (item) => (
      <div className="mb-4">
        <div className="flex justify-between items-start">
          <strong className="text-lg">{item.title}</strong>
          {item.date && <span className="text-sm text-gray-500">{item.date}</span>}
        </div>
        {item.description && (
          <p className="mt-1 text-gray-700">{item.description}</p>
        )}
        {item.link && (
          <a
            href={item.link.startsWith('http') ? item.link : `https://${item.link}`}
            className="text-blue-600 hover:underline inline-block mt-1 text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.link.replace(/^https?:\/\//, '')}
          </a>
        )}
      </div>
    )),
    Experience: () => renderListSection("Experience", resumeData.experience, (item) => (
      <div className="mb-4">
        <div className="flex justify-between items-start">
          <div>
            <strong className="text-lg">{item.role}</strong>
            {item.company && <span className="ml-2">at {item.company}</span>}
          </div>
          {item.duration && <span className="text-sm text-gray-500">{item.duration}</span>}
        </div>
        {item.location && <div className="text-sm text-gray-500">{item.location}</div>}
        {item.description && (
          <p className="mt-2 text-gray-700">{item.description}</p>
        )}
      </div>
    )),
    Education: () => renderListSection("Education", resumeData.education, (item) => (
      <div className="mb-4">
        <div className="flex justify-between items-start">
          <div>
            <strong className="text-lg">{item.degree}</strong>
            {item.university && <span className="ml-2">- {item.university}</span>}
          </div>
          {item.year && <span className="text-sm text-gray-500">{item.year}</span>}
        </div>
        {item.gpa && <div className="text-sm text-gray-500">GPA: {item.gpa}</div>}
      </div>
    )),
    Skills: () => {
      const skills = Array.isArray(resumeData.skills)
        ? resumeData.skills
        : typeof resumeData.skills === "string"
          ? resumeData.skills.split(",").map(s => s.trim()).filter(Boolean)
          : [];
      
      if (skills.length === 0) return null;
      
      return (
        <section className="mb-6">
          <h3 className="font-semibold text-xl mb-3" style={{ color: selectedColor }}>
            Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span 
                key={i} 
                className="px-3 py-1 rounded-full text-sm"
                style={{ backgroundColor: `${selectedColor}20`, color: selectedColor }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      );
    },
    Certifications: () => renderBulletSection("Certifications", resumeData.certifications),
    Awards: () => renderBulletSection("Awards", resumeData.awards),
    Languages: () => renderBulletSection("Languages", resumeData.languages),
    Summary: () => {
      if (!resumeData.summary) return null;
      return (
        <section className="mb-6">
          <h3 className="font-semibold text-xl mb-3" style={{ color: selectedColor }}>
            Summary
          </h3>
          <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
        </section>
      );
    }
  };

  const renderDefaultLayout = () => (
    <div
      className={`w-full max-w-3xl mx-auto font-${selectedFont} ${resumeClass} ${className}`}
      style={{
        borderLeft: `6px solid ${selectedColor}`,
        maxHeight: "80vh",
        overflowY: "auto",
      }}
      ref={contentRef}
    >
      {resumeData.name && (
        <header className="mb-6">
          <h1 className="text-3xl font-bold">{resumeData.name}</h1>
          {resumeData.title && <p className="text-gray-600">{resumeData.title}</p>}
          {resumeData.contact && (
            <div className="text-sm mt-2 text-gray-600">
              {Object.entries(resumeData.contact).map(([key, value]) => (
                <p key={key}>
                  <strong>{key}: </strong>{value}
                </p>
              ))}
            </div>
          )}
        </header>
      )}

      {resumeData.sections && resumeData.sections.map(section => {
        const SectionComponent = sectionComponents[section];
        return SectionComponent ? <SectionComponent key={section} /> : null;
      })}
    </div>
  );

  return (
    <>
      {renderDefaultLayout()}
      {showDownloadButton && (
        <div className="mt-4 text-center">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
            onClick={downloadPDF}
          >
            Download PDF
          </button>
        </div>
      )}
    </>
  );
});

export default ResumePreview;
