/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        arch: "#1793D1",
        accent: "#00D9FF",
        surface: "#0b1620",
        panel: "#111927",
        muted: "#9cb3c9",
        snow: "#f5f7fb",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        glow: "0 10px 60px rgba(0, 217, 255, 0.25)",
      },
    },
  },
  plugins: [],
};
