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
    <section id="about" className="pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-14 md:pb-16 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Who Am I?"
          description="A developer who breaks things and (usually) fixes them"
        />

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 px-4"
        >
          <p className="text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed sm:leading-loose mb-4 sm:mb-6">
            I'm a passionate <span className="text-arch font-semibold">Software Engineer</span> and{' '}
            <span className="text-arch font-semibold">Cybersecurity Enthusiast</span> pursuing B.Tech in Computer Science 
            with specialization in AI/ML at YCCE Nagpur.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-6">
            I love building scalable web applications and exploring cybersecurity challenges. 
            My expertise spans full-stack development, machine learning, and creating secure, 
            user-centric solutions that make a real impact.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            When I'm not coding, you'll find me solving algorithmic problems, contributing to open source, 
            or exploring the latest in tech and security.
          </p>

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Who Am I?"
          description="A developer who breaks things and (usually) fixes them"
        />

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto lg:mr-auto lg:ml-0 text-center lg:text-left mb-12 sm:mb-16"
        >
          <p className="text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
            I'm a passionate <span className="text-arch font-semibold">Software Engineer</span> and{' '}
            <span className="text-arch font-semibold">Cybersecurity Enthusiast</span> pursuing B.Tech in Computer Science 
            with specialization in AI/ML at YCCE Nagpur.
          </p>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
            I love building scalable web applications and exploring cybersecurity challenges. 
            My expertise spans full-stack development, machine learning, and creating secure, 
            user-centric solutions that make a real impact.
          </p>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            When I'm not coding, you'll find me solving algorithmic problems, contributing to open source, 
            or exploring the latest in tech and security.
          </p>

          {/* Resume Button with bouncy effect */}
          <motion.a
            href={PERSONAL_INFO.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 min-h-[44px] mt-8 bg-arch/10 border border-arch text-arch rounded-lg font-medium text-sm sm:text-base hover:bg-arch/20 transition-bouncy hover-bounce w-full sm:w-auto"
          >
            <FiDownload />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Stats Grid - responsive columns with irregular gap */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {STAT_ITEMS.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
