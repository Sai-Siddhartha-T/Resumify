/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // Enables dark mode support
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // Custom primary color (blue-600)
        secondary: "#9333ea", // Custom secondary color (purple-600)
      },
    },
  },
  plugins: [],
};
