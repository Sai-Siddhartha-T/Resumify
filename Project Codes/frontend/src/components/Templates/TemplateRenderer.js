// src/components/Templates/TemplateRenderer.js
import React from 'react';
import PropTypes from 'prop-types';

// Importing all templates
import AcademicTemplate from './AcademicTemplate';
import BoldTemplate from './BoldTemplate';
import ClassicTemplate from './ClassicTemplate';
import CreativeTemplate from './CreativeTemplate';
import DarkModeTemplate from './DarkModeTemplate';
import ElegantTemplate from './ElegantTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';
import FreelancerTemplate from './FreelancerTemplate';
import InfographicTemplate from './InfographicTemplate';
import MinimalistTemplate from './MinimalistTemplate';
import ModernTemplate from './ModernTemplate';
import OnePageTemplate from './OnePageTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';
import TechnicalTemplate from './TechnicalTemplate';
import TimelineTemplate from './TimelineTemplate';

// Mapping official template keys to components
const templateMap = {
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

// Alias map for template picker (e.g., template1 => academic)
const templateAliasMap = {
  template1: 'academic',
  template2: 'bold',
  template3: 'classic',
  template4: 'dark',
  template5: 'creative',
  template6: 'elegant',
  template7: 'executive',
  template8: 'freelancer',
  template9: 'infographic',
  template10: 'minimalist',
  template11: 'modern',
  template12: 'onepage',
  template13: 'professional',
  template14: 'technical',
  template15: 'timeline',
};

const TemplateRenderer = ({ selectedTemplate, resumeData, theme }) => {
  // Resolve alias to actual template key
  const resolvedTemplateKey =
    templateAliasMap[selectedTemplate] || selectedTemplate;

  // Get the template component or fallback
  const SelectedTemplateComponent =
    templateMap[resolvedTemplateKey] || ModernTemplate;

  // Optional Debug (during dev)
  // console.log(`Rendering template: ${resolvedTemplateKey}`);

  return (
    <SelectedTemplateComponent
      resumeData={resumeData}
      theme={theme}
    />
  );
};

TemplateRenderer.propTypes = {
  selectedTemplate: PropTypes.string.isRequired,
  resumeData: PropTypes.object.isRequired,
  theme: PropTypes.object,
};

export default TemplateRenderer;
