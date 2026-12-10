import { useEffect, useMemo, useRef, useState } from "react";
import { nav, person, projects } from "../data/profile";
import { STYLES } from "../hooks/useTheme";
import Modal from "./common/Modal";

const SECTIONS = [
  ...nav.filter((item) => item.label !== "Work"),
  { id: "glance", label: "At a glance (for recruiters)" },
  { id: "stack", label: "Exploded view" },
  { id: "research", label: "Research" },
  { id: "about-leadership", label: "Leadership & awards" },
  { id: "skills", label: "Skills" },
];

const buildCommands = () => [
  ...SECTIONS.map((item) => ({
    id: `go-${item.label}`,
    label: `Go to ${item.label}`,
    group: "Navigate",
    section: item.id,
  })),
  { id: "resume", label: "Open resume", group: "Actions", href: person.resume },
  {
    id: "email",
    label: `Email ${person.email}`,
    group: "Actions",
    href: `mailto:${person.email}`,
    sameTab: true,
  },
  { id: "theme", label: "Switch light / dark mode", group: "Actions", action: "theme" },
  ...STYLES.map((item) => ({
    id: `style-${item.id}`,
    label: `Theme: ${item.label}`,
    group: "Theme",
    action: "style",
    value: item.id,
  })),
  { id: "terminal", label: "Open terminal", group: "Actions", action: "terminal" },
  ...projects.map((project) => ({
    id: `project-${project.id}`,
    label: `${project.name} on GitHub`,
    group: "Projects",
    href: project.code,
  })),
  { id: "github", label: "GitHub", group: "Social", href: person.github },
  { id: "linkedin", label: "LinkedIn", group: "Social", href: person.linkedin },
  { id: "x", label: "X", group: "Social", href: person.x },
];

const CommandPalette = ({
  onClose,
  onNavigate,
  onToggleTheme,
  onSetStyle,
  onOpenTerminal,
}) => {
  const commands = useMemo(buildCommands, []);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.group}`.toLowerCase().includes(needle)
    );
  }, [commands, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (command) => {
    if (!command) return;
    onClose();
    // Wait for the dialog to close and return focus before acting.
    window.setTimeout(() => {
      if (command.section) onNavigate(command.section);
      else if (command.action === "theme") onToggleTheme();
      else if (command.action === "style") onSetStyle(command.value);
      else if (command.action === "terminal") onOpenTerminal();
      else if (command.sameTab) window.location.href = command.href;
      else if (command.href)
        window.open(command.href, "_blank", "noopener,noreferrer");
    }, 0);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % Math.max(results.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(
        (index) => (index - 1 + results.length) % Math.max(results.length, 1)
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[active]);
    }
  };

  return (
    <Modal
      label="Command palette"
      onClose={onClose}
      align="top"
      className="max-w-[560px]"
    >
      <input
        ref={inputRef}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a command or search"
        aria-label="Search commands"
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={
          results[active] ? `palette-${results[active].id}` : undefined
        }
        autoComplete="off"
        spellCheck={false}
        className="h-14 w-full border-b border-hairline bg-transparent px-5 text-[17px] text-ink outline-none placeholder:text-ink-2"
      />

      <ul
        id="palette-list"
        ref={listRef}
        role="listbox"
        aria-label="Commands"
        className="max-h-[50vh] overflow-y-auto p-2"
      >
        {results.length === 0 && (
          <li className="px-3 py-4 text-ink-2">No matching commands.</li>
        )}
        {results.map((command, index) => (
          <li
            key={command.id}
            id={`palette-${command.id}`}
            role="option"
            aria-selected={index === active}
            onMouseEnter={() => setActive(index)}
            onClick={() => run(command)}
            className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-4 rounded-xl px-3 ${
              index === active ? "bg-chip" : ""
            }`}
          >
            <span className="text-ink">{command.label}</span>
            <span className="text-[16px] text-ink-2 md:text-[14px]">{command.group}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
};

export default CommandPalette;
