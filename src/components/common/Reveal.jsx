import { m, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Fade-and-rise on scroll, once. Renders a plain element when the visitor
 * prefers reduced motion.
 */
const Reveal = ({ as = "div", delay = 0, children, ...props }) => {
  const reduce = useReducedMotion();
  const Tag = as;

  if (reduce) return <Tag {...props}>{children}</Tag>;

  const Motion = m[as] ?? m.div;
  return (
    <Motion
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...props}
    >
      {children}
    </Motion>
  );
};

export default Reveal;
