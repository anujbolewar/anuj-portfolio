/**
 * Terminal Logic Hook
 *
 * @hook
 * @description Manages terminal state, command history, and command execution
 * Separates terminal business logic from UI components
 *
 * @returns {Object} Terminal state and handlers
 *
 * @example
 * const { history, input, handleCommand } = useTerminal();
 */
import { useState, useCallback, useRef } from "react";
import { TERMINAL_COMMANDS } from "../utils/terminalCommands";

const useTerminal = () => {
  const [history, setHistory] = useState([
    {
      type: "output",
      content:
        'Welcome to Anuj\'s Portfolio Terminal! Type "help" to see available commands.',
    },
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);

  /**
   * Execute a terminal command
   */
  const executeCommand = useCallback((cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    // Add command to history
    setHistory((prev) => [...prev, { type: "command", content: cmd }]);

    // Find and execute command
    const command = TERMINAL_COMMANDS[trimmedCmd];

    if (command) {
      setHistory((prev) => [
        ...prev,
        { type: "output", content: command.output },
      ]);

      // Execute command action if exists
      if (command.action) {
        command.action();
      }
    } else if (trimmedCmd) {
      setHistory((prev) => [
        ...prev,
        {
          type: "error",
          content: `Command not found: ${trimmedCmd}. Type "help" for available commands.`,
        },
      ]);
    }
  }, []);

  /**
   * Handle command submission
   */
  const handleCommand = useCallback(() => {
    if (!input.trim()) return;

    executeCommand(input);
    setCommandHistory((prev) => [...prev, input]);
    setHistoryIndex(-1);
    setInput("");
  }, [input, executeCommand]);

  /**
   * Navigate command history with arrow keys
   */
  const navigateHistory = useCallback(
    (direction) => {
      if (commandHistory.length === 0) return;

      let newIndex = historyIndex;

      if (direction === "up") {
        newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
      } else if (direction === "down") {
        newIndex =
          historyIndex === -1
            ? -1
            : Math.min(commandHistory.length - 1, historyIndex + 1);
      }

      setHistoryIndex(newIndex);
      setInput(newIndex === -1 ? "" : commandHistory[newIndex]);
    },
    [commandHistory, historyIndex]
  );

  /**
   * Clear terminal
   */
  const clearTerminal = useCallback(() => {
    setHistory([{ type: "output", content: "Terminal cleared." }]);
  }, []);

  return {
    history,
    input,
    setInput,
    handleCommand,
    navigateHistory,
    clearTerminal,
    inputRef,
  };
};

export default useTerminal;
