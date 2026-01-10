/**
 * Scroll To Top Button Component
 * 
 * @component
 * @description Floating button that appears on scroll to return to top
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

/**
 * @param {Object} props
 * @param {number} [props.showAfter=300] - Scroll distance before showing button
 * @returns {JSX.Element}
 */
const ScrollToTop = ({ showAfter = 300 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAfter]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-arch/10 hover:bg-arch/20 border border-arch/50 rounded-lg backdrop-blur-sm transition-colors group"
          aria-label="Scroll to top"
        >
          <FiArrowUp 
            className="text-arch group-hover:text-accent transition-colors" 
            size={24} 
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
