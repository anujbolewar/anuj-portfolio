/**
 * Terminal Header Component
 * 
 * @component
 * @description Terminal window header with traffic light buttons
 */

import React from 'react';
import { motion } from 'framer-motion';

const TerminalHeader = () => {
  return (
    <div className="bg-[#111111] px-4 py-3 flex items-center justify-between border-b border-[#1a1a1a]">
      {/* Traffic Light Buttons */}
      <div className="flex items-center gap-2">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-3 h-3 rounded-full bg-red-500 cursor-pointer"
          title="Close"
        />
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer"
          title="Minimize"
        />
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-3 h-3 rounded-full bg-green-500 cursor-pointer"
          title="Maximize"
        />
      </div>

      {/* Terminal Title */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <span className="text-zinc-400 text-sm font-mono">anuj@arch:~</span>
      </div>

      {/* Empty space for balance */}
      <div className="w-16" />
    </div>
  );
};

export default TerminalHeader;
