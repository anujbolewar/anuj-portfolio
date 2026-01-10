import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheck, FiShield } from 'react-icons/fi';
import { HiOutlineLightBulb } from 'react-icons/hi';

/**
 * Experience Component - Work experience and responsibilities
 * @description Timeline-based display of professional experience
 */

const EXPERIENCES = [
  {
    id: 'exp-1',
    role: 'Full-Stack Developer',
    organization: 'Launchpad Startup Program',
    location: 'YCCE Nagpur',
    duration: 'June 2024 – Present',
    type: 'Program',
    icon: FiBriefcase,
    color: 'text-arch',
    responsibilities: [
      'Built scalable MERN stack applications with optimized performance',
      'Implemented responsive UI/UX with fast load times and smooth animations',
      'Collaborated on complex prototypes for startup solutions',
      'Presented technical solutions to investor panels',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
  },
  {
    id: 'exp-2',
    role: 'Cybersecurity Research & Development',
    organization: 'Self-Directed Learning',
    location: 'Independent',
    duration: 'Feb 2024 – Present',
    type: 'Research',
    icon: FiShield,
    color: 'text-red-400',
    responsibilities: [
      'Developed security assessment scripts and automation tools',
      'Gained hands-on experience with penetration testing frameworks',
      'Created comprehensive technical documentation for security tools',
      'Explored ethical hacking methodologies and vulnerability research',
    ],
    tags: ['Python', 'Penetration Testing', 'Nmap', 'Security'],
  },
];

/**
 * Experience Card Component
 */
const ExperienceCard = ({ experience, index, isLast }) => {
  const Icon = experience.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-8 md:pl-12 pb-12"
    >
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-4 md:left-6 top-12 bottom-0 w-0.5 bg-gradient-to-b from-arch to-accent" />
      )}

      {/* Timeline Dot */}
      <motion.div
        className="absolute left-0 md:left-2 top-0 z-10"
        whileHover={{ scale: 1.2 }}
      >
        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full glass border-2 border-arch flex items-center justify-center ${experience.color}`}>
          <Icon size={20} />
        </div>
      </motion.div>

      {/* Content Card */}
      <motion.div
        className="glass-card group"
        whileHover={{ y: -5, boxShadow: '0 20px 60px rgba(23, 147, 209, 0.3)' }}
      >
        {/* Gradient Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-arch/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-snow mb-2 group-hover:text-accent transition-colors">
                {experience.role}
              </h3>
              <div className="space-y-1">
                <p className="text-lg font-medium text-arch">{experience.organization}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                  <span className="flex items-center gap-1">
                    <FiMapPin size={14} />
                    {experience.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiCalendar size={14} />
                    {experience.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Type Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-lg glass border border-arch/30"
            >
              <span className="text-sm font-medium text-accent">{experience.type}</span>
            </motion.div>
          </div>

          {/* Responsibilities */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wide text-muted font-semibold mb-3 flex items-center gap-2">
              <HiOutlineLightBulb size={16} className="text-accent" />
              Key Responsibilities
            </p>
            <ul className="space-y-2">
              {experience.responsibilities.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3 text-muted"
                >
                  <FiCheck size={18} className="text-accent flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {experience.tags.map((tag, idx) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1 text-xs font-medium rounded-full glass border border-slate-700 text-accent"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Main Experience Component
 */
const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-18 sm:py-20 md:py-22 lg:py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header - Casual */}
        <motion.div variants={itemVariants} className="mb-12 ml-2 sm:ml-4">
          <div className="relative inline-block">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-gradient-arch hover-bounce">Where I've Worked</span>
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
          <p className="text-lg text-muted max-w-2xl mt-6">
            Real-world experience building stuff and breaking things
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {EXPERIENCES.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
              isLast={index === EXPERIENCES.length - 1}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          variants={itemVariants}
          className="mt-12 glass-card max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-gradient-arch">{EXPERIENCES.length}+</p>
              <p className="text-sm text-muted mt-1">Roles</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">10+</p>
              <p className="text-sm text-muted mt-1">Projects Delivered</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-3xl font-bold text-arch">Active</p>
              <p className="text-sm text-muted mt-1">Currently Learning</p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="mt-12 text-center"
        >
          <p className="text-muted mb-4">
            Looking for opportunities to contribute and grow in full-stack development and cybersecurity
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-arch text-white font-medium rounded-lg hover:bg-arch/80 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Connect
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
