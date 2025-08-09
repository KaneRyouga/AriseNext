/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./styles/**/*.{css}"],
  theme: {
    extend: {
      colors: {
        brand: { 600: "#0284c7", 500:"#0ea5e9", 400:"#38bdf8" },
        surface: "#0b0f14",
        card: "#111827"
      }
    },
  },
  plugins: [],
};
