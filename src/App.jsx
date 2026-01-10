import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp, FiGithub, FiLinkedin, FiTwitter, FiHeart, FiCoffee } from 'react-icons/fi';
import { NAVIGATION_ITEMS, SOCIAL_LINKS, PERSONAL_INFO } from './utils/constants';
import { useLenis } from './hooks/useLenis';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';

// Lazy load below-fold components for better performance
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Experience = lazy(() => import('./components/Experience'));
const ContributionGraph = lazy(() => import('./components/ContributionGraph'));
const Thoughts = lazy(() => import('./components/Thoughts'));
const Terminal = lazy(() => import('./components/Terminal'));
const Contact = lazy(() => import('./components/Contact'));

/**
 * Loading fallback component
 */
const SectionLoader = () => (
  <div className="flex items-center justify-center py-20">
    <motion.div
      className="w-16 h-16 border-4 border-arch border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

/**
 * Initial loading screen component
 */
const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black cyber-grid-animated"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div
          className="w-20 h-20 border-4 border-arch border-t-transparent rounded-full mx-auto mb-6"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.h2
          className="text-2xl font-bold text-arch font-mono"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Loading Portfolio...
        </motion.h2>
        <motion.p
          className="text-muted mt-2 font-mono text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Initializing awesome experience
        </motion.p>
      </div>
    </motion.div>
  );
};

/**
 * Scroll to top button component
 */
const ScrollToTop = ({ show, scrollToTop }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-gradient-to-r from-arch to-accent rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-glow transition-shadow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll to top"
        >
          <FiArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/**
 * Footer component
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const quickLinks = NAVIGATION_ITEMS.filter((item) =>
    ['about', 'projects', 'skills', 'experience', 'contact'].includes(item.id)
  );

  const socialLinks = [
    { icon: FiGithub, url: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: FiLinkedin, url: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: FiTwitter, url: SOCIAL_LINKS.twitter, label: 'Twitter' },
  ];

  return (
    <footer className="relative border-t border-slate-800 bg-panel/50 backdrop-blur-sm">
      <div className="container-page py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Branding */}
          <div>
            <h3 className="text-xl font-bold text-gradient-arch mb-3">{PERSONAL_INFO.name}</h3>
            <p className="text-muted text-sm leading-relaxed">
              Building secure, scalable, and impactful solutions with code and creativity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-snow font-semibold mb-3">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.path}
                  className="text-muted hover:text-accent transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-snow font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-accent transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm text-center md:text-left">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-muted">
            <span className="flex items-center gap-2">
              Built with <FiHeart className="text-red-500" size={14} /> using React + Vite + Tailwind
            </span>
          </div>
        </div>

        {/* Fun Message */}
        <div className="mt-6 text-center">
          <p className="text-muted text-sm flex items-center justify-center gap-2">
            <FiCoffee className="text-accent" />
            Powered by caffeine and curiosity ☕
          </p>
        </div>
      </div>
    </footer>
  );
};

/**
 * Background effects component
 */
const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Scan-line overlay for cyberpunk effect */}
      <div className="scan-line-overlay" />
      
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(23, 147, 209, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0, 217, 255, 0.1) 0%, transparent 50%)',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Premium grid pattern - removed inline, using CSS class instead */}
      <div className="absolute inset-0 cyber-grid opacity-30" />

      {/* Floating orbs with enhanced glow */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(23, 147, 209, 0.1) 0%, transparent 70%)' }}
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, transparent 70%)' }}
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

