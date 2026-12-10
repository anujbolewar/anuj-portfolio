import { useEffect, useRef, useState } from "react";
import { FiCheck, FiLayers } from "react-icons/fi";
import { STYLES } from "../hooks/useTheme";

/**
 * Button that opens a small panel for choosing the theme style.
 * Closes on Escape, outside click or after a choice.
 */
const ThemeMenu = ({ style, onSelect }) => {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const current = STYLES.find((item) => item.id === style) ?? STYLES[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={`Theme style: ${current.label}. Change theme style`}
        aria-expanded={open}
        aria-controls="theme-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors hover:text-ink"
      >
        <FiLayers size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          id="theme-menu"
          role="group"
          aria-label="Theme style"
          className="surface absolute right-[-44px] top-[48px] z-50 w-[288px] p-2 md:right-0"
        >
          <p className="t-caption px-3 pb-1 pt-2 text-ink-2">Theme</p>
          <ul>
            {STYLES.map((item) => {
              const selected = item.id === style;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onSelect(item.id);
                      setOpen(false);
                      button.current?.focus();
                    }}
                    className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-chip ${
                      selected ? "bg-chip" : ""
                    }`}
                  >
                    <span className="flex-1">
                      <span className="block text-[17px] font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="block text-[16px] text-ink-2 md:text-[14px]">
                        {item.description}
                      </span>
                    </span>
                    {selected && (
                      <FiCheck
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-accent"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ThemeMenu;
