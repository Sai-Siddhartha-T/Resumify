import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import ResumePreview from "../components/Customization/ResumePreview";
import { ArrowLeft } from "lucide-react"; // Import an icon for the back button

const ViewResumes = () => {
  const [resumes, setResumes] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const previewRefs = useRef({});

  const isLegacyResume = (resume) => {
    if (!resume || resume.id == null) return false;
    const idString = String(resume.id);
    return idString.startsWith('legacy-');
  };

  const handleDownload = async (resumeId) => {
    const resume = resumes.find(r => r.id === resumeId);
    if (!resume) return;

    setLoadingId(resumeId);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      previewRefs.current[resumeId]?.downloadPDF?.();
    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setLoadingId(null);
    }
  };

  const validateAndNormalizeResume = (resume) => {
    try {
      if (!resume || typeof resume !== 'object') {
        return { isValid: false, error: "Invalid resume structure" };
      }

      const normalizedResume = { ...resume };
      normalizedResume.id = String(normalizedResume.id || `legacy-${Date.now()}-${Math.floor(Math.random() * 1000)}`);
      
      if (typeof normalizedResume.content === 'string') {
        try {
          normalizedResume.resumeData = JSON.parse(normalizedResume.content);
        } catch (e) {
          return { isValid: false, error: "Invalid resume content format" };
        }
      } else if (typeof normalizedResume.resumeData !== 'object') {
        return { isValid: false, error: "Missing resume data" };
      }

      normalizedResume.title = normalizedResume.title || "Untitled Resume";
      normalizedResume.createdAt = normalizedResume.createdAt || new Date().toISOString();
      
      return { 
        isValid: true, 
        resume: normalizedResume,
        wasLegacy: !resume.id
      };
    } catch (error) {
      return { isValid: false, error: "Error processing resume" };
    }
  };

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setFetching(true);
        setError(null);
        
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch("http://localhost:5000/api/auth/resumes", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const data = await response.json();
        if (!data?.resumes) throw new Error("Invalid response format");

        const processedResumes = data.resumes.map(validateAndNormalizeResume);
        const validResumes = processedResumes.filter(r => r.isValid).map(r => r.resume);
        const invalidResumes = processedResumes.filter(r => !r.isValid);

        if (validResumes.length > 0) {
          setResumes(validResumes);
        } else if (data.resumes.length > 0) {
          setError({
            type: "data",
            message: "Some resumes require correction",
            details: {
              total: data.resumes.length,
              invalid: invalidResumes.length,
              sampleError: invalidResumes[0]?.error || "Unknown error",
              sampleResume: data.resumes[0]
            }
          });
        }
      } catch (error) {
        setError({
          type: "network",
          message: error.message.includes("Failed to fetch") 
            ? "Network error - please check your connection"
            : error.message
        });
      } finally {
        setFetching(false);
      }
    };

    fetchResumes();
  }, [navigate]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <Card className="w-full max-w-6xl p-6 shadow-lg">
        {/* Header with back button */}
        <div className="flex justify-between items-center mb-6">
          <Button 
            variant="outline" 
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Button>
          <h2 className="text-2xl font-bold text-center flex-1">Your Saved Resumes</h2>
          <div className="w-[120px]"> {/* Spacer for balance */}
            {resumes.length > 0 && (
              <Button 
                onClick={() => navigate("/create-resume")}
                className="hidden md:block"
              >
                New Resume
              </Button>
            )}
          </div>
        </div>

        <CardContent>
          {fetching ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">Loading your resumes...</p>
              <div className="animate-pulse flex justify-center">
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className={
                error.type === "network" 
                  ? "bg-orange-50 border border-orange-200 p-4 rounded-lg mb-4"
                  : "bg-red-50 border border-red-200 p-4 rounded-lg mb-4"
              }>
                <h3 className={
                  error.type === "network" 
                    ? "font-medium mb-2 text-orange-600" 
                    : "font-medium mb-2 text-red-600"
                }>
                  {error.type === "network" ? "Network Error" : "Data Issue Detected"}
                </h3>
                <p className="mb-2">{error.message}</p>
                {error.details?.invalid > 0 && (
                  <p className="text-sm">
                    {error.details.invalid} of {error.details.total} resumes need attention
                  </p>
                )}
              </div>
              <div className="flex justify-center gap-4">
                <Button onClick={() => window.location.reload()} variant="default">
                  Retry
                </Button>
                <Button onClick={() => navigate("/create-resume")} variant="outline">
                  Create New Resume
                </Button>
              </div>
            </div>
          ) : resumes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">You haven't created any resumes yet</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button 
                  onClick={() => navigate("/dashboard")}
                  variant="outline"
                >
                  Back to Dashboard
                </Button>
                <Button 
                  onClick={() => navigate("/create-resume")}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Create Your First Resume
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {resumes.map((resume) => (
                <div key={resume.id} className="p-4 border rounded-lg shadow-sm bg-white">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{resume.title}</h3>
                      <p className="text-sm text-gray-500">
                        Created: {new Date(resume.createdAt).toLocaleDateString()}
                        {isLegacyResume(resume) && (
                          <span className="ml-2 text-orange-500">(Legacy)</span>
                        )}
                      </p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <Button
                        onClick={() => handleDownload(resume.id)}
                        disabled={loadingId === resume.id}
                        className="min-w-[120px] flex-1 sm:flex-none"
                      >
                        {loadingId === resume.id ? "Generating..." : "Download PDF"}
                      </Button>
                      {isLegacyResume(resume) && (
                        <Button
                          variant="outline"
                          onClick={() => navigate(`/edit-resume/${resume.id}`)}
                          className="flex-1 sm:flex-none"
                        >
                          Repair
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="mb-4 p-4 border rounded bg-gray-50">
                    <ResumePreview
  ref={(el) => (previewRefs.current[resume.id] = el)}
  resumeData={resume.resumeData}
  selectedTemplate={resume.template}
  theme={
    typeof resume.customization === "string"
      ? JSON.parse(resume.customization)
      : resume.customization
  }
  showDownloadButton={false}
/>

                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => navigate(`/resume/${resume.id}`)}
                      className="flex-1"
                    >
                      View Details
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/edit-resume/${resume.id}`)}
                      className="flex-1"
                    >
                      Edit Resume
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ViewResumes;