import { useEffect, useRef, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { nav, person } from "../data/profile";
import Button from "./common/Button";
import ThemeMenu from "./ThemeMenu";

const ThemeToggle = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors hover:text-ink"
  >
    {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
  </button>
);

const Navigation = ({
  theme,
  onToggleTheme,
  style,
  onSelectStyle,
  onLockScroll,
}) => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    onLockScroll?.(open);
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onLockScroll]);

  // Close the sheet if the window grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="glass-nav fixed inset-x-0 top-0 z-50 h-[52px]">
        <nav
          aria-label="Main"
          className="wrap-grid flex h-full items-center justify-between px-6 md:px-8"
        >
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-ink"
            onClick={() => setOpen(false)}
          >
            {person.name}
          </a>

          <div className="hidden items-center gap-7 md:flex">
            <ul className="flex items-center gap-7">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.id}`}
                    className="text-[14px] text-ink-2 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center">
              <ThemeMenu style={style} onSelect={onSelectStyle} />
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
            <Button variant="filled-sm" href={person.resume} newTab>
              Resume
            </Button>
          </div>

          <div className="flex items-center md:hidden">
            <ThemeMenu style={style} onSelect={onSelectStyle} />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink"
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-[52px] z-40 overflow-y-auto bg-sheet px-6 pb-10 pt-6 md:hidden"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.label} className="border-b border-hairline">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-[28px] font-semibold text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={person.resume} newTab>
              Resume
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
