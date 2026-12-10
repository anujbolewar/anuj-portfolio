/**
 * Surface for grouped content. Background, border, shadow, radius and blur
 * come from the active theme style (see .surface in index.css).
 */
const Card = ({ as: Tag = "div", className = "", children, ...props }) => (
  <Tag
    className={`surface ${className}`}
    {...props}
  >
    {children}
  </Tag>
);

export default Card;
