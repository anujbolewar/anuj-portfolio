/**
 * Footer Component with Personality
 * 
 * @component
 * @description Portfolio footer with rotating messages and social links
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiHeart, FiCoffee, FiZap, FiCode } from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';

const SOCIAL_LINK_ITEMS = [
  { icon: FiGithub, label: 'GitHub', href: SOCIAL_LINKS.github },
  { icon: FiLinkedin, label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { icon: FiTwitter, label: 'Twitter', href: SOCIAL_LINKS.twitter },
];

// Rotating footer messages with personality
const FOOTER_MESSAGES = [
  { icon: FiCoffee, text: 'Built with ❤️, React, and way too much coffee', color: 'text-amber-400' },
  { icon: FiZap, text: 'Powered by curiosity and Stack Overflow', color: 'text-yellow-400' },
  { icon: FiCode, text: 'Crafted pixel by pixel (yes, I counted)', color: 'text-cyan-400' },
  { icon: FiHeart, text: 'Made with love, bugs, and late-night debugging', color: 'text-pink-400' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [messageIndex, setMessageIndex] = useState(0);

  // Rotate footer messages every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % FOOTER_MESSAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentMessage = FOOTER_MESSAGES[messageIndex];
  const MessageIcon = currentMessage.icon;

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8">
          {/* Copyright with rotating message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm text-zinc-400 text-center sm:text-left"
          >
            <p className="flex items-center gap-2 mb-2">
              © {currentYear} {PERSONAL_INFO.name}
            </p>
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={`flex items-center gap-2 text-xs ${currentMessage.color}`}
            >
              <MessageIcon size={14} className="animate-pulse" />
              {currentMessage.text}
            </motion.p>
          </motion.div>

          {/* Social Links - Asymmetric gaps for human touch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center"
          >
            {SOCIAL_LINK_ITEMS.map((social, index) => {
              const Icon = social.icon;
              const gaps = ['mr-1', 'mr-2', ''];
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`text-zinc-400 hover:text-accent transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${gaps[index % gaps.length]}`}
                  aria-label={social.label}
                >
                  <Icon size={18} className="sm:w-5 sm:h-5" />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Quick Info - hidden on small mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="hidden sm:block text-xs text-zinc-500 text-center"
          >
            <p>Built with React + Vite + Tailwind CSS</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
