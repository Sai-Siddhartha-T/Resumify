// blocks/SkillTags.jsx
const SkillTags = ({ skills, color }) => (
  <div className="flex flex-wrap gap-2">
    {skills.map((s, i) => (
      <span
        key={i}
        className="px-3 py-1 rounded-full text-sm"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {s}
      </span>
    ))}
  </div>
);

export default SkillTags;
