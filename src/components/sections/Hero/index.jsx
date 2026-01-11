/**
 * Hero Section - Bento Grid Layout
 * 
 * @component
 * @description Landing section with bento grid layout featuring profile, location, socials, terminal preview, education, and mission
 */

import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-black py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          
          {/* Profile Card - Left Side */}
          <div className="lg:col-span-4 bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center text-center">
            {/* Profile image with blob animation */}
            <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6">
              <img 
                src="/profile.jpg" 
                alt="Anuj Bolewar"
                className="w-full h-full object-cover rounded-full profile-blob"
                style={{ borderRadius: '45% 55% 52% 48% / 48% 45% 55% 52%' }}
              />
            </div>
            
            {/* Name */}
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              Anuj Bolewar
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg text-gray-400 mb-6">
              21 • engineer • researcher
            </p>
            
            {/* Bio */}
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8">
              Computer Science Engineer specializing in AI/ML, building secure, scalable, and intelligent full-stack solutions
            </p>
            
            {/* Available badge */}
            <button className="w-full py-3 px-6 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 flex items-center justify-center gap-2 hover:bg-emerald-500/20 transition">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Available for work
            </button>
          </div>

          {/* Right Side Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-4 md:gap-5">
            
            {/* Location Card */}
            <div className="col-span-2 bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl overflow-hidden relative h-48 md:h-56">
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800" 
                alt="Nagpur" 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2 text-white mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-xl font-semibold">Nagpur, India</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                  <span>{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })} (IST)</span>
                </div>
              </div>
            </div>

            {/* Social Icons Grid (2x2) */}
            <a href="https://github.com/anujbolewar" target="_blank" rel="noopener noreferrer" 
               className="aspect-square bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center hover:border-white/20 transition group">
              <svg className="w-8 h-8 text-gray-400 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>

            <a href="https://x.com/Anuj_11_11" target="_blank" rel="noopener noreferrer"
               className="aspect-square bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center hover:border-white/20 transition group">
              <svg className="w-8 h-8 text-gray-400 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            <a href="https://www.linkedin.com/in/anujbolewar/" target="_blank" rel="noopener noreferrer"
               className="aspect-square bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center hover:border-white/20 transition group">
              <svg className="w-8 h-8 text-gray-400 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            <a href="mailto:bolewara@gmail.com"
               className="aspect-square bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center hover:border-white/20 transition group">
              <svg className="w-8 h-8 text-gray-400 group-hover:text-white transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>

            {/* Terminal Preview Card */}
            <div className="col-span-2 bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Viper AI</h3>
                  <p className="text-xs text-gray-500">Interactive Assistant</p>
                </div>
                <div className="ml-auto">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full block animate-pulse"></span>
                </div>
              </div>
              <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                <p className="text-sm text-emerald-400 mb-2">Heyyy!!! I'm Pratik's AI assistant, Viper.</p>
                <p className="text-xs text-gray-400">Please introduce yourself (e.g., Hi I am [Name]).</p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="Hi I am" 
                  className="flex-1 bg-black/40 border border-white/5 rounded-lg px-4 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/50"
                />
                <button className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Education Card */}
            <div className="col-span-2 md:col-span-1 bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Education</span>
              </div>
              <div className="flex items-start gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5"></div>
                <div>
                  <h3 className="text-base font-semibold text-white leading-tight mb-1">
                    Yeshwantrao Chavan College of Engineering
                  </h3>
                  <p className="text-xs text-emerald-400 uppercase font-medium mb-1">Current</p>
                  <p className="text-xs text-gray-400 font-mono mb-2">
                    B.TECH. IN COMPUTER SCIENCE ENGINEERING<br/>(IOT SPECIALIZATION)
                  </p>
                  <p className="text-xs text-gray-500">JULY 2023 - JUNE 2027</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-xs text-gray-400 leading-relaxed">
                  Relevant Courses: Advanced DBMS, DSA, Distributed Systems, OOP, Algorithms, Game Tech
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="col-span-2 md:col-span-1 bg-[#0f0f0f] border border-white/5 rounded-2xl md:rounded-3xl p-5 md:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Mission</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed italic">
                "Building the open-source infrastructure for the next generation of space exploration."
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
