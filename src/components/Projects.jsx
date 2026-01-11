import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheck, FiClock, FiStar, FiCode } from 'react-icons/fi';
import { projectsData, getCategories } from '../utils/projectsData';
import { SOCIAL_LINKS } from '../utils/constants';
import { getRandomRotation } from '../utils/helpers';

/**
 * Projects Component - Showcase portfolio projects
 * @description Filterable project gallery with detailed cards and mouse parallax
 */

/**
 * Project Card Component - Compact Design with Parallax
 */
const ProjectCard = ({ project, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const maxTechToShow = 4;
  const visibleTech = project.tech.slice(0, maxTechToShow);
  const remainingTech = project.tech.length - maxTechToShow;

  // Random rotation for organic feel
  const randomRotation = getRandomRotation(1.5);

  // Mouse move handler for parallax effect
  const handleMouseMove = (e) => {
    if (!isHovering) return;
    
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const tiltX = (y - centerY) / 20;
    const tiltY = (centerX - x) / 20;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseEnter = () => setIsHovering(true);
  
  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        rotateX: tilt.x,
        rotateY: tilt.y,
        rotate: isHovering ? 0 : randomRotation,
      }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.08,
        rotate: { type: "spring", stiffness: 300, damping: 20 }
      }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="glass-card group relative overflow-hidden flex flex-col rounded-2xl transition-bouncy"
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
    >
      {/* Hover Gradient Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(23, 147, 209, 0.15), rgba(0, 217, 255, 0.15))',
        }}
      />

      {/* Thumbnail - Responsive height */}
      <div className="relative h-36 sm:h-32 overflow-hidden rounded-t-2xl bg-gradient-to-br from-arch via-panel to-accent">
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)`,
            }}
          />
        </div>

        {/* Centered Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl glass flex items-center justify-center"
          >
            <FiCode size={24} className="sm:w-7 sm:h-7 text-accent" />
          </motion.div>
        </div>

        {/* Status Badge - Compact */}
        <div className="absolute top-2 right-2">
          <div
            className={`
              flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md
              ${
                project.status === 'Completed'
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              }
            `}
          >
            {project.status === 'Completed' ? <FiCheck size={10} /> : <FiClock size={10} />}
            <span className="hidden sm:inline">{project.status}</span>
          </div>
        </div>

        {/* Featured Star - Smaller */}
        {project.featured && (
          <div className="absolute top-2 left-2">
            <FiStar size={14} className="text-yellow-400" fill="currentColor" />
          </div>
        )}
      </div>

      {/* Content - Mobile-first padding */}
      <div className="relative flex-1 flex flex-col p-4 sm:p-5 space-y-3">
        {/* Title & Meta */}
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="text-base sm:text-lg font-bold text-snow leading-tight group-hover:text-accent transition-colors line-clamp-1">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-[10px] sm:text-xs">
            <span className="px-2 py-0.5 rounded bg-arch/20 text-arch font-medium">
              {project.category}
            </span>
            <span className="text-muted">{project.year}</span>
          </div>
        </div>

        {/* Description - Better line height for mobile */}
        <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Compact Highlights - max 2 */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-wide text-muted font-semibold">Highlights</p>
            <ul className="space-y-0.5">
              {project.highlights.slice(0, 2).map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-xs text-muted">
                  <span className="text-accent mt-0.5 text-[10px]">▸</span>
                  <span className="line-clamp-1">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Compact Tech Stack - max 4 tags */}
        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted font-semibold">Tech Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10px] font-medium rounded-full glass border border-slate-700 text-accent"
              >
                {tech}
              </span>
            ))}
            {remainingTech > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-medium text-muted">
                +{remainingTech}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons - Touch-friendly */}
        <div className="flex gap-2 pt-3 border-t border-slate-800/50 mt-auto">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] bg-arch hover:bg-arch/80 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiGithub size={16} />
            <span>Code</span>
          </motion.a>

          {project.demo && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] glass border border-accent text-accent hover:bg-accent/10 text-xs sm:text-sm font-medium rounded-lg transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiExternalLink size={16} />
              <span>Demo</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Main Projects Component
 */
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', ...getCategories()];

  // Filter projects based on active filter
  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="projects" className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background Decoration - hidden on mobile */}
      <div className="hidden lg:block absolute top-1/4 left-0 w-64 h-64 lg:w-96 lg:h-96 bg-arch/5 rounded-full blur-3xl" />
      <div className="hidden lg:block absolute bottom-1/4 right-0 w-64 h-64 lg:w-96 lg:h-96 bg-accent/5 rounded-full blur-3xl" />

      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header - Casual & Personalized */}
        <motion.div variants={itemVariants} className="mb-8 sm:mb-12 ml-2">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
              <span className="text-gradient-arch hover-bounce">Stuff I've Built</span>
            </h2>
            {/* Squiggly underline */}
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 0 5 Q 10 2, 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-accent opacity-60"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
              />
            </svg>
          </div>
          <p className="text-base sm:text-lg text-muted max-w-2xl mt-4 sm:mt-6">
            Projects that actually work (most of the time). From ML models to full-stack apps.
          </p>
        </motion.div>

        {/* Filter Buttons - Horizontal scroll on mobile */}
        <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
          <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-2 sm:pb-0 sm:flex-wrap sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => {
              const isActive = category === activeFilter;
              return (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`
                    flex-shrink-0 px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg font-medium text-sm transition-all min-h-[44px] whitespace-nowrap
                    ${
                      isActive
                        ? 'bg-arch text-white shadow-lg glow-arch'
                        : 'glass text-muted hover:text-accent hover:border-accent/50'
                    }
                  `}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                  {isActive && category !== 'All' && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-accent/20 rounded-full">
                      {projectsData.filter((p) => p.category === category).length}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid - Mobile-first single column */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-20"
              >
                <FiCode size={64} className="mx-auto text-muted mb-4" />
                <p className="text-xl text-muted">No projects found in this category</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All on GitHub */}
        <motion.div
          variants={itemVariants}
          className="mt-12 sm:mt-16 text-center"
        >
          <motion.a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto px-5 py-3 sm:px-8 sm:py-4 min-h-[48px] bg-gradient-to-r from-arch to-accent text-white font-semibold text-sm sm:text-base rounded-xl group relative overflow-hidden"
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

            <span className="relative z-10 flex items-center gap-2 sm:gap-3">
              <FiGithub size={20} className="sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">View All Projects on GitHub</span>
              <span className="sm:hidden">All Projects on GitHub</span>
              <FiExternalLink size={18} className="sm:w-5 sm:h-5" />
            </span>
          </motion.a>
        </motion.div>

        {/* Project Stats */}
        <motion.div
          variants={itemVariants}
          className="mt-12 sm:mt-16 glass-card"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-gradient-arch">{projectsData.length}</p>
              <p className="text-xs sm:text-sm text-muted mt-1">Total Projects</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-green-400">
                {projectsData.filter((p) => p.status === 'Completed').length}
              </p>
              <p className="text-xs sm:text-sm text-muted mt-1">Completed</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-accent">
                {projectsData.filter((p) => p.featured).length}
              </p>
              <p className="text-xs sm:text-sm text-muted mt-1">Featured</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-arch">{getCategories().length}</p>
              <p className="text-xs sm:text-sm text-muted mt-1">Categories</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
