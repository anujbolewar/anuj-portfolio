import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Section Header Component with Personality
 * 
 * @component
 * @description Section header with hand-drawn squiggly underlines and asymmetric layout
 * Adds human touches and playful personality to section headings
 * 
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {string} props.description - Section description
 * @param {boolean} props.centered - Center align text (default: false for asymmetry)
 * @param {Object} props.variants - Framer Motion variants
 * 
 * @example
 * <SectionHeader
 *   title="Stuff I've Built"
 *   description="Projects that actually work (most of the time)"
 * />
 */
const SectionHeader = ({
  title,
  description,
  centered = false, // Default to asymmetric for personality
  variants,
  className = '',
}) => {
  return (
    <motion.div
      className={`mb-16 ${centered ? 'text-center' : 'ml-2 sm:ml-4'} ${className}`}
      variants={variants}
    >
      {/* Title with squiggly underline */}
      <div className="relative inline-block">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 relative">
          <span className="text-gradient-arch hover-bounce">{title}</span>
        </h2>
        
        {/* Hand-drawn squiggly underline SVG */}
        <svg
          className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
          viewBox="0 0 200 10"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M 0 5 Q 10 2, 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-accent opacity-60"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
          />
        </svg>
      </div>
      
      {description && (
        <motion.p
          className={`text-lg text-muted max-w-2xl mt-6 ${centered ? 'mx-auto' : ''}`}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
