import Reveal from "./Reveal";

/**
 * Eyebrow + headline + optional sub line. The headline is the section's h2.
 */
const SectionHeader = ({ eyebrow, headline, sub, className = "" }) => (
  <Reveal as="header" className={`mb-12 md:mb-16 ${className}`}>
    {eyebrow && <p className="t-caption mb-3 text-ink-2">{eyebrow}</p>}
    <h2 className="t-headline">{headline}</h2>
    {sub && <p className="t-body-lg mt-4 max-w-prose text-ink-2">{sub}</p>}
  </Reveal>
);

export default SectionHeader;
