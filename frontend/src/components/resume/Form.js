import React, { useState } from "react";

const Form = ({ onUpdate }) => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    contact: {
      email: "",
      phone: "",
    },
    summary: "",
    experience: [
      { role: "", company: "", duration: "", description: "" },
    ],
    education: [
      { degree: "", university: "", year: "" },
    ],
    skills: [],
    sections: ["Summary", "Experience", "Education", "Skills"],
  });

  const update = (updated) => {
    setFormData(updated);
    onUpdate(updated);
  };

  const updateField = (field, value) => {
    update({ ...formData, [field]: value });
  };

  const updateContact = (field, value) => {
    update({
      ...formData,
      contact: { ...formData.contact, [field]: value },
    });
  };

  const updateArray = (section, index, field, value) => {
    const updated = [...formData[section]];
    updated[index] = { ...updated[index], [field]: value };
    update({ ...formData, [section]: updated });
  };

  const addItem = (section, template) => {
    update({
      ...formData,
      [section]: [...formData[section], template],
    });
  };

  const removeItem = (section, index) => {
    update({
      ...formData,
      [section]: formData[section].filter((_, i) => i !== index),
    });
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg space-y-6">
      <h2 className="text-xl font-semibold">Resume Details</h2>

      {/* BASIC INFO */}
      <input
        placeholder="Full Name"
        value={formData.name}
        onChange={(e) => updateField("name", e.target.value)}
        className="w-full p-2 border rounded"
      />

      <input
        placeholder="Professional Title"
        value={formData.title}
        onChange={(e) => updateField("title", e.target.value)}
        className="w-full p-2 border rounded"
      />

      <input
        placeholder="Email"
        value={formData.contact.email}
        onChange={(e) => updateContact("email", e.target.value)}
        className="w-full p-2 border rounded"
      />

      <input
        placeholder="Phone"
        value={formData.contact.phone}
        onChange={(e) => updateContact("phone", e.target.value)}
        className="w-full p-2 border rounded"
      />

      <textarea
        placeholder="Professional Summary"
        value={formData.summary}
        onChange={(e) => updateField("summary", e.target.value)}
        className="w-full p-2 border rounded"
      />

      {/* EXPERIENCE */}
      <Section
        title="Experience"
        items={formData.experience}
        onAdd={() =>
          addItem("experience", {
            role: "",
            company: "",
            duration: "",
            description: "",
          })
        }
        onRemove={(i) => removeItem("experience", i)}
      >
        {(item, i) => (
          <>
            <input
              placeholder="Role"
              value={item.role}
              onChange={(e) =>
                updateArray("experience", i, "role", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Company"
              value={item.company}
              onChange={(e) =>
                updateArray("experience", i, "company", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Duration"
              value={item.duration}
              onChange={(e) =>
                updateArray("experience", i, "duration", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="Description"
              value={item.description}
              onChange={(e) =>
                updateArray("experience", i, "description", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
          </>
        )}
      </Section>

      {/* EDUCATION */}
      <Section
        title="Education"
        items={formData.education}
        onAdd={() =>
          addItem("education", { degree: "", university: "", year: "" })
        }
        onRemove={(i) => removeItem("education", i)}
      >
        {(item, i) => (
          <>
            <input
              placeholder="Degree"
              value={item.degree}
              onChange={(e) =>
                updateArray("education", i, "degree", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="University"
              value={item.university}
              onChange={(e) =>
                updateArray("education", i, "university", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Year"
              value={item.year}
              onChange={(e) =>
                updateArray("education", i, "year", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
          </>
        )}
      </Section>

      {/* SKILLS */}
      <input
        placeholder="Skills (comma separated)"
        value={formData.skills.join(", ")}
        onChange={(e) =>
          updateField(
            "skills",
            e.target.value.split(",").map((s) => s.trim())
          )
        }
        className="w-full p-2 border rounded"
      />
    </div>
  );
};

const Section = ({ title, items, onAdd, onRemove, children }) => (
  <div className="space-y-3">
    <h3 className="text-lg font-medium">{title}</h3>
    {items.map((item, i) => (
      <div key={i} className="space-y-2 border p-3 rounded">
        {children(item, i)}
        <button
          type="button"
          onClick={() => onRemove(i)}
          className="text-red-500 text-sm"
        >
          Remove
        </button>
      </div>
    ))}
    <button
      type="button"
      onClick={onAdd}
      className="text-blue-600 text-sm hover:underline"
    >
      + Add {title}
    </button>
  </div>
);

export default Form;
