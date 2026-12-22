import React from "react";
import UniversalTemplate from "./UniversalTemplate";

const TemplateRenderer = ({ templateId, resumeData, selectedFont, selectedColor }) => {
  return (
    <UniversalTemplate
      template={templateId || "modern"}
      resumeData={resumeData}
      selectedFont={selectedFont}
      selectedColor={selectedColor}
    />
  );
};

export default TemplateRenderer;
