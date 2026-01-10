/**
 * Terminal Input Component
 * 
 * @component
 * @description Terminal command input with prompt
 */

import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {Object} props
 * @param {Object} props.terminal - Terminal hook instance
 */
const TerminalInput = ({ terminal }) => {
  const { input, setInput, handleCommand, navigateHistory, inputRef } = terminal;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      navigateHistory('up');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      navigateHistory('down');
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Prompt */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-accent"
      >
        ❯
      </motion.span>

      {/* Input Field */}
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 bg-transparent text-arch outline-none caret-arch placeholder-zinc-600"
        placeholder="Type 'help' for available commands..."
        spellCheck={false}
        autoComplete="off"
        autoFocus
      />

      {/* Blinking Cursor */}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className="text-arch"
      >
        █
      </motion.span>
    </div>
  );
};

export default TerminalInput;
