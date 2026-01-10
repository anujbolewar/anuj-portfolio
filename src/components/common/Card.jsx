import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card Component
 * 
 * @component
 * @description A glass-morphism card component with hover effects
 * Used throughout the portfolio for consistent card styling
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.hoverable - Enable hover lift effect
 * @param {Object} props.variants - Framer Motion variants
 * 
 * @example
 * <Card hoverable>
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </Card>
 */
const Card = ({
  children,
  className = '',
  hoverable = true,
  variants,
  ...props
}) => {
  return (
    <motion.div
      className={`glass-card ${hoverable ? 'hover-lift' : ''} ${className}`}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
