/**
 * About Section - Main Container
 * 
 * @component
 * @description Personal introduction with animated statistics
 * Composition: Bio content + StatCard grid
 */

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../common/SectionHeader';
import StatCard from './StatCard';
import { FiCode, FiGithub, FiLayers, FiAward, FiDownload } from 'react-icons/fi';
import { PERSONAL_INFO, STATS } from '../../../utils/constants';

const STAT_ITEMS = [
  {
    icon: FiCode,
    value: STATS.problemsSolved,
    suffix: '+',
    label: 'Problems Solved',
    description: 'LeetCode/Codeforces',
    color: 'text-purple-400',
  },
  {
    icon: FiGithub,
    value: STATS.githubContributions,
    suffix: '+',
    label: 'GitHub Contributions',
    description: 'Open Source',
    color: 'text-green-400',
  },
  {
    icon: FiLayers,
    value: STATS.projectsBuilt,
    suffix: '+',
    label: 'Projects Built',
    description: 'Production Ready',
    color: 'text-arch',
  },
  {
    icon: FiAward,
    value: STATS.technologiesMastered,
    suffix: '+',
    label: 'Technologies Mastered',
    description: 'Full Stack',
    color: 'text-accent',
  },
];

const About = () => {
  return (
    <section id="about" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Who Am I?"
          description="A developer who breaks things and (usually) fixes them"
        />

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto mb-10"
        >
          <p className="text-white text-base leading-normal mb-4">
            I'm a <span className="text-emerald-400 font-medium">Software Engineer</span> and{' '}
            <span className="text-emerald-400 font-medium">Cybersecurity Enthusiast</span> pursuing B.Tech in Computer Science 
            with AI/ML specialization at YCCE Nagpur.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Building scalable applications and secure solutions. Passionate about full-stack development, 
            machine learning, and contributing to open source.
          </p>

          {/* Resume Button */}
          <motion.a
            href={PERSONAL_INFO.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 mt-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg font-medium text-sm hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all"
          >
            <FiDownload size={16} />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {STAT_ITEMS.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
