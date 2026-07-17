/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A14", // Vide
        accent: "#7B61FF",  // Violet
        ghost: "#F0EFF4",   // Fantôme
        graphite: "#18181B", // Graphite
      },
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        serif: ["'Instrument Serif'", "serif"],
        mono: ["'Fira Code'", "monospace"],
      },
    },
  },
  plugins: [],
}
