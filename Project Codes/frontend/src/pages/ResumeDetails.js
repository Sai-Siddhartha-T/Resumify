import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import html2pdf from "html2pdf.js";

const ResumeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const resumeRef = useRef(null);
  const { resume } = location.state || {};

  if (!resume) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
        <Card className="w-full max-w-md p-6 text-center">
          <h2 className="text-xl font-bold mb-4">No Resume Found</h2>
          <p className="mb-4">Please go back and select a resume to view.</p>
          <Button
            onClick={() => navigate("/view-resumes")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            View Saved Resumes
          </Button>
        </Card>
      </div>
    );
  }

  const resumeContent =
    typeof resume.content === "string"
      ? JSON.parse(resume.content)
      : resume.content;
  const customization =
    typeof resume.customization === "string"
      ? JSON.parse(resume.customization)
      : resume.customization;

  const sectionOrder = customization?.sectionOrder || [
    "personalInfo",
    "experience",
    "education",
    "projects",
    "skills",
  ];

  const downloadPDF = () => {
    const element = resumeRef.current;
    if (!element) return;

    const opt = {
      margin: 0.5,
      filename: `${resume.title.toLowerCase().replace(/\s/g, "_")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
      },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  const renderSection = (sectionKey) => {
    switch (sectionKey) {
      case "personalInfo":
        return (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-blue-600">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <p><strong>Name:</strong> {resumeContent.name || "Not specified"}</p>
              <p><strong>Email:</strong> {resumeContent.email || "Not specified"}</p>
              <p><strong>Phone:</strong> {resumeContent.phone || "Not specified"}</p>
              {resumeContent.linkedin && (
                <p>
                  <strong>LinkedIn:</strong>{" "}
                  <a
                    href={resumeContent.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline ml-1"
                  >
                    {resumeContent.linkedin}
                  </a>
                </p>
              )}
              {resumeContent.github && (
                <p>
                  <strong>GitHub:</strong>{" "}
                  <a
                    href={resumeContent.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline ml-1"
                  >
                    {resumeContent.github}
                  </a>
                </p>
              )}
            </div>
          </div>
        );

      case "experience":
        return (
          resumeContent.experience?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-green-600">Work Experience</h3>
              {resumeContent.experience.map((exp, index) => (
                <div key={index} className="mb-4 p-3 border rounded">
                  <p className="font-medium">{exp.role} at {exp.company}</p>
                  <p className="text-sm text-gray-600">{exp.duration}</p>
                  <p className="mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          )
        );

      case "education":
        return (
          resumeContent.education?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-purple-600">Education</h3>
              {resumeContent.education.map((edu, index) => (
                <div key={index} className="mb-3 p-3 border rounded">
                  <p className="font-medium">{edu.degree}</p>
                  <p>{edu.university}</p>
                  <p className="text-sm text-gray-600">{edu.year}</p>
                </div>
              ))}
            </div>
          )
        );

      case "projects":
        return (
          resumeContent.projects?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-orange-600">Projects</h3>
              {resumeContent.projects.map((project, index) => (
                <div key={index} className="mb-3 p-3 border rounded">
                  <p className="font-medium">{project.title}</p>
                  <p className="mb-2">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View Project
                    </a>
                  )}
                </div>
              ))}
            </div>
          )
        );

      case "skills":
        return (
          resumeContent.skills && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-pink-600">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {Array.isArray(resumeContent.skills) ? (
                  resumeContent.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                    {resumeContent.skills}
                  </span>
                )}
              </div>
            </div>
          )
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <Card
        ref={resumeRef}
        className="w-full max-w-3xl p-6 shadow-lg"
        style={{
          fontFamily: customization?.font,
          color: customization?.textColor || "black",
        }}
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          {resume.title}
        </h2>
        <CardContent>
          {sectionOrder.map((section) => (
            <React.Fragment key={section}>
              {renderSection(section)}
            </React.Fragment>
          ))}

          <div className="flex flex-col gap-3 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button
                onClick={() => navigate("/edit-resume", { state: { resume } })}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                Edit Resume
              </Button>
              <Button
                onClick={downloadPDF}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Download PDF
              </Button>
            </div>
            <Button
              onClick={() => navigate("/view-resumes")}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white"
            >
              Back to Resumes
            </Button>
            <Button
              onClick={() => navigate("/dashboard")}
              className="w-full bg-gray-700 hover:bg-gray-800 text-white"
            >
              Back to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResumeDetails;
