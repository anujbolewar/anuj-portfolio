import React from 'react';
import { motion } from 'framer-motion';

/**
 * Loading Spinner Component
 * 
 * @component
 * @description Animated loading spinner with customizable size and color
 * 
 * @param {Object} props
 * @param {string} props.size - Spinner size: 'sm', 'md', 'lg'
 * @param {string} props.color - Spinner color class
 * @param {string} props.text - Optional loading text
 * 
 * @example
 * <LoadingSpinner size="md" text="Loading..." />
 */
const LoadingSpinner = ({
  size = 'md',
  color = 'border-cyan-500',
  text,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 border-2',
    md: 'w-16 h-16 border-4',
    lg: 'w-24 h-24 border-4',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} ${color} border-t-transparent rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {text && <p className="text-muted text-sm">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
