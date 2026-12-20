// src/components/layout/CardLayout.jsx
import React from "react";

const CardLayout = ({ children, customization = {} }) => {
  const {
    background = "#ffffff",
    color = "#111827",
    border = "#e5e7eb",
    font = "Inter, sans-serif",
  } = customization;

  return (
    <div
      className="rounded-xl shadow-md p-6 md:p-8"
      style={{
        backgroundColor: background,
        color,
        border: `1px solid ${border}`,
        fontFamily: font,
      }}
    >
      {children}
    </div>
  );
};

export default CardLayout;
