/**
 * Surface for grouped content: card background, 18px radius, soft shadow in
 * light mode.
 */
const Card = ({ as: Tag = "div", className = "", children, ...props }) => (
  <Tag
    className={`rounded-card bg-card shadow-card ${className}`}
    {...props}
  >
    {children}
  </Tag>
);

export default Card;
