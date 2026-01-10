import React from 'react';

/**
 * Reusable Badge Component
 * 
 * @component
 * @description Small badge for tags, skills, and status indicators
 * Supports different color variants and sizes
 * 
 * @param {Object} props
 * @param {string} props.variant - Badge color: 'primary', 'secondary', 'success', 'warning'
 * @param {string} props.size - Badge size: 'sm', 'md', 'lg'
 * @param {React.ReactNode} props.children - Badge content
 * 
 * @example
 * <Badge variant="primary" size="sm">React</Badge>
 */
const Badge = ({
  variant = 'primary',
  size = 'sm',
  children,
  className = '',
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    secondary: 'bg-arch/10 text-arch border-arch/30',
    success: 'bg-green-500/10 text-green-400 border-green-500/30',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  };

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-3 py-1',
    lg: 'text-sm px-4 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
