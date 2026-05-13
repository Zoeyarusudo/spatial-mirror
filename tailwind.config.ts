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
        mirror: {
          bg: "#0B0F14",
          blue: "#4DA6FF",
          purple: "#A855F7",
          rose: "#F43F5E",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "glow-radial":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(77,166,255,0.22), transparent 55%), radial-gradient(ellipse 60% 50% at 80% 60%, rgba(168,85,247,0.18), transparent 50%), radial-gradient(ellipse 50% 40% at 15% 70%, rgba(244,63,94,0.12), transparent 45%)",
        "glow-soft":
          "radial-gradient(circle at 30% 20%, rgba(77,166,255,0.15), transparent 40%), radial-gradient(circle at 70% 80%, rgba(168,85,247,0.12), transparent 45%)",
      },
      animation: {
        breathe: "breathe 8s ease-in-out infinite",
        "breathe-slow": "breathe 14s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        "pulse-slow": "pulseGlow 6s ease-in-out infinite",
        fog: "fogShift 28s ease-in-out infinite",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.03)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(2%, -1.5%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.7" },
        },
        fogShift: {
          "0%, 100%": { transform: "translateX(0) translateY(0)" },
          "50%": { transform: "translateX(-3%) translateY(2%)" },
        },
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(77,166,255,0.35), 0 0 100px -20px rgba(168,85,247,0.25)",
        "glow-rose": "0 0 50px -10px rgba(244,63,94,0.4)",
        card: "0 25px 80px -30px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
