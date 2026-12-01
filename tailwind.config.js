/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#ffffff",
          dark: "#0a0a0b",
        },
        surface: {
          DEFAULT: "#f7f7f8",
          dark: "#111114",
        },
        card: {
          DEFAULT: "#ffffff",
          dark: "#16161a",
        },
        border: {
          DEFAULT: "#e7e7eb",
          dark: "#26262d",
        },
        muted: {
          DEFAULT: "#6b7280",
          dark: "#9ca3af",
        },
        accent: {
          DEFAULT: "#6366f1",
          dark: "#818cf8",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.04), 0 1px 1px rgba(0,0,0,0.02)",
      },
    },
  },
  plugins: [],
};
