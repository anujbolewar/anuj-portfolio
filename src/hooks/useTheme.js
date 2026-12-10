import { useCallback, useEffect, useState } from "react";

const MODE_KEY = "theme";
const STYLE_KEY = "style";

/** Theme styles. Each works in light and dark mode. */
export const STYLES = [
  {
    id: "brutal",
    label: "Neubrutalism",
    description: "Thick borders, hard shadows, flat colour. The default.",
  },
  {
    id: "minimal",
    label: "Minimal",
    description: "Clean and quiet.",
  },
  {
    id: "glass",
    label: "Glassmorphism",
    description: "Frosted panels layered over colour.",
  },
  {
    id: "neumorph",
    label: "Neumorphism",
    description: "Soft shapes raised from one surface.",
  },
];

export const DEFAULT_STYLE = "brutal";

const STYLE_IDS = STYLES.map((style) => style.id);

const read = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: the choice lasts for this visit only */
  }
};

const storedMode = () => {
  const value = read(MODE_KEY);
  return value === "light" || value === "dark" ? value : null;
};

// Pure black is the house look; light mode is one click away.
export const DEFAULT_MODE = "dark";

const storedStyle = () => {
  const value = read(STYLE_KEY);
  return STYLE_IDS.includes(value) ? value : DEFAULT_STYLE;
};

/**
 * Light/dark mode plus theme style. Dark (pure black) until the visitor
 * picks a mode; both choices are remembered. index.html applies
 * them before React mounts so there is no flash.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState(() => storedMode() ?? DEFAULT_MODE);
  const [style, setStyleState] = useState(storedStyle);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.style = style;
  }, [style]);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      write(MODE_KEY, next);
      return next;
    });
  }, []);

  const setStyle = useCallback((next) => {
    if (!STYLE_IDS.includes(next)) return;
    write(STYLE_KEY, next);
    setStyleState(next);
  }, []);

  return { theme, toggle, style, setStyle };
};

export default useTheme;
