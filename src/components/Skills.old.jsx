import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiMysql,
  SiMongodb,
  SiReact,
  SiNodedotjs,
  SiFastapi,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiGit,
  SiDocker,
  SiLinux,
  SiAmazonaws,
  SiRedis,
} from 'react-icons/si';
import { FiCode, FiGlobe, FiShield, FiTool, FiSearch, FiCpu } from 'react-icons/fi';
import { TbApi, TbBrain, TbShieldLock, TbTerminal } from 'react-icons/tb';

/**
 * Skills Component - Displays technical skills with proficiency levels
 * @description Interactive skills showcase with category tabs and animations
 */

/**
 * Proficiency levels configuration
 */
const PROFICIENCY_LEVELS = {
  Beginner: { value: 25, color: 'bg-yellow-500', label: 'Beginner' },
  Intermediate: { value: 60, color: 'bg-arch', label: 'Intermediate' },
  Advanced: { value: 90, color: 'bg-accent', label: 'Advanced' },
};

/**
 * Skills data organized by categories
 */
const SKILLS_DATA = {
  'Programming Languages': {
    icon: FiCode,
    color: 'text-purple-400',
    skills: [
      { name: 'Python', icon: SiPython, level: 'Advanced', color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, level: 'Advanced', color: '#F7DF1E' },
      { name: 'C++', icon: SiCplusplus, level: 'Intermediate', color: '#00599C' },
      { name: 'Java', icon: FiCode, level: 'Intermediate', color: '#007396' },
      { name: 'SQL', icon: SiMysql, level: 'Intermediate', color: '#4479A1' },
    ],
  },
  'Web Development': {
    icon: FiGlobe,
    color: 'text-blue-400',
    skills: [
      { name: 'React.js', icon: SiReact, level: 'Advanced', color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, level: 'Advanced', color: '#339933' },
      { name: 'MongoDB', icon: SiMongodb, level: 'Advanced', color: '#47A248' },
      { name: 'FastAPI', icon: SiFastapi, level: 'Intermediate', color: '#009688' },
      { name: 'RESTful APIs', icon: TbApi, level: 'Advanced', color: '#00D9FF' },
    ],
  },
  'AI/ML': {
    icon: FiCpu,
    color: 'text-pink-400',
    skills: [
      { name: 'TensorFlow', icon: SiTensorflow, level: 'Intermediate', color: '#FF6F00' },
      { name: 'Scikit-learn', icon: SiScikitlearn, level: 'Intermediate', color: '#F7931E' },
      { name: 'NLP', icon: TbBrain, level: 'Intermediate', color: '#1793D1' },
      { name: 'OpenCV', icon: SiOpencv, level: 'Beginner', color: '#5C3EE8' },
      { name: 'LangChain', icon: TbBrain, level: 'Beginner', color: '#00D9FF' },
    ],
  },
  'Cybersecurity': {
    icon: FiShield,
    color: 'text-red-400',
    skills: [
      { name: 'Penetration Testing', icon: TbShieldLock, level: 'Intermediate', color: '#E53E3E' },
      { name: 'Nmap', icon: TbTerminal, level: 'Intermediate', color: '#00D9FF' },
      { name: 'Metasploit', icon: TbShieldLock, level: 'Beginner', color: '#1793D1' },
      { name: 'Burp Suite', icon: TbShieldLock, level: 'Beginner', color: '#FF6633' },
      { name: 'Wireshark', icon: TbTerminal, level: 'Beginner', color: '#1679A7' },
    ],
  },
  'Tools & Platforms': {
    icon: FiTool,
    color: 'text-green-400',
    skills: [
      { name: 'Git', icon: SiGit, level: 'Advanced', color: '#F05032' },
      { name: 'Docker', icon: SiDocker, level: 'Intermediate', color: '#2496ED' },
      { name: 'Linux', icon: SiLinux, level: 'Advanced', color: '#FCC624' },
      { name: 'AWS', icon: SiAmazonaws, level: 'Beginner', color: '#FF9900' },
      { name: 'Redis', icon: SiRedis, level: 'Beginner', color: '#DC382D' },
    ],
  },
};

/**
 * Skill Card Component
 */
