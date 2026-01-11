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
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ 
        y: -3, 
        boxShadow: '0 4px 20px rgba(16, 185, 129, 0.15)' 
      }}
      className="bg-[#0f0f0f] border border-white/5 rounded-xl p-4 group relative overflow-hidden hover:border-emerald-500/20 transition-all"
    >
      {/* Subtle Background Glow */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="flex items-center justify-center mb-3">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className={`p-2 rounded-lg bg-emerald-500/10 ${stat.color}`}
          >
            <Icon size={20} />
          </motion.div>
        </div>

        {/* Counter */}
        <div className="text-center mb-1.5">
          <h3 className={`text-3xl font-bold ${stat.color}`}>
            {count}
            {stat.suffix}
          </h3>
        </div>

        {/* Label */}
        <div className="text-center">
          <p className="text-white text-sm font-medium mb-0.5">{stat.label}</p>
          <p className="text-[11px] text-zinc-500">{stat.description}</p>
        </div>

        {/* Subtle Progress Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 0.8, delay: 0.3 + index * 0.08 }}
          className="absolute bottom-0 left-0 h-0.5 bg-emerald-500/30"
        />
      </div>
    </motion.div>
  );
};

export default StatCard;
