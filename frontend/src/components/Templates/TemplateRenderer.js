// src/components/Templates/TemplateRenderer.js
import React from "react";
import PropTypes from "prop-types";

/* ================= TEMPLATE IMPORTS ================= */
import AcademicTemplate from "./AcademicTemplate";
import BoldTemplate from "./BoldTemplate";
import ClassicTemplate from "./ClassicTemplate";
import CreativeTemplate from "./CreativeTemplate";
import DarkModeTemplate from "./DarkModeTemplate";
import ElegantTemplate from "./ElegantTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";
import FreelancerTemplate from "./FreelancerTemplate";
import InfographicTemplate from "./InfographicTemplate";
import MinimalistTemplate from "./MinimalistTemplate";
import ModernTemplate from "./ModernTemplate";
import OnePageTemplate from "./OnePageTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import TechnicalTemplate from "./UniversalTemplate";
import TimelineTemplate from "./TimelineTemplate";

/* ================= TEMPLATE MAP ================= */
const TEMPLATE_MAP = {
  academic: AcademicTemplate,
  bold: BoldTemplate,
  classic: ClassicTemplate,
  creative: CreativeTemplate,
  dark: DarkModeTemplate,
  elegant: ElegantTemplate,
  executive: ExecutiveTemplate,
  freelancer: FreelancerTemplate,
  infographic: InfographicTemplate,
  minimalist: MinimalistTemplate,
  modern: ModernTemplate,
  onepage: OnePageTemplate,
  professional: ProfessionalTemplate,
  technical: TechnicalTemplate,
  timeline: TimelineTemplate,
};

/* ================= ALIAS MAP ================= */
const TEMPLATE_ALIAS_MAP = {
  template1: "academic",
  template2: "bold",
  template3: "classic",
  template4: "dark",
  template5: "creative",
  template6: "elegant",
  template7: "executive",
  template8: "freelancer",
  template9: "infographic",
  template10: "minimalist",
  template11: "modern",
  template12: "onepage",
  template13: "professional",
  template14: "technical",
  template15: "timeline",
};

/* ================= RENDERER ================= */
const TemplateRenderer = ({ selectedTemplate, resumeData, theme }) => {
  const resolvedTemplate =
    TEMPLATE_ALIAS_MAP[selectedTemplate] ||
    selectedTemplate ||
    "professional";

  const TemplateComponent =
    TEMPLATE_MAP[resolvedTemplate] || ProfessionalTemplate;

  return (
    <TemplateComponent
      resumeData={resumeData}
      theme={theme}
    />
  );
};

TemplateRenderer.propTypes = {
  selectedTemplate: PropTypes.string.isRequired,
  resumeData: PropTypes.object.isRequired,
  theme: PropTypes.shape({
    font: PropTypes.string,
    color: PropTypes.string,
  }),
};

export default TemplateRenderer;
