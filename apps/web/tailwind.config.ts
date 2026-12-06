import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      colors: {
        // Cool-neutral automotive slate to Obsidian Ink derived from the official TJ Rentcar crest
        brand: {
          50: "#f5f4f1",
          100: "#eae8e2",
          200: "#d4d0c7",
          300: "#b5b0a5",
          400: "#857f74",
          500: "#59554d",
          600: "#4b4842",
          700: "#34322e",
          800: "#1e1f22",
          900: "#141518",
          950: "#0b0c0e",
        },
        // Brushed Metallic Gold from the TJ Rentcar crest (#BA9135)
        gold: {
          50: "#fbf8ee",
          100: "#f4ecd2",
          200: "#ead8a6",
          300: "#e2c478",
          400: "#cca44a",
          500: "#ba9135",
          600: "#96701e",
          700: "#785814",
          800: "#6b4d10",
          900: "#4f3813",
        },
        // Functional WhatsApp green verified at 5.87:1 contrast with white text
        wa: {
          600: "#157347",
          700: "#115c39",
        },
      },
    },
  },
  plugins: [],
};
export default config;
