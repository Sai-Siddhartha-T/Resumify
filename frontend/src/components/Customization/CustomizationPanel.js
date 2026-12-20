import React from "react";
import FontSelector from "./FontSelector";
import ColorSelector from "./ColorSelector";
import SectionToggle from "./SectionToggle";
import ReorderSections from "./ReorderSections";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

const CustomizationPanel = ({
  resumeData,
  setResumeData,
  customization,
  setCustomization,
  onSaveAndPreview, // ✅ injected handler
}) => {
  const handleSave = () => {
    if (!resumeData?.title?.trim()) {
      alert("❌ Please add a resume title before saving");
      return;
    }

    onSaveAndPreview?.({
      resumeData,
      customization,
    });
  };

  return (
    <Card className="w-full max-w-xl mx-auto p-6 shadow-xl bg-white rounded-2xl">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        🎨 Customize Your Resume
      </h2>

      <CardContent className="space-y-6">
        {/* Font Selector */}
        <div className="border-b pb-4">
          <FontSelector
            customization={customization}
            setCustomization={setCustomization}
          />
        </div>

        {/* Color Selector */}
        <div className="border-b pb-4">
          <ColorSelector
            customization={customization}
            setCustomization={setCustomization}
          />
        </div>

        {/* Section Toggle */}
        <div className="border-b pb-4">
          <SectionToggle
            resumeData={resumeData}
            setResumeData={setResumeData}
          />
        </div>

        {/* Reorder Sections */}
        <div>
          <ReorderSections
            resumeData={resumeData}
            setResumeData={setResumeData}
          />
        </div>

        {/* Save & Preview */}
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-200"
          onClick={handleSave}
        >
          Save & Preview
        </Button>
      </CardContent>
    </Card>
  );
};

export default CustomizationPanel;
