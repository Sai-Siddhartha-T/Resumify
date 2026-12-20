// src/components/layout/SidebarLayout.jsx
import React from "react";

const SidebarLayout = ({
  sidebar,
  children,
  customization = {},
}) => {
  const {
    sidebarBg = "#f3f4f6",
    sidebarText = "#111827",
    background = "#ffffff",
    color = "#111827",
    font = "Inter, sans-serif",
  } = customization;

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-4 min-h-screen"
      style={{ fontFamily: font }}
    >
      {/* Sidebar */}
      <aside
        className="md:col-span-1 p-6 space-y-6"
        style={{
          backgroundColor: sidebarBg,
          color: sidebarText,
        }}
      >
        {sidebar}
      </aside>

      {/* Main Content */}
      <main
        className="md:col-span-3 p-6 md:p-10"
        style={{
          backgroundColor: background,
          color,
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default SidebarLayout;
