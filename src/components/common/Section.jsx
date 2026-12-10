/**
 * Page section with standard padding. `alt` uses the alternate background.
 * tabIndex -1 lets in-page navigation move keyboard focus here.
 */
const Section = ({ id, alt = false, labelledBy, className = "", children }) => (
  <section
    id={id}
    tabIndex={-1}
    aria-labelledby={labelledBy}
    className={`section ${alt ? "bg-bg-alt" : "bg-bg"} ${className}`}
  >
    {children}
  </section>
);

export default Section;
