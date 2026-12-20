import React, {
  useRef,
  forwardRef,
  useImperativeHandle,
  useMemo,
} from "react";
import html2pdf from "html2pdf.js";
import TemplateRenderer from "../Templates/TemplateRenderer";

const ResumePreview = forwardRef((props, ref) => {
  const {
    resumeData = {},
    selectedTemplate: selectedTemplateProp,
    selectedFont = "Arial, sans-serif",
    selectedColor = "#1E3A8A",
    theme = {},
    showDownloadButton = false,
    className = "",
  } = props;

  const contentRef = useRef(null);

  /* ================= TEMPLATE RESOLUTION ================= */
  const selectedTemplate = useMemo(() => {
    return (
      selectedTemplateProp ||
      localStorage.getItem("selectedTemplate") ||
      "professional"
    );
  }, [selectedTemplateProp]);

  /* ================= VALIDATION ================= */
  const isValidResume = useMemo(() => {
    return (
      resumeData &&
      typeof resumeData === "object" &&
      Object.keys(resumeData).length > 0 &&
      (resumeData.name || resumeData.sections?.length > 0)
    );
  }, [resumeData]);

  /* ================= PDF EXPORT ================= */
  const downloadPDF = async () => {
    if (!isValidResume || !contentRef.current) {
      alert("Resume data is incomplete");
      return;
    }

    const clone = contentRef.current.cloneNode(true);
    clone.style.maxHeight = "none";
    clone.style.overflow = "visible";

    clone
      .querySelectorAll("button, input, select, textarea")
      .forEach((el) => el.remove());

    const options = {
      margin: [10, 5],
      filename: `${(resumeData.name || "resume")
        .toLowerCase()
        .replace(/\s+/g, "_")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    await html2pdf().set(options).from(clone).save();
  };

  useImperativeHandle(ref, () => ({
    downloadPDF,
    isValidResume,
  }));

  /* ================= RENDER ================= */
  return (
    <>
      <div
        ref={contentRef}
        className={`w-full max-w-4xl mx-auto ${className}`}
        style={{ fontFamily: selectedFont }}
      >
        <TemplateRenderer
          selectedTemplate={selectedTemplate}
          resumeData={resumeData}
          theme={{
            font: selectedFont,
            color: selectedColor,
            ...theme,
          }}
        />
      </div>

      {showDownloadButton && (
        <div className="mt-4 text-center">
          <button
            onClick={downloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Download PDF
          </button>
        </div>
      )}
    </>
  );
});

export default ResumePreview;
