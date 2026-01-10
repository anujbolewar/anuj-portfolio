/**
 * Stat Card Component
 * 
 * @component
 * @description Animated statistics card with counter effect
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Animated Counter Hook
 */
const useAnimatedCounter = (value, duration = 2, isInView) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return count;
};

/**
 * @param {Object} props
 * @param {Object} props.stat - Stat data object
 * @param {React.Component} props.stat.icon - Icon component
 * @param {number} props.stat.value - Target value
 * @param {string} props.stat.suffix - Suffix to display (e.g., '+')
 * @param {string} props.stat.label - Main label
 * @param {string} props.stat.description - Description text
 * @param {string} props.stat.color - Tailwind color class
 * @param {number} props.index - Card index for stagger animation
 */
const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useAnimatedCounter(stat.value, 2, isInView);

  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -5, 
        boxShadow: '0 10px 40px rgba(23, 147, 209, 0.3)' 
      }}
      className="glass-card group relative overflow-hidden"
    >
      {/* Background Glow Effect */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${stat.color.replace('text-', 'from-')}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="flex items-center justify-center mb-4">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className={`p-3 rounded-lg bg-${stat.color.replace('text-', '')}/10 ${stat.color}`}
          >
            <Icon size={24} />
          </motion.div>
        </div>

        {/* Counter */}
        <div className="text-center mb-2">
          <h3 className={`text-4xl font-bold ${stat.color}`}>
            {count}
            {stat.suffix}
          </h3>
        </div>

        {/* Label */}
        <div className="text-center">
          <p className="text-white font-medium mb-1">{stat.label}</p>
          <p className="text-xs text-zinc-500">{stat.description}</p>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
          className={`absolute bottom-0 left-0 h-1 ${stat.color.replace('text-', 'bg-')}/50`}
        />
      </div>
    </motion.div>
  );
};

export default StatCard;
