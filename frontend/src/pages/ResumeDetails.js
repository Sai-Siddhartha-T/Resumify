import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import DynamicResumePreview from "../components/Templates/DynamicResumePreview";
import { getTemplateById } from "../data/templatesRegistry";

const ResumeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const previewRef = useRef(null);

  const { resume } = location.state || {};

  if (!resume) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        <Card className="w-full max-w-md p-6 text-center">
          <h2 className="mb-4 text-xl font-bold">No Resume Found</h2>
          <Button onClick={() => navigate("/view-resumes")}>
            View Saved Resumes
          </Button>
        </Card>
      </div>
    );
  }

  // Normalize stored data
  const resumeData =
    typeof resume.content === "string"
      ? JSON.parse(resume.content)
      : resume.content;

  const customization =
    typeof resume.customization === "string"
      ? JSON.parse(resume.customization)
      : resume.customization || {};

  const template =
    resume.template ||
    localStorage.getItem("selectedTemplate") ||
    "modern-1";
  const templateConfig = getTemplateById(template);

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <h2 className="text-center text-2xl font-bold">
          {resume.title}
        </h2>

        {/* Resume Preview */}
        <div className="flex justify-center" ref={previewRef}>
          <DynamicResumePreview
            resume={resumeData}
            templateConfig={templateConfig}
            color={customization.color || templateConfig.accent}
            font={customization.font || templateConfig.font}
          />
        </div>

        {/* Actions */}
        <div className="grid gap-3 md:grid-cols-2">
          <Button
            className="bg-green-600 hover:bg-green-700"
            onClick={() =>
              navigate("/resume-builder", {
                state: { resume, selectedTemplate: template },
              })
            }
          >
            Edit Resume
          </Button>

          <Button
            className="bg-blue-600 hover:bg-blue-700"
            onClick={handleDownloadPDF}
          >
            Download PDF
          </Button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <Button
            variant="outline"
            onClick={() => navigate("/view-resumes")}
          >
            Back to Resumes
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeDetails;
