/**
 * Color palette for the portfolio theme.
 * @type {{primary: string, accent: string, success: string, warning: string, background: {primary: string, secondary: string, tertiary: string}, border: {default: string, hover: string}, text: {primary: string, secondary: string, muted: string}}}
 */
export const COLORS = {
  primary: "#1793D1",
  accent: "#00D9FF",
  success: "#00ff88",
  warning: "#ffaa00",
  background: {
    primary: "#000000",
    secondary: "#0a0a0a",
    tertiary: "#111111",
  },
  border: {
    default: "#1a1a1a",
    hover: "rgba(23, 147, 209, 0.5)",
  },
  text: {
    primary: "#ffffff",
    secondary: "#e4e4e7",
    muted: "#71717a",
  },
};

/**
 * Animation timing tokens used across the site.
 * @type {{duration: {fast: string, normal: string, slow: string}, easing: {default: string, smooth: string}}}
 */
export const ANIMATION = {
  duration: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
  },
  easing: {
    default: "cubic-bezier(0.4, 0, 0.2, 1)",
    smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  },
};

/**
 * Responsive design breakpoints.
 * @type {{sm: string, md: string, lg: string, xl: string, '2xl': string}}
 */
export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};
