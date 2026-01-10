import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheck, FiClock, FiStar, FiCode } from 'react-icons/fi';
import { projectsData, getCategories } from '../utils/projectsData';

/**
 * Projects Component - Showcase portfolio projects
 * @description Filterable project gallery with detailed cards
 */

/**
 * Project Card Component
 */
const ProjectCard = ({ project, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxDescriptionLength = 120;
  const shouldTruncate = project.description.length > maxDescriptionLength;
  const displayDescription = isExpanded
    ? project.description
    : shouldTruncate
    ? `${project.description.substring(0, maxDescriptionLength)}...`
    : project.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="glass-card group relative overflow-hidden h-full flex flex-col"
    >
      {/* Hover Gradient Border Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(23, 147, 209, 0.2), rgba(0, 217, 255, 0.2))',
        }}
      />

      {/* Thumbnail / Gradient Placeholder */}
      <div className="relative h-48 overflow-hidden rounded-t-xl bg-gradient-to-br from-arch via-panel to-accent">
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)`,
            }}
          />
        </div>

        {/* Project Icon/Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-20 h-20 rounded-2xl glass flex items-center justify-center"
          >
            <FiCode size={40} className="text-accent" />
          </motion.div>
        </div>

        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md
              ${
                project.status === 'Completed'
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              }
            `}
          >
            {project.status === 'Completed' ? <FiCheck size={14} /> : <FiClock size={14} />}
            {project.status}
          </motion.div>
        </div>

        {/* Featured Star */}
        {project.featured && (
          <div className="absolute top-4 left-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-yellow-400"
            >
              <FiStar size={20} fill="currentColor" />
            </motion.div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col p-6 space-y-4">
        {/* Title & Category */}
        <div>
          <h3 className="text-xl font-bold text-snow mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded-md bg-arch/20 text-arch font-medium">
              {project.category}
            </span>
            <span className="px-2 py-1 rounded-md bg-panel text-muted font-medium">
              {project.difficulty}
            </span>
            <span className="text-muted">{project.year}</span>
          </div>
        </div>

        {/* Description */}
        <div className="flex-1">
          <p className="text-muted leading-relaxed">
            {displayDescription}
            {shouldTruncate && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="ml-2 text-accent hover:text-arch font-medium transition-colors"
              >
                {isExpanded ? 'Read less' : 'Read more'}
              </button>
            )}
          </p>
        </div>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-muted font-semibold">Key Highlights</p>
            <ul className="space-y-1">
              {project.highlights.slice(0, 3).map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted">
                  <span className="text-accent mt-1">▸</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-muted font-semibold">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 5).map((tech, idx) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1 text-xs font-medium rounded-full glass border border-slate-700 text-accent"
              >
                {tech}
              </motion.span>
            ))}
            {project.tech.length > 5 && (
              <span className="px-3 py-1 text-xs font-medium text-muted">
                +{project.tech.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-slate-800">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-arch hover:bg-arch/80 text-white font-medium rounded-lg transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiGithub size={18} />
            <span>View Code</span>
          </motion.a>

          {project.demo && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 glass border border-accent text-accent hover:bg-accent/10 font-medium rounded-lg transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiExternalLink size={18} />
              <span>Live Demo</span>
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
    <section id="projects" className="section-spacing relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-arch/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <motion.div
        className="container-page relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-arch">Featured Projects</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A collection of production-ready applications showcasing full-stack development, 
            machine learning, and cybersecurity expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Filter Buttons */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const isActive = category === activeFilter;
              return (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`
                    px-6 py-3 rounded-lg font-medium transition-all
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
                    <span className="ml-2 px-2 py-0.5 text-xs bg-accent/20 rounded-full">
                      {projectsData.filter((p) => p.category === category).length}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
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
          className="mt-16 text-center"
        >
          <motion.a
            href="https://github.com/anujbolewar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-arch to-accent text-white font-semibold rounded-lg group relative overflow-hidden"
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
              <FiGithub size={24} />
              View All Projects on GitHub
              <FiExternalLink size={20} />
            </span>
          </motion.a>
        </motion.div>

        {/* Project Stats */}
        <motion.div
          variants={itemVariants}
          className="mt-16 glass-card"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-gradient-arch">{projectsData.length}</p>
              <p className="text-sm text-muted mt-1">Total Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-400">
                {projectsData.filter((p) => p.status === 'Completed').length}
              </p>
              <p className="text-sm text-muted mt-1">Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">
                {projectsData.filter((p) => p.featured).length}
              </p>
              <p className="text-sm text-muted mt-1">Featured</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-arch">{getCategories().length}</p>
              <p className="text-sm text-muted mt-1">Categories</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
