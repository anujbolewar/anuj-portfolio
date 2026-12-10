import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import {
  CLEAR,
  runCommand,
  suggestCommands,
  welcome,
} from "../utils/terminalCommands";
import Modal from "./common/Modal";

const PROMPT = "visitor@anuj:~$";

const Line = ({ line }) => {
  if (typeof line === "string") return <div>{line || " "}</div>;
  if (line.href) {
    const indent = line.text.match(/^\s*/)[0];
    const external = /^https?:\/\//.test(line.href) || line.href.endsWith(".pdf");
    return (
      <div>
        {indent}
        <a
          href={line.href}
          className="text-accent underline-offset-2 hover:underline"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {line.text.trim()}
        </a>
      </div>
    );
  }
  return (
    <div className={line.tone === "accent" ? "text-accent" : "text-ink-2"}>
      {line.text}
    </div>
  );
};

const Terminal = ({ onClose }) => {
  const [entries, setEntries] = useState(() => [{ output: welcome() }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef(null);
  const scroller = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [entries]);

  const submit = (event) => {
    event.preventDefault();
    const command = input.trim();
    setInput("");
    setCursor(-1);
    if (!command) return;
    setHistory((items) => [command, ...items]);
    if (command.toLowerCase() === CLEAR) {
      setEntries([]);
      return;
    }
    setEntries((items) => [...items, { command, output: runCommand(command) }]);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = Math.max(
        -1,
        Math.min(history.length - 1, cursor + (event.key === "ArrowUp" ? 1 : -1))
      );
      setCursor(next);
      setInput(next === -1 ? "" : history[next]);
    } else if (event.key === "Tab" && input.trim()) {
      const matches = suggestCommands(input);
      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0]);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    }
  };

  return (
    <Modal label="Terminal" onClose={onClose} className="max-w-[760px]">
      <div className="flex h-11 items-center justify-between border-b border-hairline pl-4">
        <span className="t-caption text-ink-2">Terminal</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close terminal"
          className="inline-flex h-11 w-11 items-center justify-center text-ink-2 hover:text-ink"
        >
          <FiX size={18} />
        </button>
      </div>

      <div
        ref={scroller}
        onClick={() => inputRef.current?.focus()}
        className="h-[60vh] max-h-[520px] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-[14px] leading-[1.6] text-ink"
      >
        <div aria-live="polite">
          {entries.map((entry, index) => (
            <div key={index} className="mb-3">
              {entry.command && (
                <div>
                  <span className="text-ink-2">{PROMPT}</span> {entry.command}
                </div>
              )}
              {entry.output.map((line, lineIndex) => (
                <Line key={lineIndex} line={line} />
              ))}
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 text-ink-2">
            {PROMPT}
            <span className="sr-only"> command</span>
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent font-mono text-[16px] text-ink caret-accent outline-none md:text-[14px]"
          />
        </form>
      </div>
    </Modal>
  );
};

export default Terminal;
