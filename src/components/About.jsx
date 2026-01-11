import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDownload, FiCode, FiGithub, FiAward, FiLayers } from 'react-icons/fi';
import { PERSONAL_INFO, STATS } from '../utils/constants';

/**
 * About Component - Personal introduction with animated statistics
 * @description Showcases background, philosophy, and achievements
 */

const STAT_ITEMS = [
  {
    icon: FiCode,
    value: STATS.problemsSolved,
    suffix: '+',
    label: 'Problems Solved',
    description: 'LeetCode/Codeforces',
    color: 'text-purple-400',
  },
  {
    icon: FiGithub,
    value: STATS.githubContributions,
    suffix: '+',
    label: 'GitHub Contributions',
    description: 'Open Source',
    color: 'text-green-400',
  },
  {
    icon: FiLayers,
    value: STATS.projectsBuilt,
    suffix: '+',
    label: 'Projects Built',
    description: 'Production Ready',
    color: 'text-arch',
  },
  {
    icon: FiAward,
    value: STATS.technologiesMastered,
    suffix: '+',
    label: 'Technologies Mastered',
    description: 'Full Stack',
    color: 'text-accent',
  },
];

/**
 * Animated Counter Component
 */
const AnimatedCounter = ({ value, suffix, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

/**
 * Stat Card Component
 */
const StatCard = ({ stat, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(23, 147, 209, 0.3)' }}
      className="glass-card group relative overflow-hidden"
    >
      {/* Background Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${stat.color.replace('text-', 'from-')}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] flex items-center justify-center mb-4 ${stat.color} group-hover:border-cyan-500/50 transition-colors`}>
          <stat.icon size={24} />
        </div>

        {/* Counter */}
        <div className="mb-2">
          <h3 className="text-4xl font-bold text-gradient-arch">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </h3>
        </div>

        {/* Label */}
        <p className="font-semibold text-snow mb-1">{stat.label}</p>
        <p className="text-sm text-muted">{stat.description}</p>
      </div>

      {/* Decorative Corner */}
      <div className={`absolute top-0 right-0 w-20 h-20 ${stat.color} opacity-5 transform rotate-45 translate-x-10 -translate-y-10`} />
    </motion.div>
  );
};

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="section-spacing relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(23, 147, 209, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(23, 147, 209, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <motion.div
        className="container-page relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-arch">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Main Description */}
            <div className="glass-card space-y-4">
              <p className="text-lg leading-relaxed text-snow">
                Computer Science Engineering Graduate specializing in{' '}
                <span className="text-accent font-semibold">Artificial Intelligence and Machine Learning</span>{' '}
                at YCCE Nagpur. Passionate about software development, cybersecurity, and building 
                practical, real-world solutions.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                I believe in learning by building, writing clean and secure code, and continuous 
                improvement through curiosity. Every project is an opportunity to explore new 
                technologies and solve meaningful problems.
              </p>
            </div>

            {/* Philosophy Quote */}
            <motion.div
              className="glass-card border-l-4 border-accent relative overflow-hidden"
              whileHover={{ borderColor: 'rgba(23, 147, 209, 1)' }}
            >
              {/* Quote Icon Background */}
              <div className="absolute top-0 right-0 text-9xl text-arch/5 font-serif leading-none">
                "
              </div>
              
              <div className="relative z-10">
                <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-2">
                  My Philosophy
                </p>
                <blockquote className="text-lg italic text-snow leading-relaxed">
                  "The best way to predict the future is to build it. Every line of code is a step 
                  toward creating something meaningful, secure, and impactful."
                </blockquote>
              </div>
            </motion.div>

            {/* Download Resume Button */}
            <motion.div variants={itemVariants}>
              <motion.a
                href={PERSONAL_INFO.resumeLink}
                download
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-arch to-accent text-white font-semibold rounded-lg group overflow-hidden relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent to-arch"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                
                <span className="relative z-10 flex items-center gap-3">
                  <FiDownload size={20} />
                  Download Resume
                </span>
              </motion.a>
            </motion.div>

            {/* Additional Info */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              {['Problem Solver', 'Fast Learner', 'Team Player', 'Security Focused'].map((trait, idx) => (
                <motion.span
                  key={trait}
                  className="px-4 py-2 glass rounded-full text-sm font-medium text-accent"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 217, 255, 0.1)' }}
                >
                  {trait}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {STAT_ITEMS.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-arch to-transparent origin-left"
        />
      </motion.div>
    </section>
  );
};

export default About;
