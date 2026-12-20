// src/components/layout/Header.jsx
import React from "react";

const Header = ({ personalInfo = {}, customization = {} }) => {
  const {
    name,
    role,
    email,
    phone,
    location,
  } = personalInfo;

  const {
    accent = "#2563eb",
    muted = "#6b7280",
    font = "Inter, sans-serif",
  } = customization;

  return (
    <header
      className="text-center mb-10"
      style={{ fontFamily: font }}
    >
      <h1 className="text-4xl font-bold">{name}</h1>

      {role && (
        <p className="text-lg mt-1" style={{ color: accent }}>
          {role}
        </p>
      )}

      <div
        className="flex flex-wrap justify-center gap-4 text-sm mt-3"
        style={{ color: muted }}
      >
        {email && <span>{email}</span>}
        {phone && <span>{phone}</span>}
        {location && <span>{location}</span>}
      </div>
    </header>
  );
};

export default Header;
