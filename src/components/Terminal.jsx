import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMinus, FiMaximize2, FiX, FiCopy, FiCheck, FiTerminal } from 'react-icons/fi';
import {
  processCommand,
  getWelcomeMessage,
  getCommandSuggestions,
  getAvailableCommands,
} from '../utils/terminalCommands';

/**
 * Terminal Component - Interactive Linux-style terminal
 * @description Mimics a real terminal with command processing and history
 */

const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [suggestion, setSuggestion] = useState('');

  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const terminalRef = useRef(null);

  /**
   * Initialize terminal with welcome message
   */
  useEffect(() => {
    const welcomeMsg = getWelcomeMessage();
    setHistory([{ type: 'output', content: welcomeMsg }]);
  }, []);

  /**
   * Auto-focus input on mount and when terminal is clicked
   */
  useEffect(() => {
    if (!isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isMinimized]);

  /**
   * Scroll to bottom when new output is added
   */
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  /**
   * Handle command submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add command to history
    const newHistory = [...history, { type: 'command', content: input }];
    setCommandHistory([...commandHistory, input]);
    setHistoryIndex(-1);

    // Process command
    const output = processCommand(input);

    // Handle special commands
    if (output === '__CLEAR__') {
      setHistory([]);
    } else {
      setHistory([...newHistory, { type: 'output', content: output }]);
    }

    setInput('');
    setSuggestion('');
  };

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = (e) => {
    // Arrow Up - Previous command
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    }

    // Arrow Down - Next command
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        } else {
          setHistoryIndex(-1);
          setInput('');
        }
      }
    }

    // Tab - Command suggestion
    if (e.key === 'Tab') {
      e.preventDefault();
      if (input) {
        const suggestions = getCommandSuggestions(input);
        if (suggestions.length === 1) {
          setInput(suggestions[0]);
          setSuggestion('');
        } else if (suggestions.length > 1) {
          setSuggestion(suggestions.join(', '));
        }
      } else {
        setSuggestion(getAvailableCommands().join(', '));
      }
    }

    // Ctrl+L - Clear screen
    if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      setHistory([]);
    }
  };

  /**
   * Handle input change
   */
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    // Show suggestion
    if (value) {
      const suggestions = getCommandSuggestions(value);
      if (suggestions.length > 0) {
        setSuggestion(suggestions[0].substring(value.length));
      } else {
        setSuggestion('');
      }
    } else {
      setSuggestion('');
    }
  };

  /**
   * Copy output to clipboard
   */
  const copyToClipboard = (content, index) => {
    // Remove HTML tags for plain text copy
    const plainText = content.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(plainText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  /**
   * Toggle minimize
   */
  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  /**
   * Toggle fullscreen
   */
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <section id="terminal" className="section-spacing relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container-page relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-arch">Interactive Terminal</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Explore my portfolio through a Linux-style terminal interface
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          ref={terminalRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mx-auto transition-all duration-300 ${
            isFullscreen ? 'fixed inset-4 z-50 max-w-none' : 'max-w-4xl'
          }`}
        >
          <div className="terminal overflow-hidden rounded-lg shadow-2xl">
            {/* Terminal Header */}
            <div className="terminal-header bg-panel/90 backdrop-blur px-4 py-3 flex items-center justify-between border-b border-slate-700/50">
              <div className="flex items-center gap-2">
                {/* Window Buttons */}
                <motion.button
                  onClick={toggleMinimize}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"
                  aria-label="Minimize"
                />
                <motion.button
                  onClick={toggleFullscreen}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"
                  aria-label="Maximize"
                />
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
                  aria-label="Close"
                  onClick={() => setIsMinimized(true)}
                />
              </div>

              <div className="flex items-center gap-2 font-mono text-sm text-accent">
                <FiTerminal size={16} />
                <span>anuj@arch:~$</span>
              </div>

              <div className="w-20" /> {/* Spacer for centering */}
            </div>

            {/* Terminal Body */}
            <AnimatePresence>
              {!isMinimized && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  {/* Output Area */}
                  <div
                    ref={outputRef}
                    onClick={() => inputRef.current?.focus()}
                    className={`font-mono text-sm bg-surface/95 backdrop-blur p-6 overflow-y-auto cursor-text ${
                      isFullscreen ? 'h-[calc(100vh-8rem)]' : 'h-96'
                    }`}
                  >
                    {/* Command History */}
                    {history.map((item, index) => (
                      <div key={index} className="mb-4 group">
                        {item.type === 'command' ? (
                          <div className="flex items-start gap-2">
                            <span className="terminal-prompt select-none">visitor@anuj:~$</span>
                            <span className="text-snow">{item.content}</span>
                          </div>
                        ) : (
                          <div className="relative">
                            <div
                              className="text-green-400 leading-relaxed whitespace-pre-wrap"
                              dangerouslySetInnerHTML={{ __html: item.content }}
                            />
                            {/* Copy Button */}
                            <motion.button
                              onClick={() => copyToClipboard(item.content, index)}
                              className="absolute top-0 right-0 p-2 glass rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              aria-label="Copy output"
                            >
                              {copiedIndex === index ? (
                                <FiCheck size={14} className="text-green-400" />
                              ) : (
                                <FiCopy size={14} className="text-muted" />
                              )}
                            </motion.button>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Command Input */}
                    <form onSubmit={handleSubmit} className="flex items-start gap-2">
                      <span className="terminal-prompt select-none">visitor@anuj:~$</span>
                      <div className="flex-1 relative">
                        <input
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={handleInputChange}
                          onKeyDown={handleKeyDown}
                          className="w-full bg-transparent text-snow outline-none font-mono"
                          spellCheck="false"
                          autoComplete="off"
                          autoFocus
                        />
                        {/* Command Suggestion */}
                        {suggestion && input && (
                          <span className="absolute left-0 top-0 text-muted pointer-events-none">
                            {input}
                            <span className="opacity-50">{suggestion}</span>
                          </span>
                        )}
                        {/* Blinking Cursor */}
                        <span className="terminal-cursor" />
                      </div>
                    </form>

                    {/* Tab Suggestions */}
                    {suggestion && !input.includes(suggestion) && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-muted text-xs"
                      >
                        <span className="opacity-70">Suggestions: {suggestion}</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Help Text */}
          {!isMinimized && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center text-sm text-muted font-mono"
            >
              <p>
                Type <span className="text-arch">'help'</span> for commands •{' '}
                <span className="text-arch">↑↓</span> for history •{' '}
                <span className="text-arch">Tab</span> for suggestions •{' '}
                <span className="text-arch">Ctrl+L</span> to clear
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;
