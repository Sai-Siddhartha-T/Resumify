import React from "react";

const colors = [
  "#1E3A8A", // Blue
  "#E11D48", // Red
  "#16A34A", // Green
  "#F59E0B", // Yellow
  "#7C3AED", // Purple
];

const ColorSelector = ({ customization = {}, setCustomization = () => {} }) => {
  const selectedColor = customization.color || "";

  const handleColorSelect = (color) => {
    setCustomization({ ...customization, color });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Select Color Theme</h3>
      <div className="flex gap-3 flex-wrap">
        {colors.map((color) => (
          <button
            key={color}
            title={color}
            aria-label={`Select color ${color}`}
            className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
              selectedColor === color
                ? "ring-2 ring-offset-2 ring-black border-black"
                : "border-transparent"
            }`}
            style={{ backgroundColor: color }}
            onClick={() => handleColorSelect(color)}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSelector;
