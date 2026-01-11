import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiCalendar, FiMapPin } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi';

/**
 * Education Component - Single bento card
 * @description Compact card with degree, specialization, duration, key subjects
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
  return (
    <section id="education" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-[950px] mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Education
          </h2>
          <p className="text-sm text-zinc-400">
            Academic background in Computer Science & AI/ML
          </p>
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0f0f0f] border border-white/5 rounded-xl p-4"
        >
          <div className="flex gap-4">
            {/* Logo/Icon */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
              <HiAcademicCap size={32} className="text-emerald-400" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Institution */}
              <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                Yeshwantrao Chavan College of Engineering
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-3">
                <FiMapPin size={11} />
                <span>Nagpur, Maharashtra</span>
              </div>

              {/* Degree */}
              <div className="space-y-2 mb-3">
                <div className="flex items-start gap-2">
                  <HiAcademicCap size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      B.Tech in Computer Science & Engineering
                    </p>
                    <p className="text-xs text-emerald-400">
                      Specialization: AI/ML • Minor: IoT
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <FiCalendar size={12} className="text-zinc-500" />
                  <span>August 2023 – May 2027 (Expected)</span>
                </div>
              </div>

              {/* Key Courses */}
              <div>
                <p className="text-xs text-zinc-500 mb-2 flex items-center gap-1.5">
                  <FiBook size={11} />
                  Key Courses
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COURSES.map((course) => (
                    <span
                      key={course}
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-white/5 text-zinc-400 border border-white/5"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
