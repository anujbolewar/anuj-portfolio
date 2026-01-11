import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiMapPin, FiClock, FiArrowRight, FiBriefcase, FiCalendar, FiBook } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi';
import { SiPython, SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiGit, SiDocker, SiLinux, SiTensorflow } from 'react-icons/si';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';

/**
 * Unified Bento Dashboard - All sections as compact cards
 * @description Single cohesive dashboard layout combining all portfolio sections
 */

const BentoDashboard = () => {
  return (
    <section id="home" className="min-h-screen bg-black pt-20 pb-8 px-4">
      <div className="max-w-[950px] mx-auto">
        
        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* LEFT COLUMN - Profile + About + Education */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5 flex flex-col items-center text-center"
            >
              <div className="relative w-24 h-24 mb-3">
                <img 
                  src="/profile.jpg" 
                  alt="Anuj Bolewar"
                  className="w-full h-full object-cover rounded-full profile-blob"
                  style={{ borderRadius: '45% 55% 52% 48% / 48% 45% 55% 52%' }}
                />
              </div>
              <h1 className="text-2xl font-bold tracking-tight mb-1.5 text-white">
                Anuj Bolewar
              </h1>
              <p className="text-sm text-gray-400 mb-3">
                21 • engineer • researcher
              </p>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                Computer Science Engineer specializing in AI/ML, building secure, scalable, and intelligent full-stack solutions
              </p>
              <button className="w-full min-h-[44px] px-4 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm font-medium flex items-center justify-center gap-2 hover:bg-emerald-500/20 transition active:scale-95">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                Available for work
              </button>
            </motion.div>

            {/* About Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                <span className="text-emerald-400">💡</span> About Me
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                Software Engineer and Cybersecurity Enthusiast pursuing B.Tech in Computer Science with AI/ML specialization.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1 text-base">•</span>
                  <span>Building scalable web applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1 text-base">•</span>
                  <span>Exploring cybersecurity & ML</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1 text-base">•</span>
                  <span>Contributing to open source</span>
                </li>
              </ul>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                  <HiAcademicCap size={18} className="text-blue-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">Education</h3>
              </div>
              <p className="text-base font-semibold text-white mb-1">YCCE Nagpur</p>
              <p className="text-sm text-emerald-400 mb-1">B.Tech CSE (AI/ML)</p>
              <p className="text-xs text-gray-500">2023 - 2027</p>
            </motion.div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <FiMail size={16} className="text-emerald-400" />
                Get in Touch
              </h3>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex text-sm text-gray-300 hover:text-emerald-400 transition mb-4 break-all min-h-[44px] items-center"
              >
                {PERSONAL_INFO.email}
              </a>
              <div className="flex gap-3">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 flex items-center justify-center text-gray-400 hover:text-white transition"
                  aria-label="GitHub"
                >
                  <FiGithub size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 flex items-center justify-center text-gray-400 hover:text-white transition"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 flex items-center justify-center text-gray-400 hover:text-white transition"
                  aria-label="Twitter"
                >
                  <FiTwitter size={18} />
                </a>
              </div>
            </motion.div>
            
          </div>

          {/* RIGHT COLUMN - Location + Skills + Experience + Thoughts */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden relative h-40"
            >
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800" 
                alt="Nagpur" 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2 text-white mb-1">
                  <FiMapPin size={16} />
                  <span className="text-base font-semibold">Nagpur, India</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  <span>{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })} (IST)</span>
                </div>
              </div>
            </motion.div>

            {/* Skills Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-4">Core Skills</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                {[
                  { icon: SiPython, color: '#3776AB', name: 'Python' },
                  { icon: SiJavascript, color: '#F7DF1E', name: 'JavaScript' },
                  { icon: SiReact, color: '#61DAFB', name: 'React' },
                  { icon: SiNodedotjs, color: '#339933', name: 'Node' },
                  { icon: SiMongodb, color: '#47A248', name: 'MongoDB' },
                  { icon: SiTensorflow, color: '#FF6F00', name: 'TensorFlow' },
                  { icon: SiGit, color: '#F05032', name: 'Git' },
                  { icon: SiDocker, color: '#2496ED', name: 'Docker' },
                  { icon: SiLinux, color: '#FCC624', name: 'Linux' },
                ].map((skill, idx) => (
                  <div
                    key={skill.name}
                    className="bg-black/40 border border-white/5 rounded-lg p-3 flex flex-col items-center justify-center group hover:border-emerald-500/30 active:scale-95 transition min-h-[56px]"
                  >
                    <skill.icon size={24} style={{ color: skill.color }} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <FiBriefcase size={16} className="text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">Experience</h3>
              </div>
              
              <div className="space-y-4">
                {/* Experience 1 */}
                <div>
                  <p className="text-base font-semibold text-white mb-1">Full-Stack Developer</p>
                  <p className="text-sm text-emerald-400 mb-1">Launchpad Startup Program</p>
                  <p className="text-xs text-gray-500 mb-2">June 2024 – Present</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'MongoDB'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-gray-400 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience 2 */}
                <div className="pt-4 border-t border-white/5">
                  <p className="text-base font-semibold text-white mb-1">Cybersecurity R&D</p>
                  <p className="text-sm text-emerald-400 mb-1">Self-Directed Learning</p>
                  <p className="text-xs text-gray-500 mb-2">Feb 2024 – Present</p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'Pen Testing', 'Nmap'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-gray-400 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Thoughts Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-5"
            >
              <h3 className="text-sm font-semibold text-white mb-4">Latest Writings</h3>
              <div className="space-y-3">
                {[
                  { title: 'Building real projects teaches more than theory', time: '5 min' },
                  { title: 'Security should be a default, not afterthought', time: '7 min' },
                  { title: 'Continuous learning: the real superpower', time: '4 min' },
                ].map((post, idx) => (
                  <a
                    key={idx}
                    href="https://dev.to/bolewara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group min-h-[44px]"
                  >
                    <div className="flex items-center justify-between gap-3 py-2 border-b border-white/5 last:border-0">
                      <p className="text-sm text-gray-300 group-hover:text-emerald-400 transition line-clamp-2 flex-1 leading-relaxed">
                        {post.title}
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 flex-shrink-0">
                        <FiClock size={12} />
                        {post.time}
                      </div>
                    </div>
                  </a>
                ))}
                <a
                  href="https://dev.to/bolewara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 active:scale-95 transition mt-2 min-h-[44px]"
                >
                  View all posts
                  <FiArrowRight size={14} />
                </a>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BentoDashboard;
