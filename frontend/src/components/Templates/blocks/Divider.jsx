// src/components/layout/Divider.jsx
import React from "react";

const Divider = ({ label, accent = "#2563eb" }) => {
  return (
    <div className="flex items-center gap-3 my-6">
      <span className="h-px flex-1 bg-gray-300" />
      {label && (
        <span
          className="text-sm font-semibold uppercase tracking-wide"
          style={{ color: accent }}
        >
          {label}
        </span>
      )}
      <span className="h-px flex-1 bg-gray-300" />
    </div>
  );
};

export default Divider;
