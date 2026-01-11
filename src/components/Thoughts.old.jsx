import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiClock, FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { SiDevdotto } from 'react-icons/si';

/**
 * Thoughts Component - Blog articles and technical writings
 * @description Showcase blog posts with extensible structure for API integration
 */

const ARTICLES = [
  {
    id: 1,
    title: 'Building real projects teaches more than theory ever can',
    description: 'Why hands-on experience beats endless tutorial hell',
    readTime: '5 min read',
    link: 'https://dev.to/bolewara',
    gradient: 'from-purple-500/20 to-pink-500/20',
    icon: '🚀',
  },
  {
    id: 2,
    title: 'Security should be a default, not an afterthought',
    description: 'Integrating security practices from day one in development',
    readTime: '7 min read',
    link: 'https://dev.to/bolewara',
    gradient: 'from-arch/20 to-cyan-500/20',
    icon: '🔒',
  },
  {
    id: 3,
    title: 'Continuous learning is the real superpower in tech',
    description: 'How staying curious keeps you ahead in the ever-evolving tech landscape',
    readTime: '4 min read',
    link: 'https://dev.to/bolewara',
    gradient: 'from-green-500/20 to-accent/20',
    icon: '⚡',
  },
];

/**
 * Article Card Component
 */
const ArticleCard = ({ article, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card group relative overflow-hidden h-full flex flex-col"
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Animated Border */}
      <motion.div
        className="absolute inset-0 border-2 border-transparent group-hover:border-arch rounded-2xl pointer-events-none"
        animate={isHovered ? { scale: [1, 1.02, 1] } : { scale: 1 }}
        transition={{ duration: 0.5 }}
      />

      <div className="relative z-10 p-6 md:p-8 flex flex-col h-full">
        {/* Icon Badge */}
        <motion.div
          className="w-12 h-12 rounded-xl glass flex items-center justify-center text-2xl mb-4"
          whileHover={{ scale: 1.1, rotate: 10 }}
          transition={{ duration: 0.3 }}
        >
          {article.icon}
        </motion.div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-snow mb-3 leading-tight group-hover:text-accent transition-colors">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-muted leading-relaxed mb-4 flex-1">
          {article.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          {/* Read Time */}
          <div className="flex items-center gap-2 text-sm text-muted">
            <FiClock size={16} className="text-accent" />
            <span>{article.readTime}</span>
          </div>

          {/* Read More Link */}
          <motion.a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-accent hover:text-arch transition-colors"
            whileHover={{ x: 5 }}
          >
            Read More
            <FiArrowRight size={16} />
          </motion.a>
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-arch/5 transform rotate-45 translate-x-12 -translate-y-12 group-hover:bg-accent/10 transition-colors duration-500" />
    </motion.article>
  );
};

/**
 * Main Thoughts Component
 */
const Thoughts = () => {
  const [isLoading] = useState(false);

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
    <section id="thoughts" className="section-spacing relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-arch/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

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
            <span className="text-gradient-arch">Thoughts & Writings</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Sharing insights, lessons learned, and perspectives on software development and technology
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Loading State */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-8 animate-pulse">
                <div className="w-12 h-12 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl mb-4" />
                <div className="h-6 bg-[#0a0a0a] border border-[#1a1a1a] rounded mb-3" />
                <div className="h-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded mb-2" />
                <div className="h-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Articles Grid */}
            <motion.div
              variants={itemVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
            >
              {ARTICLES.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </motion.div>

            {/* View All Posts Button */}
            <motion.div variants={itemVariants} className="text-center">
              <motion.a
                href="https://dev.to/bolewara"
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
                  <SiDevdotto size={24} />
                  View All Posts on Dev.to
                  <FiExternalLink size={20} />
                </span>
              </motion.a>
            </motion.div>

            {/* Stats Summary */}
            <motion.div variants={itemVariants} className="mt-16 glass-card">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FiBook size={20} className="text-accent" />
                  </div>
                  <p className="text-3xl font-bold text-gradient-arch">{ARTICLES.length}+</p>
                  <p className="text-sm text-muted mt-1">Articles</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent">Tech</p>
                  <p className="text-sm text-muted mt-1">Topics</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-arch">Ideas</p>
                  <p className="text-sm text-muted mt-1">Shared</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-400">Active</p>
                  <p className="text-sm text-muted mt-1">Writing</p>
                </div>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div variants={itemVariants} className="mt-12 text-center">
              <p className="text-muted mb-4">
                Interested in specific topics? Let me know what you'd like to read about!
              </p>
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 glass border border-accent text-accent font-medium rounded-lg hover:bg-accent/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Suggest a Topic
              </motion.a>
            </motion.div>
          </>
        )}
      </motion.div>
    </section>
  );
};

export default Thoughts;
