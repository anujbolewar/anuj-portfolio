import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin accent bar under the nav showing how far down the page you are. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-[52px] z-50 h-[2px] origin-left bg-accent-fill"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
};

export default ScrollProgress;
