import React from "react";

const fonts = [
  { name: "Arial", value: "Arial, sans-serif" },
  { name: "Times New Roman", value: "'Times New Roman', serif" },
  { name: "Montserrat", value: "'Montserrat', sans-serif" },
  { name: "Roboto", value: "'Roboto', sans-serif" },
  { name: "Courier New", value: "'Courier New', monospace" },
  { name: "Verdana", value: "Verdana, sans-serif" },
];

const FontSelector = ({ customization, setCustomization }) => {
  const selectedFont = customization?.font || "Arial, sans-serif";

  const handleFontChange = (e) => {
    setCustomization((prev) => ({
      ...prev,
      font: e.target.value,
    }));
  };

  return (
    <div>
      <label htmlFor="font-select" className="text-lg font-semibold mb-2 block">
        🖋️ Select Font
      </label>

      <select
        id="font-select"
        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        value={selectedFont}
        onChange={handleFontChange}
      >
        {fonts.map((font) => (
          <option
            key={font.name}
            value={font.value}
            style={{ fontFamily: font.value }}
          >
            {font.name}
          </option>
        ))}
      </select>

      {/* Preview */}
      <p className="mt-2 text-sm text-gray-600">Preview:</p>
      <div
        className="mt-1 p-2 border rounded-md bg-gray-50"
        style={{ fontFamily: selectedFont }}
      >
        The quick brown fox jumps over the lazy dog.
      </div>
    </div>
  );
};

export default FontSelector;
