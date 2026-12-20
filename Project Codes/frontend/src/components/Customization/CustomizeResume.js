import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import FontSelector from "./FontSelector";
import ColorSelector from "./ColorSelector";
import SectionToggle from "./SectionToggle";
import ReorderSections from "./ReorderSections";
import { Sparkles } from "lucide-react";

const CustomizeResume = ({
  resumeData = { sections: [] },
  setResumeData = () => {},
  customization = {},
  setCustomization = () => {},
}) => {
  const handleFontChange = (newFont) => {
    setCustomization((prev) => ({ ...prev, font: newFont }));
  };

  const handleColorChange = (newColor) => {
    setCustomization((prev) => ({ ...prev, color: newColor }));
  };

  const handleSectionToggle = (section) => {
    setResumeData((prev) => ({
      ...prev,
      sections: prev.sections.includes(section)
        ? prev.sections.filter((s) => s !== section)
        : [...prev.sections, section],
    }));
  };

  const handleReorder = (newOrder) => {
    setResumeData((prev) => ({
      ...prev,
      sections: newOrder,
    }));
  };

  const handleSaveCustomization = () => {
    // You can replace this with a toast or server update logic
    alert("🎉 Customization saved! Changes will reflect in your resume preview.");
  };

  return (
    <Card className="w-full max-w-2xl p-6 mx-auto shadow-lg bg-white rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        ✨ Customize Your Resume
      </h2>

      <CardContent className="space-y-6">
        {/* Font Selector */}
        <div className="border-b pb-4">
          <FontSelector selectedFont={customization.font} onChange={handleFontChange} />
        </div>

        {/* Color Selector */}
        <div className="border-b pb-4">
          <ColorSelector selectedColor={customization.color} onChange={handleColorChange} />
        </div>

        {/* Section Toggle */}
        <div className="border-b pb-4">
          <SectionToggle selectedSections={resumeData.sections} onToggle={handleSectionToggle} />
        </div>

        {/* Reorder Sections */}
        <div className="pb-2">
          <ReorderSections sections={resumeData.sections} onReorder={handleReorder} />
        </div>

        {/* Save Customization Button */}
        <Button
          onClick={handleSaveCustomization}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 transition-all duration-200"
        >
          <Sparkles className="h-5 w-5" />
          Save Customization
        </Button>
      </CardContent>
    </Card>
  );
};

export default CustomizeResume;
