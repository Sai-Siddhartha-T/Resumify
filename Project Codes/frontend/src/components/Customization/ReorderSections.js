import React from "react";
import { Reorder } from "framer-motion";
import { GripVertical } from "lucide-react"; // Optional: drag icon

const ReorderSections = ({ resumeData = {}, setResumeData }) => {
  const sections = resumeData.sections || [];

  const handleReorder = (newOrder) => {
    setResumeData({ ...resumeData, sections: newOrder });
  };

  if (!setResumeData || sections.length === 0) {
    return (
      <div className="text-red-500">
        ⚠️ Resume data or sections are missing.
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">📦 Reorder Sections</h3>
      <Reorder.Group
        axis="y"
        values={sections}
        onReorder={handleReorder}
        className="space-y-2"
      >
        {sections.map((section) => (
          <Reorder.Item
            key={section}
            value={section}
            whileDrag={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            className="flex items-center justify-between p-3 bg-white border rounded-md shadow-sm cursor-grab active:cursor-grabbing transition"
          >
            <span className="capitalize text-gray-800">{section}</span>
            <GripVertical className="w-4 h-4 text-gray-500" />
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};

export default ReorderSections;
