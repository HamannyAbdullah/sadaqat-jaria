import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#050814",
          900: "#0a1128", // Deep Midnight Navy (Primary)
          850: "#0f172a",
          800: "#162038",
          700: "#1e2c4f",
        },
        navy: {
          950: "#060b17",
          900: "#0b152d",
          800: "#101f42",
        },
        gold: {
          50: "#fdfbf3",
          100: "#fbf6e3",
          200: "#f6ebc4",
          300: "#eed997",
          400: "#e3c267",
          500: "#d4af37", // Primary royal gold
          600: "#c5a059", // Muted luxury gold
          700: "#a67f22",
          800: "#866420",
          900: "#6e521e",
        },
        pearl: {
          50: "#ffffff",
          100: "#fdfbf7",
          200: "#f8f6f0", // Warm Pearl / Off-white
          300: "#ede8db",
          400: "#dfd7c2",
        },
        holo: {
          cyan: "#38bdf8",
          teal: "#2dd4bf",
          sky: "#67e8f9",
          glow: "rgba(56, 189, 248, 0.25)",
        },
      },
      fontFamily: {
        amiri: ["var(--font-amiri)", "Amiri", "serif"],
        cairo: ["var(--font-cairo)", "Cairo", "sans-serif"],
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.02)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" },
        },
        "float-reverse": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(12px) rotate(-3deg)" },
        },
        "hologram-sheen": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "bead-pop": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.92)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 5s ease-in-out infinite",
        "float-slow": "float 7s ease-in-out infinite",
        "float-reverse": "float-reverse 6s ease-in-out infinite",
        "hologram-sheen": "hologram-sheen 6s ease infinite",
        "bead-pop": "bead-pop 0.15s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
