import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { NAVIGATION_ITEMS, SOCIAL_LINKS, PERSONAL_INFO } from '../utils/constants';

const socialLinkItems = [
  { icon: FiGithub, href: SOCIAL_LINKS.github, label: 'GitHub' },
  { icon: FiLinkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: SOCIAL_LINKS.twitter, label: 'Twitter' },
];

const Navigation = ({ scrollToSection: lenisScrollToSection }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /**
   * Handle scroll events to update active section and navbar state
   */
  useEffect(() => {
    const handleScroll = () => {
      // Update scrolled state for background effect
      setIsScrolled(window.scrollY > 20);

      // Detect active section based on scroll position
      const sections = NAVIGATION_ITEMS.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /**
   * Smooth scroll to section using Lenis or fallback
   */
  const scrollToSection = (path) => {
    const sectionId = path.replace('#', '');
    
    // Use Lenis smooth scroll if available, otherwise fallback to native
    if (lenisScrollToSection) {
      lenisScrollToSection(sectionId);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth',
        });
      }
    }

    setIsMobileMenuOpen(false);
  };

  /**
   * Handle link click
   */
  const handleNavClick = (e, path) => {
    e.preventDefault();
    scrollToSection(path);
  };

  /**
   * Mobile menu animation variants
   */
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: '100%',
      transition: {
        duration: 0.3,
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.05,
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md border-b border-[#1a1a1a] shadow-lg shadow-cyan-500/10'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-page">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="font-mono text-lg font-semibold text-arch hover:text-accent transition-colors cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              anuj@arch:~$
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-6">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`relative text-sm font-medium transition-colors duration-200 hover:text-accent ${
                        activeSection === item.id ? 'text-accent' : 'text-muted'
                      }`}
                    >
                      {item.label}
                      {/* Active indicator */}
                      {activeSection === item.id && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-[#1a1a1a]">
                {socialLinkItems.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted hover:text-accent transition-colors"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>

              {/* Resume Button */}
              <motion.a
                href={PERSONAL_INFO.resumeLink}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-cyan-500 rounded-lg hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiDownload size={16} />
                Resume
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-accent p-2"
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Mobile Menu */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#0a0a0a] border-l border-[#1a1a1a] shadow-2xl shadow-cyan-500/10 z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-lg font-semibold text-arch">anuj@arch:~$</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-accent p-2"
                    aria-label="Close menu"
                  >
                    <FiX size={24} />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <motion.ul className="space-y-4 mb-8">
                  {NAVIGATION_ITEMS.map((item) => (
                    <motion.li key={item.id} variants={menuItemVariants}>
                      <a
                        href={item.path}
                        onClick={(e) => handleNavClick(e, item.path)}
                        className={`block text-lg font-medium transition-colors ${
                          activeSection === item.id ? 'text-accent' : 'text-muted hover:text-accent'
                        }`}
                      >
                        {activeSection === item.id && (
                          <span className="inline-block w-2 h-2 bg-accent rounded-full mr-3" />
                        )}
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Mobile Social Links */}
                <motion.div variants={menuItemVariants} className="pt-6 border-t border-slate-700">
                  <p className="text-xs uppercase tracking-wide text-muted mb-4">Connect</p>
                  <div className="flex items-center gap-4 mb-6">
                    {socialLinkItems.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="text-muted hover:text-accent transition-colors"
                      >
                        <social.icon size={24} />
                      </a>
                    ))}
                  </div>

                  {/* Mobile Resume Button */}
                  <a
                    href={PERSONAL_INFO.resumeLink}
                    download
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-surface bg-accent rounded-lg hover:bg-arch transition-colors"
                  >
                    <FiDownload size={16} />
                    Download Resume
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
