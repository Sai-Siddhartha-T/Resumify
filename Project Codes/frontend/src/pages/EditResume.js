import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

const EditResume = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resume } = location.state || {};

  const [resumeData, setResumeData] = useState(resume ? JSON.parse(resume.content) : {});
  const [loading, setLoading] = useState(false);

  if (!resume) {
    return <p className="text-center">No resume found.</p>;
  }

  const handleChange = (e, index = null, section = null) => {
    const { name, value } = e.target;

    if (section !== null && index !== null) {
      const updatedSection = [...resumeData[section]];
      updatedSection[index] = { ...updatedSection[index], [name]: value };
      setResumeData({ ...resumeData, [section]: updatedSection });
    } else {
      setResumeData({ ...resumeData, [name]: value });
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:5000/api/resumes/update/${resume.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: JSON.stringify(resumeData) }),
    });

    const data = await response.json();
    setLoading(false);

    if (response.ok) {
      alert("Resume updated successfully!");
      navigate("/view-resumes");
    } else {
      alert("Failed to update resume");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this resume?");
    if (!confirmDelete) return;

    setLoading(true);
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:5000/api/resumes/delete/${resume.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setLoading(false);

    if (response.ok) {
      alert("Resume deleted successfully!");
      navigate("/view-resumes");
    } else {
      alert("Failed to delete resume");
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <Card className="w-full max-w-3xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Edit Resume</h2>
        <CardContent className="space-y-4">
          <div>
            <label className="font-semibold">Full Name</label>
            <Input name="name" value={resumeData.name || ""} onChange={handleChange} />
          </div>
          <div>
            <label className="font-semibold">Email</label>
            <Input name="email" value={resumeData.email || ""} onChange={handleChange} />
          </div>
          <div>
            <label className="font-semibold">Phone</label>
            <Input name="phone" value={resumeData.phone || ""} onChange={handleChange} />
          </div>
          <div>
            <label className="font-semibold">LinkedIn</label>
            <Input name="linkedin" value={resumeData.linkedin || ""} onChange={handleChange} />
          </div>
          <div>
            <label className="font-semibold">GitHub</label>
            <Input name="github" value={resumeData.github || ""} onChange={handleChange} />
          </div>

          {/* Dynamic Sections (Education, Experience, etc.) */}
          {Object.entries(resumeData).map(([sectionKey, sectionValue]) => {
            if (Array.isArray(sectionValue)) {
              return (
                <div key={sectionKey} className="mt-6">
                  <h3 className="text-lg font-semibold capitalize">{sectionKey}</h3>
                  {sectionValue.map((entry, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      {Object.entries(entry).map(([field, val]) => (
                        <div key={field}>
                          <label className="text-sm">{field}</label>
                          <Input
                            name={field}
                            value={val}
                            onChange={(e) => handleChange(e, index, sectionKey)}
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              );
            }
            return null;
          })}

          <Button
            onClick={handleUpdate}
            className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white"
          >
            {loading ? "Saving..." : "Update Resume"}
          </Button>

          <Button
            onClick={() => navigate("/view-resumes")}
            className="w-full mt-2 bg-gray-500 hover:bg-gray-600 text-white"
          >
            Back to Resumes
          </Button>

          <Button
            onClick={handleDelete}
            className="w-full mt-2 bg-red-500 hover:bg-red-600 text-white"
          >
            {loading ? "Deleting..." : "Delete Resume"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditResume;
