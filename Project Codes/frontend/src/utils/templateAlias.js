// src/utils/templateAlias.js

import AcademicTemplate from "../components/Templates/AcademicTemplate";
import BoldTemplate from "../components/Templates/BoldTemplate";
import ClassicTemplate from "../components/Templates/ClassicTemplate";
import CreativeTemplate from "../components/Templates/CreativeTemplate";
import DarkModeTemplate from "../components/Templates/DarkModeTemplate";
import ElegantTemplate from "../components/Templates/ElegantTemplate";
import ExecutiveTemplate from "../components/Templates/ExecutiveTemplate";
import FreelancerTemplate from "../components/Templates/FreelancerTemplate";
import InfographicTemplate from "../components/Templates/InfographicTemplate";
import MinimalistTemplate from "../components/Templates/MinimalistTemplate";
import ModernTemplate from "../components/Templates/ModernTemplate";
import OnePageTemplate from "../components/Templates/OnePageTemplate";
import ProfessionalTemplate from "../components/Templates/ProfessionalTemplate";
import TechnicalTemplate from "../components/Templates/TechnicalTemplate";
import TimelineTemplate from "../components/Templates/TimelineTemplate";

// Template alias map
const templateAlias = {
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

// Optional fallback if template not found
// export const getTemplateComponent = (key) => templateAlias[key] || DefaultTemplate;

export default templateAlias;
