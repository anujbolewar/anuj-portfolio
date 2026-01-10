/**
 * Hero Content Component
 * 
 * @component
 * @description Main hero text with animated typing effect
 */

import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../../utils/constants';

const HeroContent = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-center"
    >
      {/* Greeting */}
      <motion.p
        variants={itemVariants}
        className="text-arch font-mono text-sm md:text-base mb-4"
      >
        Hi, my name is
      </motion.p>

      {/* Name */}
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
      >
        {PERSONAL_INFO.name}
      </motion.h1>

      {/* Role with gradient */}
      <motion.h2
        variants={itemVariants}
        className="text-2xl md:text-4xl lg:text-5xl font-bold text-gradient-arch mb-6"
      >
        {PERSONAL_INFO.role}
      </motion.h2>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto mb-8"
      >
        {PERSONAL_INFO.description}
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-arch/10 border border-arch text-arch rounded-lg font-medium hover:bg-arch/20 transition-colors"
        >
          Get In Touch
        </motion.a>
        
        <motion.a
          href={PERSONAL_INFO.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-transparent border border-zinc-700 text-zinc-300 rounded-lg font-medium hover:border-accent hover:text-accent transition-colors"
        >
          View Resume
        </motion.a>
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