const SkillCard = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const proficiency = PROFICIENCY_LEVELS[skill.level];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card group relative overflow-hidden cursor-pointer"
    >
      {/* Background Glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${skill.color}15, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center space-y-3">
        {/* Icon */}
        <motion.div
          className="w-16 h-16 rounded-xl bg-[#0a0a0a] border border-[#1a1a1a] flex items-center justify-center group-hover:border-cyan-500/50 transition-colors"
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <skill.icon size={32} style={{ color: skill.color }} />
        </motion.div>

        {/* Name */}
        <h3 className="font-semibold text-snow">{skill.name}</h3>

        {/* Proficiency Bar */}
        <div className="w-full space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted">{proficiency.label}</span>
            <span className="text-accent font-medium">{proficiency.value}%</span>
          </div>
          <div className="w-full h-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${proficiency.color} rounded-full`}
              initial={{ width: 0 }}
              whileInView={{ width: `${proficiency.value}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.05 + 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Proficiency Dots */}
        <div className="flex gap-1">
          {[1, 2, 3].map((dot) => (
            <div
              key={dot}
              className={`w-2 h-2 rounded-full ${
                dot * 33 <= proficiency.value ? proficiency.color : 'bg-[#0a0a0a] border border-[#1a1a1a]'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Main Skills Component
 */
const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Programming Languages');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = Object.keys(SKILLS_DATA);
  const activeSkills = SKILLS_DATA[activeCategory];

  // Filter skills based on search query
  const filteredSkills = searchQuery
    ? activeSkills.skills.filter((skill) =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : activeSkills.skills;

  // Irregular stagger animation for personality
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5,
        type: "spring",
        stiffness: 100,
        damping: 15
      } 
    },
  };

  return (
    <section id="skills" className="py-14 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background Decoration with intentional offset - hidden on mobile */}
      <div className="hidden lg:block absolute top-20 right-0 w-64 h-64 lg:w-96 lg:h-96 bg-arch/5 rounded-full blur-3xl rotate-[15deg]" />
      <div className="hidden lg:block absolute bottom-20 left-0 w-64 h-64 lg:w-96 lg:h-96 bg-accent/5 rounded-full blur-3xl rotate-[-10deg]" />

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
              <span className="text-gradient-arch hover-bounce">What I Know</span>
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
            Tech stack that I've picked up along the way (still learning every day!)
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div variants={itemVariants} className="mb-6 sm:mb-8 w-full max-w-md mx-auto px-4 sm:px-0">
          <div className="relative">
            <FiSearch className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-4 py-3 glass rounded-lg text-sm sm:text-base text-snow placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const CategoryIcon = SKILLS_DATA[category].icon;
              const isActive = category === activeCategory;

              return (
                <motion.button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
                    ${
                      isActive
                        ? 'bg-arch text-white shadow-lg'
                        : 'glass text-muted hover:text-accent hover:border-accent/50'
                    }
                  `}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <CategoryIcon size={20} className={isActive ? 'text-white' : SKILLS_DATA[category].color} />
                  <span>{category}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12"
              >
                <FiSearch size={48} className="mx-auto text-muted mb-4" />
                <p className="text-muted">No skills found matching "{searchQuery}"</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Skills Summary */}
        <motion.div
          variants={itemVariants}
          className="mt-16 glass-card text-center"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-3xl font-bold text-gradient-arch">
                {Object.values(SKILLS_DATA).reduce((acc, cat) => acc + cat.skills.length, 0)}
              </p>
              <p className="text-sm text-muted mt-1">Total Skills</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">
                {Object.values(SKILLS_DATA).reduce(
                  (acc, cat) => acc + cat.skills.filter((s) => s.level === 'Advanced').length,
                  0
                )}
              </p>
              <p className="text-sm text-muted mt-1">Advanced</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-arch">
                {Object.values(SKILLS_DATA).reduce(
                  (acc, cat) => acc + cat.skills.filter((s) => s.level === 'Intermediate').length,
                  0
                )}
              </p>
              <p className="text-sm text-muted mt-1">Intermediate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-yellow-400">
                {Object.values(SKILLS_DATA).reduce(
                  (acc, cat) => acc + cat.skills.filter((s) => s.level === 'Beginner').length,
                  0
                )}
              </p>
              <p className="text-sm text-muted mt-1">Learning</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
