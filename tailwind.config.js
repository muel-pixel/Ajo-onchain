/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f6f7f9",
        "paper-2": "#eceef2",
        ink: "#0a0e1a",
        "ink-2": "#1a2238",
        muted: "#6b7390",
        "muted-2": "#9098b0",
        rule: "#d8dce4",
        "rule-2": "#e6e9ee",
        electric: "#0047ff",
        "electric-soft": "#e6edff",
        success: "#00875a",
        "success-soft": "#e3f5ec",
        warn: "#d97706",
        "warn-soft": "#fef3e7",
        danger: "#dc2626",
        "danger-soft": "#fee8e8",
      },
      fontFamily: {
        serif: ["var(--font-instrument)", "serif"],
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        electric: "0 4px 16px rgba(0, 71, 255, 0.18)",
        "electric-lg": "0 12px 28px rgba(0, 71, 255, 0.25)",
      },
      animation: {
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "spin-orbit": "spin 14s linear infinite",
        "spin-orbit-reverse": "spin-reverse 14s linear infinite",
        breathe: "breathe 4s ease-in-out infinite",
        "loader-slide": "loader-slide 1.6s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.2, 0.7, 0.3, 1)",
        "pop-in": "pop-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "fill-progress": "fill-progress 2.5s ease-out forwards",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        breathe: {
          "0%, 100%": { transform: "translate(-50%, -50%) scale(1)" },
          "50%": { transform: "translate(-50%, -50%) scale(1.04)" },
        },
        "loader-slide": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(250%)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          from: { transform: "scale(0)", opacity: "0" },
          to: { transform: "scale(1)", opacity: "1" },
        },
        "fill-progress": {
          from: { width: "0%" },
          to: { width: "var(--fill-to, 65%)" },
        },
      },
    },
  },
  plugins: [],
};
