/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "#050816", panel: "#0b1024", electric: "#6d8cff", violet: "#9b87f5" },
      boxShadow: { glow: "0 0 40px rgba(109,140,255,.12)" }
    }
  },
  plugins: []
};
