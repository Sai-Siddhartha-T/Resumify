import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import FontSelector from "./FontSelector";
import ColorSelector from "./ColorSelector";
import SectionToggle from "./SectionToggle";
import ReorderSections from "./ReorderSections";
import { Sparkles } from "lucide-react";

const CustomizeResume = ({
  resumeData,
  setResumeData,
  customization,
  setCustomization,
  onSave, // ✅ parent-controlled
}) => {
  const handleSave = () => {
    if (!resumeData?.title?.trim()) {
      alert("❌ Please add a resume title first");
      return;
    }

    onSave?.({ resumeData, customization });
  };

  return (
    <Card className="w-full max-w-2xl p-6 mx-auto shadow-lg bg-white rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        ✨ Customize Your Resume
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
        <div className="pb-2">
          <ReorderSections
            resumeData={resumeData}
            setResumeData={setResumeData}
          />
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2"
        >
          <Sparkles className="h-5 w-5" />
          Save Customization
        </Button>
      </CardContent>
    </Card>
  );
};

export default CustomizeResume;
