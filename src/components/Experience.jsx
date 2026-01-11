import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiShield, FiCalendar, FiMapPin } from 'react-icons/fi';

/**
 * Experience Component - Compact stacked cards
 * @description Same width as Home cards, reduced density, 3-4 bullets max
 */

const EXPERIENCES = [
  {
    id: 'exp-1',
    role: 'Full-Stack Developer',
    organization: 'Launchpad Startup Program',
    location: 'YCCE Nagpur',
    duration: 'June 2024 – Present',
    icon: FiBriefcase,
    responsibilities: [
      'Built scalable MERN stack applications',
      'Implemented responsive UI/UX with animations',
      'Collaborated on startup prototypes',
      'Presented solutions to investor panels',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
  },
  {
    id: 'exp-2',
    role: 'Cybersecurity Research & Development',
    organization: 'Self-Directed Learning',
    location: 'Independent',
    duration: 'Feb 2024 – Present',
    icon: FiShield,
    responsibilities: [
      'Developed security assessment tools',
      'Hands-on penetration testing experience',
      'Created technical security documentation',
      'Explored ethical hacking methodologies',
    ],
    tags: ['Python', 'Penetration Testing', 'Nmap'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-[950px] mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Experience
          </h2>
          <p className="text-sm text-zinc-400">
            Building and learning through hands-on projects
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-3">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-xl p-4 relative"
            >
              {/* Timeline Indicator */}
              {index < EXPERIENCES.length - 1 && (
                <div className="absolute left-[22px] top-[52px] bottom-[-12px] w-px bg-white/5" />
              )}

              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0 relative z-10">
                  <exp.icon size={18} className="text-emerald-400" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="mb-3">
                    <h3 className="text-base font-semibold text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-emerald-400 mb-1">
                      {exp.organization}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <FiMapPin size={11} />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiCalendar size={11} />
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-1.5 mb-3">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-zinc-400">
                        <span className="text-emerald-400 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-medium rounded bg-white/5 text-zinc-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
