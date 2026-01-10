/**
 * Terminal Section - Main Container
 * 
 * @component
 * @description Interactive terminal emulator section
 * Composition: TerminalHeader + TerminalOutput + TerminalInput
 */

import React from 'react';
import { motion } from 'framer-motion';
import TerminalHeader from './TerminalHeader';
import TerminalOutput from './TerminalOutput';
import TerminalInput from './TerminalInput';
import { useTerminal } from '../../../hooks/useTerminal';

const Terminal = () => {
  const terminal = useTerminal();

  return (
    <section id="terminal" className="py-20 px-4">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Terminal Window */}
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10">
            <TerminalHeader />
            
            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm">
              <TerminalOutput history={terminal.history} />
              <TerminalInput terminal={terminal} />
            </div>
          </div>

          {/* Help Text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center text-zinc-500 text-sm mt-4"
          >
            Type <code className="text-arch bg-arch/10 px-2 py-1 rounded">help</code> to see available commands
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;
