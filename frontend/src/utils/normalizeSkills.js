export const normalizeSkills = (skills) => {
  if (Array.isArray(skills)) return skills;
  if (skills && typeof skills === "object")
    return Object.values(skills).flat();
  return [];
};
