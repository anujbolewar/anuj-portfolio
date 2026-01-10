/**
 * Scroll Animation Hook
 *
 * @hook
 * @description Provides scroll-based animation utilities
 * Works with Framer Motion viewport triggers and Lenis
 *
 * @returns {Object} Scroll utilities and states
 *
 * @example
 * const { scrollProgress, isScrolled } = useScrollAnimation();
 */
import { useState, useEffect } from "react";

const useScrollAnimation = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 20);

      // Calculate scroll progress (0 to 1)
      const maxScroll = documentHeight - windowHeight;
      const progress = Math.min(currentScrollY / maxScroll, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return {
    scrollY,
    scrollProgress,
    isScrolled,
  };
};

export default useScrollAnimation;
