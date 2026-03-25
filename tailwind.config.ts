import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#111827",
          forest: "#0B6E4F",
          leaf: "#A7F3D0",
          accent: "#34D399",
          surface: "#F0FDF4",
          panel: "#FFFFFF",
          muted: "#6B7280",
          success: "#15803D",
          warning: "#A16207",
          danger: "#B91C1C",
        },
      },
      boxShadow: {
        soft: "0 24px 60px -32px rgba(11, 110, 79, 0.28)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(11, 110, 79, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 110, 79, 0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
} satisfies Config;
