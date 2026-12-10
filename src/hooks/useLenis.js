import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";

const NAV_OFFSET = -52;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Smooth scrolling with Lenis. Falls back to native scrolling when the
 * visitor prefers reduced motion.
 */
export const useLenis = () => {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId, options = {}) => {
    const id = String(sectionId).replace(/^#/, "");
    const target = document.getElementById(id);
    if (!target) return;
    // Absolute position from the browser's own scroll offset. Handing Lenis
    // the element makes it add its internal scroll value, which can lag after
    // a native scroll and overshoot the target.
    const top = target.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    if (lenisRef.current) {
      // force: still scroll if Lenis is momentarily stopped by a closing overlay.
      lenisRef.current.scrollTo(top, { force: true, ...options });
    } else {
      window.scrollTo({ top, behavior: "auto" });
    }
    target.focus?.({ preventScroll: true });
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const stopScroll = useCallback(() => lenisRef.current?.stop(), []);
  const startScroll = useCallback(() => lenisRef.current?.start(), []);

  return { scrollToSection, scrollToTop, stopScroll, startScroll };
};

export default useLenis;
