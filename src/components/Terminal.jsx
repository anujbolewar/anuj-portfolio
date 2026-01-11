import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMinus, FiMaximize2, FiX, FiCopy, FiCheck, FiTerminal } from 'react-icons/fi';
import {
  processCommand,
  getWelcomeMessage,
  getCommandSuggestions,
  getAvailableCommands,
} from '../utils/terminalCommands';
import DigitalGlobe from './DigitalGlobe';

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
    <section id="terminal" className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 text-center"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Interactive Terminal
          </h2>
          <p className="text-sm text-gray-400">
            Explore my portfolio through commands
          </p>
        </motion.div>

        {/* Terminal + Globe Layout */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-6 lg:gap-12">
          {/* Terminal Window */}
          <motion.div
          ref={terminalRef}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`transition-all duration-300 flex-shrink-0 w-full ${
            isFullscreen ? 'fixed inset-4 z-50 max-w-none' : 'lg:w-auto lg:max-w-3xl'
          }`}
        >
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-lg">
            {/* Terminal Header */}
            <div className="bg-[#0f0f0f] px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                {/* Window Buttons */}
                <button
                  onClick={toggleMinimize}
                  className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 active:scale-90 transition-all"
                  aria-label="Close"
                />
                <button
                  onClick={toggleMinimize}
                  className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 active:scale-90 transition-all"
                  aria-label="Minimize"
                />
                <button
                  onClick={toggleFullscreen}
                  className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 active:scale-90 transition-all"
                  aria-label="Maximize"
                />
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                <FiTerminal size={14} />
                <span>terminal</span>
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
                    className={`font-mono text-xs bg-black/90 p-4 overflow-y-auto overflow-x-hidden cursor-text leading-relaxed ${
                      isFullscreen ? 'h-[calc(100vh-8rem)]' : 'h-64 sm:h-80'
                    }`}
                    style={{ WebkitOverflowScrolling: 'touch' }}
                  >
                    {/* Command History */}
                    {history.map((item, index) => (
                      <div key={index} className="mb-2 group">
                        {item.type === 'command' ? (
                          <div className="flex items-center gap-2" style={{ height: '1.5rem' }}>
                            <span className="terminal-prompt select-none">visitor@anuj:~$</span>
                            <span className="text-snow" style={{
                              fontFamily: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
                              fontSize: '0.75rem',
                              lineHeight: '1.5rem',
                              height: '1.5rem',
                              padding: 0,
                              margin: 0,
                              display: 'inline-flex',
                              alignItems: 'center'
                            }}>{item.content}</span>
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
                    <form onSubmit={handleSubmit} className="flex items-center gap-2" style={{ height: '1.5rem' }}>
                      <span className="terminal-prompt select-none">visitor@anuj:~$</span>
                      <div className="flex-1 flex items-center" style={{ height: '1.5rem' }}>
                        <input
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={handleInputChange}
                          onKeyDown={handleKeyDown}
                          className="w-full bg-transparent text-snow outline-none"
                          style={{
                            fontFamily: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
                            fontSize: '0.75rem',
                            lineHeight: '1.5rem',
                            height: '1.5rem',
                            padding: 0,
                            margin: 0,
                            border: 'none'
                          }}
                          spellCheck="false"
                          autoComplete="off"
                          autoFocus
                        />
                        {/* Command Suggestion */}
                        {suggestion && input && (
                          <span className="absolute left-0 top-0 text-muted pointer-events-none" style={{
                            fontFamily: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",
                            fontSize: '0.75rem',
                            lineHeight: '1.5rem'
                          }}>
                            {input}
                            <span className="opacity-50">{suggestion}</span>
                          </span>
                        )}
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
              transition={{ delay: 0.3 }}
              className="mt-3 text-xs text-gray-500 font-mono px-1"
            >
              <p className="leading-relaxed">
                Type <span className="text-emerald-400">'help'</span> for commands •{' '}
                <span className="text-emerald-400 hidden sm:inline">↑↓</span>
                <span className="text-emerald-400 sm:hidden">swipe</span> history •{' '}
                <span className="text-emerald-400">Tab</span> suggestions
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Digital Globe - Hidden in fullscreen mode */}
        {!isFullscreen && (
          <div className="hidden lg:flex items-center justify-center flex-shrink-0">
            <DigitalGlobe />
          </div>
        )}
      </div>
      </div>
    </section>
  );
};

export default Terminal;
