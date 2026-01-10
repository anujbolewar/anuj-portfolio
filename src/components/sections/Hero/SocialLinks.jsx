/**
 * Social Links Component
 * 
 * @component
 * @description Animated social media links for hero section
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../../../utils/constants';

const SOCIAL_LINK_ITEMS = [
  { icon: FiGithub, label: 'GitHub', url: SOCIAL_LINKS.github },
  { icon: FiLinkedin, label: 'LinkedIn', url: SOCIAL_LINKS.linkedin },
  { icon: FiTwitter, label: 'Twitter', url: SOCIAL_LINKS.twitter },
];

const SocialLinks = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex items-center justify-center gap-6 mt-12"
    >
      {SOCIAL_LINK_ITEMS.map((social) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.2, 
              y: -5,
              color: '#00d9ff',
            }}
            whileTap={{ scale: 0.9 }}
            className="text-zinc-500 hover:text-accent transition-colors"
            aria-label={social.label}
          >
            <Icon size={24} />
          </motion.a>
        );
      })}

      {/* Vertical line decoration */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 60 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="w-px bg-zinc-800 ml-4"
      />
    </motion.div>
  );
};

export default SocialLinks;
