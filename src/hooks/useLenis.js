/**
 * Lenis Smooth Scroll Hook
 *
 * @hook
 * @description Initializes and manages Lenis smooth scroll library
 * Provides buttery smooth scrolling experience across the entire site
 *
 * Features:
 * - Smooth momentum-based scrolling
 * - Touch device support
 * - Scroll-to-section functionality
 * - Performance optimized with RAF
 * - Stop/start scroll control
 * - Event listeners for scroll events
 *
 * @returns {Object} Lenis instance and helper methods
 *
 * @example
 * const { scrollToSection, stopScroll, startScroll, lenisInstance } = useLenis();
 * scrollToSection('projects');
 */
import { useEffect, useRef, useCallback } from "react";
import Lenis from "@studio-freight/lenis";

export const useLenis = () => {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis with optimal settings for portfolio
    const lenis = new Lenis({
      duration: 1.2, // Smooth but not too slow
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing function
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      smoothTouch: false, // Keep native scrolling on mobile
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Add Lenis class to HTML element for CSS targeting
    document.documentElement.classList.add("lenis");

    // RAF loop for smooth updates
    function raf(time) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    // Start RAF loop
    rafRef.current = requestAnimationFrame(raf);

    // Optional: Log scroll events (useful for debugging)
    // lenis.on('scroll', ({ scroll, limit, velocity, direction, progress }) => {
    //   console.log({ scroll, limit, velocity, direction, progress });
    // });

    // Cleanup on unmount
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  /**
   * Scroll to a specific section by ID
   * @param {string} sectionId - Section ID without # symbol
   * @param {Object} options - Scroll options
   */
  const scrollToSection = useCallback((sectionId, options = {}) => {
    if (lenisRef.current) {
      const target = document.getElementById(sectionId);
      if (target) {
        lenisRef.current.scrollTo(target, {
          offset: -80, // Account for fixed navbar
          duration: 1.2,
          ...options,
        });
      }
    }
  }, []);

  /**
   * Stop smooth scrolling
   */
  const stopScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
  }, []);

  /**
   * Start/resume smooth scrolling
   */
  const startScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
    }
  }, []);

  /**
   * Scroll to top
   */
  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    }
  }, []);

  return {
    scrollToSection,
    scrollToTop,
    stopScroll,
    startScroll,
    lenisInstance: lenisRef.current,
  };
};

export default useLenis;
