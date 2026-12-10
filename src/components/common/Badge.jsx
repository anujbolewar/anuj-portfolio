/**
 * Small grey pill chip. Becomes a link when href is given.
 */
const Badge = ({ href, className = "", children, ...props }) => {
  const base = `inline-flex items-center rounded-pill bg-chip px-3 text-[16px] text-ink md:text-[14px] ${className}`;

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={`${base} min-h-[44px] px-4 transition-colors hover:text-accent`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <span className={`${base} min-h-[28px]`} {...props}>
      {children}
    </span>
  );
};

export default Badge;
