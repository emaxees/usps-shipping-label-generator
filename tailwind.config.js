/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#a1006b",
        secondary: "#3a0142",
        accent: "#f5f0fa",
        magenta: "#d7268a",
        "off-white": "#f8f8fa",
        "dark-purple": "#2a0036",
      },
    },
  },
  plugins: [],
};