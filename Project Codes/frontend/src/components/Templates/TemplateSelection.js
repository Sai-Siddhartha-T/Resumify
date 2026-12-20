import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import templates from "./templatesData";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import TemplatePreview from "./TemplatePreview";

const TemplateSelection = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Load selected template from localStorage (optional)
    const stored = localStorage.getItem("selectedTemplate");
    if (stored) setSelectedTemplate(stored);
  }, []);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template.id);
    localStorage.setItem("selectedTemplate", template.id);
  };

  const handlePreview = (template) => {
    setPreviewTemplate(template);
    window.scrollTo({ top: 0, behavior: "smooth" }); // Smooth scroll to top
  };

  const handleProceed = () => {
    const storedTemplate = selectedTemplate || localStorage.getItem("selectedTemplate");

    if (!storedTemplate) {
      alert("Please select a template before proceeding!");
      return;
    }

    navigate("/resume-builder", { state: { selectedTemplate: storedTemplate } });
  };

  return (
    <motion.div
      className="flex flex-col items-center min-h-screen bg-gray-100 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Card className="w-full max-w-6xl p-6 shadow-xl rounded-2xl">
        <h2 className="text-3xl font-bold text-center mb-8">Choose a Resume Template</h2>

        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {templates.map((template) => {
            const isSelected = selectedTemplate === template.id;

            return (
              <motion.div
                key={template.id}
                className={`border rounded-xl p-4 shadow-md cursor-pointer transition-all ${
                  isSelected ? "border-blue-600 shadow-lg scale-105" : "border-gray-300"
                }`}
                onClick={() => handleTemplateSelect(template)}
                whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(0, 0, 255, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={template.image}
                  alt={`Preview of ${template.name} template`}
                  className="w-full h-48 object-cover rounded-md shadow-sm"
                />
                <h3 className="text-lg font-semibold mt-3">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.description}</p>

                <div className="flex gap-2 mt-4">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTemplateSelect(template);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    aria-label={`Select ${template.name}`}
                  >
                    Select
                  </Button>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePreview(template);
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
                    aria-label={`Preview ${template.name}`}
                  >
                    Preview
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </CardContent>

        <div className="flex justify-between items-center mt-8">
          <Button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-500 hover:bg-gray-600 text-white"
          >
            Back to Dashboard
          </Button>
          <Button
            onClick={handleProceed}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Proceed to Resume Builder
          </Button>
        </div>
      </Card>

      {/* ✅ Modal Preview */}
      {previewTemplate && (
        <TemplatePreview
          template={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onProceed={handleProceed}
        />
      )}
    </motion.div>
  );
};

export default TemplateSelection;
