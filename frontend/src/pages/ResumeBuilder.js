import React, { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import ResumePreview from "../components/Customization/ResumePreview";

const API_BASE = "http://localhost:5000/api/auth";

const ResumeBuilder = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const resumePreviewRef = useRef(null);
  const [step, setStep] = useState(1);

  /* ================= TEMPLATE ================= */
  const selectedTemplate =
    location.state?.selectedTemplate ||
    localStorage.getItem("selectedTemplate") ||
    "professional";

  localStorage.setItem("selectedTemplate", selectedTemplate);

  /* ================= RESUME DATA ================= */
  const [resumeData, setResumeData] = useState({
    name: "",
    title: "",
    summary: "",
    contact: {
      email: "",
      phone: "",
      linkedin: "",
      github: "",
    },
    sections: ["Projects", "Experience", "Education", "Skills"],
    projects: [],
    experience: [],
    education: [],
    skills: [],
  });

  /* ================= CUSTOMIZATION ================= */
  const [customization, setCustomization] = useState({
    font: "Arial, sans-serif",
    color: "#1E3A8A",
  });

  const [loading, setLoading] = useState(false);

  /* ================= HELPERS ================= */
  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleBasicChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [name]: value },
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    const updated = [...resumeData[section]];
    updated[index] = { ...updated[index], [field]: value };
    setResumeData((prev) => ({ ...prev, [section]: updated }));
  };

  const addField = (section, template) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], template],
    }));
  };

  const removeField = (section, index) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  /* ================= SAVE ================= */
  const handleSubmit = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_BASE}/resumes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: "My Resume",
          content: resumeData,
          template: selectedTemplate,
        }),
      });

      if (!res.ok) throw new Error("Save failed");

      alert("Resume saved successfully");
      navigate("/dashboard");
    } catch {
      alert("Failed to save resume");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DOWNLOAD ================= */
  const handleDownloadPDF = async () => {
    await resumePreviewRef.current?.downloadPDF();
  };

  /* ================= RENDER ================= */
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Card className="mx-auto max-w-7xl p-6">
        <h2 className="mb-2 text-center text-2xl font-bold">
          Build Your Resume
        </h2>
        <p className="mb-4 text-center text-gray-600">
          Template: <strong>{selectedTemplate}</strong>
        </p>

        <div className="mb-4 flex gap-2">
          <Button onClick={() => navigate("/select-template")}>
            Change Template
          </Button>
          <Button onClick={handleDownloadPDF}>Download PDF</Button>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* LEFT */}
          <div className="lg:w-1/2 space-y-4">
            {step === 1 && (
              <>
                <Input name="name" placeholder="Full Name" onChange={handleBasicChange} />
                <Input name="title" placeholder="Professional Title" onChange={handleBasicChange} />
                <Input name="summary" placeholder="Summary" onChange={handleBasicChange} />
                <Input name="email" placeholder="Email" onChange={handleContactChange} />
                <Input name="phone" placeholder="Phone" onChange={handleContactChange} />
                <Input name="linkedin" placeholder="LinkedIn" onChange={handleContactChange} />
                <Input name="github" placeholder="GitHub" onChange={handleContactChange} />
              </>
            )}

            {step === 2 &&
              resumeData.projects.map((p, i) => (
                <Input
                  key={i}
                  value={p.title}
                  placeholder="Project title"
                  onChange={(e) =>
                    handleArrayChange("projects", i, "title", e.target.value)
                  }
                />
              ))}

            {step === 4 && (
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-green-600"
              >
                {loading ? "Saving..." : "Save Resume"}
              </Button>
            )}

            <div className="flex justify-between">
              {step > 1 && <Button onClick={prevStep}>Back</Button>}
              {step < 4 && <Button onClick={nextStep}>Next</Button>}
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:w-1/2">
            <ResumePreview
              ref={resumePreviewRef}
              resumeData={resumeData}
              selectedFont={customization.font}
              selectedColor={customization.color}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResumeBuilder;
