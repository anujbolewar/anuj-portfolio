/**
 * Hero Section - Main Container
 * 
 * @component
 * @description Landing section with animated introduction and CTA
 * Composition: HeroContent + SocialLinks
 */

import React from 'react';
import { motion } from 'framer-motion';
import HeroContent from './HeroContent';
import SocialLinks from './SocialLinks';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-arch/20 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container-page">
        <div className="max-w-4xl mx-auto">
          <HeroContent />
          <SocialLinks />
        </div>
      </div>
    </section>
  );
};

export default Hero;
