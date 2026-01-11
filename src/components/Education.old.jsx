import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiCalendar, FiMapPin } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi';

/**
 * Education Component - Academic background and achievements
 * @description Showcases educational qualifications with timeline layout
 */

const COURSES = [
  'Data Structures & Algorithms',
  'Machine Learning',
  'Cybersecurity',
  'System Design',
  'Database Management',
  'Artificial Intelligence',
];

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-14 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-arch/5 rounded-full blur-3xl" />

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
              <span className="text-gradient-arch hover-bounce">Where I Learned Things</span>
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
            Academic adventures in Computer Science and AI/ML
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            className="glass-card relative overflow-hidden"
            whileHover={{ y: -5, boxShadow: '0 20px 60px rgba(23, 147, 209, 0.3)' }}
          >
            {/* Gradient Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-arch/10 to-transparent rounded-full blur-2xl" />

            <div className="relative z-10 p-8 md:p-10">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Logo Section */}
                <motion.div
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl glass flex items-center justify-center border-2 border-arch/30">
                    <HiAcademicCap size={64} className="text-accent" />
                    {/* Replace with actual logo */}
                    {/* <img src="/ycce-logo.png" alt="YCCE Logo" className="w-full h-full object-contain p-2" /> */}
                  </div>
                </motion.div>

                {/* Content Section */}
                <div className="flex-1 space-y-4">
                  {/* Institution Name */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-snow mb-2">
                      Yeshwantrao Chavan College of Engineering
                    </h3>
                    <div className="flex items-center gap-2 text-muted">
                      <FiMapPin size={16} />
                      <span>Nagpur, Maharashtra, India</span>
                    </div>
                  </div>

                  {/* Degree Information */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <HiAcademicCap size={24} className="text-accent flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-lg font-semibold text-snow">
                          Bachelor of Technology in Computer Science & Engineering
                        </p>
                        <p className="text-accent">Specialization: Artificial Intelligence & Machine Learning</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <FiBook size={20} className="text-arch flex-shrink-0" />
                      <p className="text-muted">
                        Minor: <span className="text-snow font-medium">Internet of Things (IoT)</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <FiCalendar size={20} className="text-arch flex-shrink-0" />
                      <p className="text-muted">
                        <span className="text-snow font-medium">August 2023 – May 2027</span>
                        <span className="ml-2 text-sm">(Expected Graduation)</span>
                      </p>
                    </div>
                  </div>

                  {/* Relevant Courses */}
                  <div className="pt-4">
                    <p className="text-sm uppercase tracking-wide text-muted font-semibold mb-3 flex items-center gap-2">
                      <FiAward size={16} className="text-accent" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {COURSES.map((course, idx) => (
                        <motion.span
                          key={course}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="px-4 py-2 text-sm font-medium rounded-lg glass border border-arch/30 text-snow hover:border-accent/50 transition-colors"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="pt-4 border-t border-[#1a1a1a]">
                    <div className="grid sm:grid-cols-3 gap-4">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-center p-4 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                      >
                        <p className="text-2xl font-bold text-accent">4</p>
                        <p className="text-xs text-muted mt-1">Years Program</p>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-center p-4 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                      >
                        <p className="text-2xl font-bold text-arch">AI/ML</p>
                        <p className="text-xs text-muted mt-1">Specialization</p>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-center p-4 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a] hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                      >
                        <p className="text-2xl font-bold text-green-400">Active</p>
                        <p className="text-xs text-muted mt-1">Currently Pursuing</p>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={itemVariants}
          className="mt-12 text-center"
        >
          <p className="text-muted">
            Building a strong foundation in computer science while actively working on real-world projects
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education;
