import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowDown, FiMail } from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS as SOCIAL_URLS } from '../utils/constants';

/**
 * Hero Component - Landing section with animated introduction
 * @description Showcases profile, rotating job titles, and call-to-action buttons
 */

const TITLES = [
  'Software Engineer',
  'Cybersecurity Enthusiast',
  'Full-Stack Developer',
  'AI/ML Student',
];

const SOCIAL_LINK_ITEMS = [
  { icon: FiGithub, href: SOCIAL_URLS.github, label: 'GitHub', color: 'hover:text-purple-400' },
  { icon: FiLinkedin, href: SOCIAL_URLS.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: FiTwitter, href: SOCIAL_URLS.twitter, label: 'Twitter', color: 'hover:text-cyan-400' },
  { icon: FiMail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email', color: 'hover:text-accent' },
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Typing animation effect for rotating titles
   */
  useEffect(() => {
    const currentTitle = TITLES[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        if (displayedText.length < currentTitle.length) {
          setDisplayedText(currentTitle.substring(0, displayedText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting backward
        if (displayedText.length > 0) {
          setDisplayedText(currentTitle.substring(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % TITLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex]);

  /**
   * Scroll to section handler
   */
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  };

  /**
   * Animation variants
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6 md:px-8 lg:px-12 scroll-mt-16 sm:scroll-mt-20">
      {/* Animated Background Elements - Hidden on mobile for performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-arch/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Floating Particles (CSS Grid Pattern) */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-12 h-full w-full gap-8 p-8">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 bg-accent rounded-full"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        className="max-w-7xl mx-auto relative z-10 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 items-center lg:items-start text-center lg:text-left">
          {/* Left Column - Text Content */}
          <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6 flex-1 lg:ml-8">
            {/* Status Badge with intentional rotation - centered on mobile */}
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 rounded-full glass border border-green-500/30 text-xs sm:text-sm lg:rotate-[-2deg]"
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <motion.span
                className="w-2 h-2 bg-green-500 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              <span className="text-green-400 font-medium">Open to Opportunities</span>
            </motion.div>

            {/* Terminal Prompt + Name */}
            <div className="space-y-2">
              <p className="font-mono text-xs sm:text-sm text-muted">visitor@anuj:~$</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="text-gradient-arch">{PERSONAL_INFO.name}</span>
              </h1>
            </div>

            {/* Animated Title */}
            <div className="min-h-[3rem] sm:min-h-[4rem] flex items-center justify-center lg:justify-start">
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-accent">
                {displayedText}
                <motion.span
                  className="inline-block w-0.5 h-8 bg-accent ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              </h2>
            </div>

            {/* Tagline with varied font weight for personality */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed sm:leading-loose">
              Building <span className="font-semibold text-zinc-300">secure, intelligent solutions</span> through code. 
              Passionate about <span className="font-medium text-arch">cybersecurity</span>, 
              <span className="font-medium text-cyan-400 hidden sm:inline"> full-stack development</span><span className="sm:hidden">, full-stack dev</span>, and 
              <span className="font-medium text-accent"> AI/ML innovation</span>.
            </p>

            {/* CTA Buttons with bouncy animations */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 w-full sm:w-auto"
              variants={itemVariants}
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto px-6 py-3 sm:px-8 min-h-[44px] bg-arch text-white font-medium text-sm sm:text-base rounded-lg glow-hover flex items-center justify-center gap-2 transition-bouncy"
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(23, 147, 209, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-6 py-3 sm:px-8 min-h-[44px] glass border border-accent text-accent font-medium text-sm sm:text-base rounded-lg flex items-center justify-center gap-2 transition-bouncy"
                whileHover={{ scale: 1.05, borderColor: 'rgba(0, 217, 255, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Social Links - hidden on mobile (moved to nav) */}
            <motion.div
              className="hidden sm:flex gap-3 md:gap-4 pt-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              {SOCIAL_LINK_ITEMS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`p-3 min-h-[44px] min-w-[44px] flex items-center justify-center glass rounded-lg text-muted transition-colors ${social.color}`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={20} className="sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            variants={imageVariants}
            className="flex justify-center lg:justify-end order-first lg:order-last mt-8 lg:mt-0"
          >
            <motion.div
              className="relative group lg:rotate-2"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glow Effect Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-arch via-accent to-arch rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Profile Image Container with Blob Animation */}
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64">
                <div className="absolute inset-0 glass blob-shape border-2 border-arch/30 group-hover:border-accent/50 transition-colors duration-500 overflow-hidden">
                  {/* Placeholder for profile image */}
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-panel to-surface">
                    <motion.div 
                      className="text-center space-y-4"
                      animate={{ 
                        rotate: [0, 1, -1, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <div className="w-24 h-24 mx-auto bg-arch/20 rounded-full flex items-center justify-center blob-shape">
                        <span className="text-5xl">👨‍💻</span>
                      </div>
                      <p className="text-muted text-sm font-mono">
                        Replace with<br />profile.jpg
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Uncomment when profile.jpg is added */}
                  {/* <img
                    src="/profile.jpg"
                    alt="Anuj Bolewar"
                    className="w-full h-full object-cover blob-shape"
                  /> */}
                </div>

                {/* Decorative Corner Elements - hidden on mobile */}
                <div className="hidden lg:block absolute -top-4 -right-4 w-12 h-12 lg:w-16 lg:h-16 border-t-2 border-r-2 border-accent rounded-tr-3xl opacity-50 rotate-[-2deg]" />
                <div className="hidden lg:block absolute -bottom-4 -left-4 w-12 h-12 lg:w-16 lg:h-16 border-b-2 border-l-2 border-arch rounded-bl-3xl opacity-50 rotate-[2deg]" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-2 text-muted hover:text-accent transition-colors group"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            aria-label="Scroll down"
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <FiArrowDown size={24} className="group-hover:text-accent" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
