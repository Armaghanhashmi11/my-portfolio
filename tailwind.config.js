// ============================================================
//  tailwind.config.js
//  Extends Tailwind with custom fonts and a display font alias.
// ============================================================

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tell Tailwind which files to scan for class names
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      // Custom font families
      fontFamily: {
        sans:    ["DM Sans",      "sans-serif"],        // body text
        display: ["Syne",         "sans-serif"],        // headings
        mono:    ["JetBrains Mono","monospace"],        // code / labels
      },

      // Extra background sizes for gradient animation
      backgroundSize: {
        "200%": "200%",
      },
    },
  },

  plugins: [],
};