/**
 * Main App Component
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  // Initialize Lenis smooth scroll
  const { scrollToSection, scrollToTop, lenisInstance } = useLenis();

  // Konami code sequence: ↑ ↑ ↓ ↓ ← → ← → B A
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ];

  // Console easter eggs for developers with personality
  useEffect(() => {
    const styles = [
      'color: #1793D1',
      'font-size: 18px',
      'font-weight: bold',
      'text-shadow: 2px 2px 0 rgba(0, 217, 255, 0.3)',
      'padding: 8px',
    ].join(';');

    // Fun console messages
    console.log('%c👋 Hey there, curious developer!', styles);
    console.log('%c🔍 Inspecting the code, are we? I like your style!', 'color: #00D9FF; font-size: 14px; font-weight: bold;');
    console.log('%c📚 Built with React, Vite, Tailwind, and a lot of coffee ☕', 'color: #71717a; font-size: 13px;');
    console.log(' ');
    console.log('%c💡 Pro Tips:', 'color: #FFD700; font-size: 15px; font-weight: bold;');
    console.log('%c  • Try the terminal section - type "neofetch" for something cool!', 'color: #1793D1; font-size: 12px;');
    console.log('%c  • Use the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) for a surprise 🎮', 'color: #1793D1; font-size: 12px;');
    console.log('%c  • Press Ctrl/Cmd + K for quick navigation', 'color: #1793D1; font-size: 12px;');
    console.log(' ');
    console.log('%c🚀 Want to build something together?', 'color: #00FF88; font-size: 14px; font-weight: bold;');
    console.log(`%c🔗 GitHub: ${SOCIAL_LINKS.github}`, 'color: #e4e4e7; font-size: 12px;');
    console.log(`%c💼 LinkedIn: ${SOCIAL_LINKS.linkedin}`, 'color: #e4e4e7; font-size: 12px;');
    console.log(`%c📧 Email: ${PERSONAL_INFO.email}`, 'color: #e4e4e7; font-size: 12px;');
    console.log(' ');
    console.log('%c❤️ Thanks for checking out my portfolio! Have an awesome day!', 'color: #FF6B9D; font-size: 13px; font-style: italic;');
  }, []);

  // Initial loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Konami code detector
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === konamiCode[konamiProgress]) {
        const newProgress = konamiProgress + 1;
        setKonamiProgress(newProgress);

        if (newProgress === konamiCode.length) {
          // Easter egg triggered!
          console.log('%c🎉 KONAMI CODE ACTIVATED! 🎉', 'color: #00D9FF; font-size: 24px; font-weight: bold;');
          console.log('%cYou found the secret! Here\'s a cookie: 🍪', 'color: #1793D1; font-size: 16px;');
          
          // Create confetti effect
          const confettiCount = 50;
          for (let i = 0; i < confettiCount; i++) {
            createConfetti();
          }
          
          setKonamiProgress(0);
        }
      } else {
        setKonamiProgress(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  // Confetti effect for easter egg
  const createConfetti = () => {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background-color: ${['#1793D1', '#00D9FF', '#FF6B6B', '#4ECDC4', '#FFE66D'][Math.floor(Math.random() * 5)]};
      left: ${Math.random() * 100}%;
      top: -10px;
      z-index: 9999;
      border-radius: 50%;
      pointer-events: none;
      animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      confetti.remove();
    }, 4000);
  };

  // Add confetti animation styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes confettiFall {
        to {
          transform: translateY(100vh) rotate(${Math.random() * 360}deg);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  // Lenis is handling smooth scroll - no need for CSS scroll-behavior

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className="min-h-screen bg-background text-snow relative">
        {/* Background Effects */}
        <BackgroundEffects />

        {/* Main Content */}
        <div className="relative z-10">
          {/* Navigation - Pass Lenis scroll function */}
          <Navigation scrollToSection={scrollToSection} />

          {/* Hero Section - Full viewport height */}
          <Hero />

          {/* Terminal Section - Interactive Command Line */}
          <Suspense fallback={<SectionLoader />}>
            <Terminal />
          </Suspense>

          {/* Subtle Divider */}
          <div className="container-page">
            <div className="h-px bg-gradient-to-r from-transparent via-arch/30 to-transparent" />
          </div>

          {/* Main Sections */}
          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Skills />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Education />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Experience />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <ContributionGraph />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Thoughts />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>

          {/* Footer */}
          <Footer />
        </div>

        {/* Scroll to Top Button - Pass Lenis scroll function */}
        <ScrollToTop show={showScrollTop} scrollToTop={scrollToTop} />
      </div>
    </>
  );
}

export default App;
