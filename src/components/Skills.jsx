import React from 'react';
import { motion } from 'framer-motion';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiMysql,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFastapi,
  SiTensorflow,
  SiScikitlearn,
  SiGit,
  SiDocker,
  SiLinux,
} from 'react-icons/si';
import { TbApi, TbBrain, TbShieldLock, TbTerminal } from 'react-icons/tb';
import { FiCode, FiGlobe, FiShield, FiTool, FiCpu } from 'react-icons/fi';

/**
 * Skills Component - Dashboard-style compact cards
 * @description Horizontal skill groups without excessive progress bars
 */

const SKILLS_DATA = {
  'Programming': {
    icon: FiCode,
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'SQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  'Web Development': {
    icon: FiGlobe,
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'REST APIs', icon: TbApi, color: '#00D9FF' },
    ],
  },
  'AI/ML': {
    icon: FiCpu,
    skills: [
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'NLP', icon: TbBrain, color: '#1793D1' },
    ],
  },
  'Cybersecurity': {
    icon: FiShield,
    skills: [
      { name: 'Pen Testing', icon: TbShieldLock, color: '#E53E3E' },
      { name: 'Nmap', icon: TbTerminal, color: '#00D9FF' },
    ],
  },
  'Tools & Platforms': {
    icon: FiTool,
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
    ],
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-[950px] mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Skills & Technologies
          </h2>
          <p className="text-sm text-zinc-400">
            Tools and technologies I work with
          </p>
        </div>

        {/* Skills Dashboard */}
        <div className="space-y-3">
          {Object.entries(SKILLS_DATA).map(([category, data], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.05 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-xl p-4"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-3">
                <data.icon size={16} className="text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">{category}</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                {data.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.05 + index * 0.02 }}
                    whileHover={{ y: -2 }}
                    className="bg-black/40 border border-white/5 rounded-lg p-2.5 flex flex-col items-center text-center group"
                  >
                    {/* Icon */}
                    <skill.icon
                      size={24}
                      style={{ color: skill.color }}
                      className="mb-1.5"
                    />
                    {/* Name */}
                    <span className="text-xs text-zinc-400 group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
