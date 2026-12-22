// 108 Genuinely Distinct Resume Templates (12 Categories × 9 Architectural Variants)

export const TEMPLATE_CATEGORIES = [
  "ATS-Friendly",
  "Minimal",
  "Modern",
  "Corporate",
  "Creative",
  "Executive",
  "Academic",
  "Technical",
  "Fresher",
  "Internship",
  "International",
  "Industry-Specific",
];

const LAYOUTS = [
  { key: "single", label: "Single Column" },
  { key: "sidebar-left", label: "Left Sidebar" },
  { key: "sidebar-right", label: "Right Sidebar" },
  { key: "split-header", label: "Split Header" },
  { key: "banner", label: "Banner Top" },
  { key: "timeline", label: "Timeline" },
  { key: "card", label: "Elevated Card" },
  { key: "compact", label: "Compact Dense" },
  { key: "academic", label: "Classic Serif" },
];

const HEADER_STYLES = [
  "left",
  "center",
  "split",
  "banner",
  "border-left",
  "underline",
];

const FONTS = [
  { name: "Inter", value: "'Inter', sans-serif" },
  { name: "Poppins", value: "'Poppins', sans-serif" },
  { name: "Roboto", value: "'Roboto', sans-serif" },
  { name: "Lora", value: "'Lora', serif" },
  { name: "Merriweather", value: "'Merriweather', serif" },
];

const PALETTES = [
  "#0f172a", "#1e3a8a", "#2563eb", "#4f46e5", "#7c3aed",
  "#059669", "#0d9488", "#be123c", "#b45309", "#334155",
  "#0369a1", "#6d28d9",
];

const VARIANT_NAMES = [
  "Apex", "Meridian", "Vanguard", "Horizon", "Vertex",
  "Summit", "Pulse", "Strata", "Atlas",
];

export const TEMPLATES_REGISTRY = TEMPLATE_CATEGORIES.flatMap((category, cIdx) => {
  return VARIANT_NAMES.map((variant, vIdx) => {
    const layoutObj = LAYOUTS[(vIdx + cIdx) % LAYOUTS.length];
    const headerStyle = HEADER_STYLES[(vIdx * 2 + cIdx) % HEADER_STYLES.length];
    const fontObj = FONTS[(cIdx + vIdx) % FONTS.length];
    const accent = PALETTES[(cIdx * 3 + vIdx) % PALETTES.length];
    const isCreativeCat = category === "Creative" || category === "Industry-Specific";
    const atsSafe =
      category === "ATS-Friendly" ||
      category === "Corporate" ||
      category === "Academic" ||
      category === "Minimal" ||
      (!isCreativeCat &&
        (layoutObj.key === "single" ||
          layoutObj.key === "compact" ||
          layoutObj.key === "academic" ||
          layoutObj.key === "split-header"));

    return {
      id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${vIdx + 1}`,
      name: `${category} ${variant}`,
      category,
      atsSafe,
      classification: atsSafe ? "ATS-Safe" : "Creative",
      layout: layoutObj.key,
      layoutLabel: layoutObj.label,
      headerStyle,
      accent,
      font: fontObj.value,
      fontName: fontObj.name,
      spacing: vIdx % 3 === 0 ? "compact" : vIdx % 3 === 1 ? "balanced" : "relaxed",
      popular: vIdx < 2 && cIdx < 4,
      description: `${layoutObj.label} layout in ${fontObj.name} with ${atsSafe ? "machine-readable ATS hierarchy" : "editorial visual flair"}.`,
    };
  });
});

export function getTemplateById(id) {
  return (
    TEMPLATES_REGISTRY.find((t) => t.id === id) || TEMPLATES_REGISTRY[0]
  );
}
