/**
 * Terminal Output Component
 * 
 * @component
 * @description Displays terminal command history and output
 */

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * @param {Object} props
 * @param {Array} props.history - Command history array
 */
const TerminalOutput = ({ history }) => {
  const outputRef = useRef(null);

  // Auto-scroll to bottom when new output is added
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div 
      ref={outputRef}
      className="min-h-[400px] max-h-[600px] overflow-y-auto mb-4 space-y-2 scrollbar-thin scrollbar-thumb-arch/20 scrollbar-track-transparent"
    >
      <AnimatePresence initial={false}>
        {history.map((entry, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Command */}
            <div className="flex items-start gap-2 text-arch">
              <span className="text-accent">❯</span>
              <span>{entry.command}</span>
            </div>

            {/* Output */}
            {entry.output && (
              <div 
                className="ml-4 mt-1 text-zinc-400 whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: entry.output }}
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TerminalOutput;
