const isExternal = (href) => /^https?:\/\//.test(href ?? "");

const VARIANTS = {
  filled:
    "inline-flex min-h-[44px] items-center justify-center rounded-pill bg-accent-fill px-[22px] text-[17px] text-white transition-opacity hover:opacity-90",
  "filled-sm":
    "inline-flex min-h-[32px] items-center justify-center rounded-pill bg-accent-fill px-4 text-[14px] text-white transition-opacity hover:opacity-90",
  link: "inline-flex min-h-[44px] items-center text-[17px] text-accent hover:underline",
};

/**
 * Button or link. Variants: "filled" (accent pill), "filled-sm" (small pill)
 * and "link" (plain text link with a chevron).
 * Renders an <a> when href is given, otherwise a <button>.
 */
const Button = ({
  variant = "filled",
  href,
  newTab,
  className = "",
  children,
  ...props
}) => {
  const classes = `${VARIANTS[variant] ?? VARIANTS.filled} ${className}`;
  const content = (
    <>
      {children}
      {variant === "link" && (
        <span aria-hidden="true" className="ml-1">
          ›
        </span>
      )}
    </>
  );

  if (href) {
    const external = newTab ?? isExternal(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
};

export default Button;
