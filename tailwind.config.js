/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-alt": "var(--bg-alt)",
        card: "var(--card)",
        ink: "var(--text)",
        "ink-2": "var(--text-2)",
        hairline: "var(--hairline)",
        accent: "var(--accent)",
        "accent-fill": "var(--accent-fill)",
        "on-accent": "var(--on-accent)",
        sheet: "var(--sheet)",
        chip: "var(--chip)",
        glass: "var(--glass)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Inter"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      maxWidth: {
        text: "980px",
        grid: "1200px",
        prose: "640px",
      },
      boxShadow: {
        card: "var(--card-shadow)",
      },
    },
  },
  plugins: [],
};
