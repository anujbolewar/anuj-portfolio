import { useCallback, useEffect, useState } from "react";

const KEY = "theme";

const readStored = () => {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
};

const systemTheme = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const apply = (theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
};

/**
 * Follows the system setting until the visitor picks a theme, then
 * remembers the choice. The initial class is set by an inline script in
 * index.html so there is no flash before React mounts.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState(() => readStored() ?? systemTheme());

  useEffect(() => {
    apply(theme);
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!readStored()) setTheme(systemTheme());
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(KEY, next);
      } catch {
        /* storage unavailable: the choice lasts for this visit only */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
};

export default useTheme;
