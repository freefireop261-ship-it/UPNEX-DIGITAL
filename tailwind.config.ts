import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#02040A",
        navy: { DEFAULT: "#071026", deep: "#0A1636", light: "#12224D" },
        electric: { DEFAULT: "#2F7BFF", dark: "#1A56D6" },
        cyan: { soft: "#6FE3FF" },
        silver: "#A9B4C8",
        paper: "#F5F8FF",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "grid-flow": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 64px" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(.85)", opacity: ".7" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
        sweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(320%) skewX(-18deg)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "grid-flow": "grid-flow 2.4s linear infinite",
        "pulse-ring": "pulse-ring 2.8s cubic-bezier(.2,.6,.3,1) infinite",
        sweep: "sweep 5.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
