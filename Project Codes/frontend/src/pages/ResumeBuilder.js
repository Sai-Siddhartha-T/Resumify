import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import ResumePreview from "../components/Customization/ResumePreview";

const ResumeBuilder = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const resumePreviewRef = useRef(null);

  // Initialize state with proper default values
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    const defaultTemplate = { name: "professional", id: "template1" };
    try {
      return location.state?.selectedTemplate || defaultTemplate;
    } catch {
      return defaultTemplate;
    }
  });

  const [resumeData, setResumeData] = useState(() => {
    const defaults = {
      name: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      projects: [],
      experience: [],
      education: [],
      skills: "",
      sections: ["Projects", "Experience", "Education", "Skills"]
    };

    try {
      if (location.state?.resumeData) {
        return {
          ...defaults,
          ...location.state.resumeData,
          projects: Array.isArray(location.state.resumeData.projects) 
            ? location.state.resumeData.projects 
            : [],
          experience: Array.isArray(location.state.resumeData.experience)
            ? location.state.resumeData.experience
            : [],
          education: Array.isArray(location.state.resumeData.education)
            ? location.state.resumeData.education
            : []
        };
      }
      return defaults;
    } catch (error) {
      console.error("Error initializing resume data:", error);
      return defaults;
    }
  });

  const [customization, setCustomization] = useState({
    font: "Arial, sans-serif",
    color: "#1E3A8A",
    layout: "standard",
    sectionOrder: ["Projects", "Experience", "Education", "Skills"],
  });

  const [saveStatus, setSaveStatus] = useState({ loading: false, error: null });

  // Navigation functions
  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // Data validation
  const validateResumeData = (data) => {
    const errors = [];
    
    if (!data?.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
      errors.push("Full name is required (min 2 characters)");
    }
    
    if (!data?.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.push("Valid email is required");
    }

    const validateArrayField = (field, fieldName, requiredFields = []) => {
      if (!Array.isArray(field)) {
        errors.push(`${fieldName} must be an array`);
        return false;
      }
      
      field.forEach((item, i) => {
        requiredFields.forEach(field => {
          if (!item[field]) {
            errors.push(`${fieldName} ${i+1} is missing ${field}`);
          }
        });
      });
      
      return true;
    };

    if (data.projects) validateArrayField(data.projects, "Project", ["title"]);
    if (data.experience) validateArrayField(data.experience, "Experience", ["company", "role"]);
    if (data.education) validateArrayField(data.education, "Education", ["degree", "university"]);

    return {
      isValid: errors.length === 0,
      errors
    };
  };

  // Change handlers
  const handleChange = (e, index, section) => {
    const { name, value } = e.target;
    
    if (section && Array.isArray(resumeData[section])) {
      const updatedSection = [...resumeData[section]];
      if (updatedSection[index]) {
        updatedSection[index] = { ...updatedSection[index], [name]: value };
        setResumeData({ ...resumeData, [section]: updatedSection });
      }
    } else {
      setResumeData({ ...resumeData, [name]: value });
    }
  };

  const addField = (section, newField) => {
    if (!resumeData[section] || !Array.isArray(resumeData[section])) {
      setResumeData(prev => ({ ...prev, [section]: [newField] }));
    } else {
      setResumeData(prev => ({
        ...prev,
        [section]: [...prev[section], newField]
      }));
    }
  };

  const removeField = (section, index) => {
    if (resumeData[section] && Array.isArray(resumeData[section])) {
      const updatedSection = resumeData[section].filter((_, i) => i !== index);
      setResumeData({ ...resumeData, [section]: updatedSection });
    }
  };

  const handleDownloadPDF = async () => {
    const validation = validateResumeData(resumeData);
    if (!validation.isValid) {
      alert(`Cannot generate PDF:\n${validation.errors.join('\n')}`);
      return;
    }

    try {
      if (resumePreviewRef.current?.downloadPDF) {
        await resumePreviewRef.current.downloadPDF();
      } else {
        throw new Error("PDF generation not available");
      }
    } catch (error) {
      console.error("Download failed:", error);
      alert(`PDF generation failed: ${error.message}`);
    }
  };

  const handleSubmit = async () => {
    const validation = validateResumeData(resumeData);
    if (!validation.isValid) {
      alert(`Please fix these issues:\n${validation.errors.join('\n')}`);
      return;
    }

    setSaveStatus({ loading: true, error: null });
    
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch("http://localhost:5000/api/auth/save-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: "My Resume",
          content: JSON.stringify(resumeData),
          customization: JSON.stringify(customization),
          template: selectedTemplate,
          createdAt: new Date().toISOString()
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save resume");
      }

      alert("Resume saved successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Save error:", error);
      setSaveStatus({ loading: false, error: error.message });
      alert(`Save failed: ${error.message}`);
    } finally {
      setSaveStatus(prev => ({ ...prev, loading: false }));
    }
  };

  // Simple error fallback component (replacing react-error-boundary)
  const PreviewErrorFallback = ({ error, onRetry }) => (
    <div className="bg-red-50 border border-red-200 p-4 rounded">
      <h3 className="text-red-600 font-medium">Preview Error</h3>
      <p className="text-red-700 mb-2">{error.message}</p>
      <Button onClick={onRetry} variant="outline" size="sm">
        Try Again
      </Button>
    </div>
  );

  // State for preview error handling
  const [previewError, setPreviewError] = useState(null);

  const resetPreview = () => {
    setPreviewError(null);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <Card className="w-full max-w-7xl mx-auto p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-4">Build Your Resume</h2>
        <p className="text-center text-gray-600 mb-2">
          Using <strong>{selectedTemplate?.name || "professional"}</strong> template
        </p>
        
        <div className="flex gap-2 mb-4">
          <Button 
            className="bg-gray-600 text-white" 
            onClick={() => navigate("/select-template", { state: { resumeData } })}
          >
            Change Template
          </Button>
          <Button 
            className="bg-blue-600 text-white" 
            onClick={handleDownloadPDF}
            disabled={saveStatus.loading}
          >
            {saveStatus.loading ? "Processing..." : "Download PDF"}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel: Customization + Form */}
          <div className="lg:w-1/2 space-y-6">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Customization</h3>
              <div className="space-y-2">
                <div>
                  <label className="block text-sm font-medium">Font</label>
                  <select 
                    name="font" 
                    value={customization.font} 
                    onChange={(e) => setCustomization({...customization, font: e.target.value})} 
                    className="w-full p-2 border rounded"
                  >
                    <option value="Arial, sans-serif">Arial</option>
                    <option value="'Times New Roman', serif">Times New Roman</option>
                    <option value="'Courier New', monospace">Courier New</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium">Theme Color</label>
                  <input 
                    type="color" 
                    name="color" 
                    value={customization.color} 
                    onChange={(e) => setCustomization({...customization, color: e.target.value})} 
                    className="w-full h-10 p-1 rounded" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Section Order</label>
                  {customization.sectionOrder.map((section, index) => (
                    <select 
                      key={index} 
                      value={section} 
                      onChange={(e) => {
                        const newOrder = [...customization.sectionOrder];
                        newOrder[index] = e.target.value;
                        setCustomization({...customization, sectionOrder: newOrder});
                      }} 
                      className="w-full p-2 mb-1 border rounded"
                    >
                      {["Projects", "Experience", "Education", "Skills"].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Personal Information</h3>
                <Input name="name" value={resumeData.name} onChange={handleChange} placeholder="Full Name" required />
                <Input name="email" value={resumeData.email} onChange={handleChange} placeholder="Email" type="email" required />
                <Input name="phone" value={resumeData.phone} onChange={handleChange} placeholder="Phone Number" />
                <Input name="linkedin" value={resumeData.linkedin} onChange={handleChange} placeholder="LinkedIn Profile" type="url" />
                <Input name="github" value={resumeData.github} onChange={handleChange} placeholder="GitHub Profile" type="url" />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Projects</h3>
                {resumeData.projects?.map((project, index) => (
                  <div key={index} className="space-y-2 border-b pb-4 mb-4">
                    <Input name="title" value={project.title} onChange={(e) => handleChange(e, index, "projects")} placeholder="Project Title" required />
                    <Input name="description" value={project.description} onChange={(e) => handleChange(e, index, "projects")} placeholder="Project Description" />
                    <Input name="link" value={project.link} onChange={(e) => handleChange(e, index, "projects")} placeholder="Project URL" type="url" />
                    <Button variant="destructive" size="sm" onClick={() => removeField("projects", index)}>
                      Remove Project
                    </Button>
                  </div>
                ))}
                <Button onClick={() => addField("projects", { title: "", description: "", link: "" })}>
                  Add Project
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Work Experience</h3>
                {resumeData.experience?.map((exp, index) => (
                  <div key={index} className="space-y-2 border-b pb-4 mb-4">
                    <Input name="company" value={exp.company} onChange={(e) => handleChange(e, index, "experience")} placeholder="Company Name" required />
                    <Input name="role" value={exp.role} onChange={(e) => handleChange(e, index, "experience")} placeholder="Your Role" required />
                    <Input name="duration" value={exp.duration} onChange={(e) => handleChange(e, index, "experience")} placeholder="Duration (e.g. Jan 2020 - Present)" />
                    <Input name="description" value={exp.description} onChange={(e) => handleChange(e, index, "experience")} placeholder="Description" />
                    <Button variant="destructive" size="sm" onClick={() => removeField("experience", index)}>
                      Remove Experience
                    </Button>
                  </div>
                ))}
                <Button onClick={() => addField("experience", { company: "", role: "", duration: "", description: "" })}>
                  Add Experience
                </Button>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Education</h3>
                {resumeData.education?.map((edu, index) => (
                  <div key={index} className="space-y-2 border-b pb-4 mb-4">
                    <Input name="degree" value={edu.degree} onChange={(e) => handleChange(e, index, "education")} placeholder="Degree" required />
                    <Input name="university" value={edu.university} onChange={(e) => handleChange(e, index, "education")} placeholder="University" required />
                    <Input name="year" value={edu.year} onChange={(e) => handleChange(e, index, "education")} placeholder="Year of Completion" />
                    <Button variant="destructive" size="sm" onClick={() => removeField("education", index)}>
                      Remove Education
                    </Button>
                  </div>
                ))}
                <Button onClick={() => addField("education", { degree: "", university: "", year: "" })}>
                  Add Education
                </Button>

                <div className="pt-4">
                  <h3 className="text-lg font-semibold mb-2">Skills</h3>
                  <Input 
                    name="skills" 
                    value={resumeData.skills} 
                    onChange={handleChange} 
                    placeholder="List your skills (comma separated)" 
                  />
                  <p className="text-sm text-gray-500 mt-1">Example: React, Node.js, MongoDB</p>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <Button onClick={prevStep} disabled={saveStatus.loading}>
                  Back
                </Button>
              )}
              {step < 4 ? (
                <Button onClick={nextStep} disabled={saveStatus.loading}>
                  Next
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={saveStatus.loading}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {saveStatus.loading ? "Saving..." : "Save Resume"}
                </Button>
              )}
            </div>

            {saveStatus.error && (
              <div className="bg-red-50 border border-red-200 p-3 rounded">
                <p className="text-red-600">{saveStatus.error}</p>
              </div>
            )}
          </div>

          {/* Right Panel: Resume Preview */}
          <div className="lg:w-1/2">
            {previewError ? (
              <PreviewErrorFallback 
                error={previewError} 
                onRetry={resetPreview}
              />
            ) : (
              <ResumePreview
                ref={resumePreviewRef}
                resumeData={resumeData}
                selectedFont={customization.font}
                selectedColor={customization.color}
                theme={{ layout: customization.layout }}
                showDownloadButton={false}
                onError={(error) => setPreviewError(error)}
              />
            )}
          </div>
        </div>
      </Card>

      <Button 
        onClick={() => navigate("/dashboard")} 
        className="mt-6 bg-gray-600 text-white"
        disabled={saveStatus.loading}
      >
        Back to Dashboard
      </Button>
    </div>
  );
};

export default ResumeBuilder;