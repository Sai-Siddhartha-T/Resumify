import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

const API_BASE = "http://localhost:5000/api/auth";

const EditResume = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resume } = location.state || {};

  if (!resume) {
    return <p className="text-center mt-10">No resume found.</p>;
  }

  const [resumeData, setResumeData] = useState(
    JSON.parse(resume.content)
  );
  const [loading, setLoading] = useState(false);

  /* ================= BASIC FIELDS ================= */
  const handleBasicChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({ ...prev, [name]: value }));
  };

  /* ================= CONTACT ================= */
  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [name]: value },
    }));
  };

  /* ================= ARRAY SECTIONS ================= */
  const handleArrayChange = (section, index, field, value) => {
    const updated = [...resumeData[section]];
    updated[index] = { ...updated[index], [field]: value };
    setResumeData((prev) => ({ ...prev, [section]: updated }));
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_BASE}/resumes/${resume.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: resumeData }),
      });

      if (!res.ok) throw new Error();

      alert("Resume updated successfully!");
      navigate("/view-resumes");
    } catch {
      alert("Failed to update resume");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async () => {
    if (!window.confirm("Delete this resume permanently?")) return;

    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_BASE}/resumes/${resume.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error();

      alert("Resume deleted");
      navigate("/view-resumes");
    } catch {
      alert("Failed to delete resume");
    } finally {
      setLoading(false);
    }
  };

  /* ================= RENDER ================= */
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <Card className="w-full max-w-3xl p-6">
        <h2 className="mb-4 text-center text-2xl font-bold">Edit Resume</h2>

        <CardContent className="space-y-4">
          {/* Basic Info */}
          <Input
            name="name"
            placeholder="Full Name"
            value={resumeData.name || ""}
            onChange={handleBasicChange}
          />

          <Input
            name="title"
            placeholder="Professional Title"
            value={resumeData.title || ""}
            onChange={handleBasicChange}
          />

          {/* Contact */}
          <h3 className="font-semibold mt-4">Contact</h3>
          <Input
            name="email"
            placeholder="Email"
            value={resumeData.contact?.email || ""}
            onChange={handleContactChange}
          />
          <Input
            name="phone"
            placeholder="Phone"
            value={resumeData.contact?.phone || ""}
            onChange={handleContactChange}
          />
          <Input
            name="linkedin"
            placeholder="LinkedIn"
            value={resumeData.contact?.linkedin || ""}
            onChange={handleContactChange}
          />
          <Input
            name="github"
            placeholder="GitHub"
            value={resumeData.contact?.github || ""}
            onChange={handleContactChange}
          />

          {/* Experience */}
          {resumeData.experience?.length > 0 && (
            <>
              <h3 className="font-semibold mt-4">Experience</h3>
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="grid grid-cols-2 gap-2">
                  <Input
                    value={exp.role}
                    placeholder="Role"
                    onChange={(e) =>
                      handleArrayChange("experience", i, "role", e.target.value)
                    }
                  />
                  <Input
                    value={exp.company}
                    placeholder="Company"
                    onChange={(e) =>
                      handleArrayChange("experience", i, "company", e.target.value)
                    }
                  />
                </div>
              ))}
            </>
          )}

          {/* Actions */}
          <Button onClick={handleUpdate} disabled={loading} className="w-full">
            {loading ? "Saving..." : "Update Resume"}
          </Button>

          <Button variant="outline" onClick={() => navigate("/view-resumes")} className="w-full">
            Back
          </Button>

          <Button variant="destructive" onClick={handleDelete} disabled={loading} className="w-full">
            {loading ? "Deleting..." : "Delete Resume"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditResume;
