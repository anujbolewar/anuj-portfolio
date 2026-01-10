/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Arch Linux Accent Colors
        arch: "#1793D1",
        accent: "#00D9FF",
        
        // Premium Pure Black Theme
        background: "#000000", // Pure black
        surface: "#0a0a0a", // Near black for cards
        panel: "#111111", // Elevated surfaces
        border: "#1a1a1a", // Subtle borders
        
        // Additional Premium Colors
        success: "#00ff88",
        warning: "#ffaa00",
        danger: "#ff4444",
        
        // Text Colors
        snow: "#ffffff",
        muted: "#808080",
        "muted-dark": "#4a4a4a",
        
        // Glow Colors (for effects)
        "glow-blue": "rgba(23, 147, 209, 0.5)",
        "glow-cyan": "rgba(0, 217, 255, 0.5)",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
      },
      boxShadow: {
        glow: "0 8px 32px 0 rgba(0, 217, 255, 0.15)",
        "glow-lg": "0 12px 48px 0 rgba(0, 217, 255, 0.25)",
        "glow-arch": "0 8px 32px 0 rgba(23, 147, 209, 0.2)",
        "glow-arch-lg": "0 12px 48px 0 rgba(23, 147, 209, 0.3)",
        premium: "0 8px 32px 0 rgba(0, 217, 255, 0.15), 0 0 0 1px rgba(23, 147, 209, 0.1)",
        "premium-hover": "0 12px 48px 0 rgba(0, 217, 255, 0.3), 0 0 0 1px rgba(23, 147, 209, 0.3)",
      },
      backdropBlur: {
        xs: "2px",
        premium: "20px",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "gradient-shift": "gradientShift 3s ease infinite",
        "scan-line": "scanLine 8s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { 
            boxShadow: "0 0 20px rgba(0, 217, 255, 0.3)",
            opacity: "1" 
          },
          "50%": { 
            boxShadow: "0 0 40px rgba(0, 217, 255, 0.6)",
            opacity: "0.8" 
          },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
