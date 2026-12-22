import React from "react";
import DynamicResumePreview from "./DynamicResumePreview";
import { getTemplateById } from "../../data/templatesRegistry";

const TemplateRenderer = ({
  templateId,
  resumeData,
  selectedFont,
  selectedColor,
}) => {
  const templateConfig = getTemplateById(templateId || "modern-1");
  return (
    <DynamicResumePreview
      resume={resumeData || {}}
      templateConfig={templateConfig}
      color={selectedColor || templateConfig.accent}
      font={selectedFont || templateConfig.font}
    />
  );
};

export default TemplateRenderer;
