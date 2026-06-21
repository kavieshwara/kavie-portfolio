import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Near-black base — not pure black
        ink: {
          900: "#0a0a0a",
          800: "#0f0f10",
          700: "#141416",
          600: "#1a1a1d",
          500: "#222226",
        },
        // Accents — used sparingly
        cyan: {
          DEFAULT: "#00f0ff",
          glow: "rgba(0, 240, 255, 0.5)",
        },
        violet: {
          DEFAULT: "#7c3aed",
          glow: "rgba(124, 58, 237, 0.5)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(0, 240, 255, 0.35)",
        "glow-violet": "0 0 40px -10px rgba(124, 58, 237, 0.4)",
        card: "0 8px 40px -12px rgba(0, 0, 0, 0.6)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #0a0a0a 90%), radial-gradient(circle at center, rgba(0,240,255,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 6s ease infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
