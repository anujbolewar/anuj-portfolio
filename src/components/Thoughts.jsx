import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiArrowRight } from 'react-icons/fi';

/**
 * Thoughts Component - Compact bento-style blog cards
 * @description Clean card grid without spotlight emphasis
 */

const ARTICLES = [
  {
    id: 1,
    title: 'Building real projects teaches more than theory ever can',
    readTime: '5 min read',
    link: 'https://dev.to/bolewara',
    icon: '🚀',
  },
  {
    id: 2,
    title: 'Security should be a default, not an afterthought',
    readTime: '7 min read',
    link: 'https://dev.to/bolewara',
    icon: '🔒',
  },
  {
    id: 3,
    title: 'Continuous learning is the real superpower in tech',
    readTime: '4 min read',
    link: 'https://dev.to/bolewara',
    icon: '⚡',
  },
];

const Thoughts = () => {
  return (
    <section id="thoughts" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-[950px] mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Thoughts & Writings
          </h2>
          <p className="text-sm text-zinc-400">
            Sharing ideas on development, security, and tech
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ARTICLES.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-xl p-4 flex flex-col h-full group"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xl mb-3">
                {article.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold text-white mb-3 leading-snug line-clamp-2 group-hover:text-emerald-400 transition-colors">
                {article.title}
              </h3>

              {/* Footer */}
              <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <FiClock size={12} />
                  <span>{article.readTime}</span>
                </div>

                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Read
                  <FiArrowRight size={12} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Thoughts;
