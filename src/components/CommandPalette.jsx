import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, 
  FiTerminal, 
  FiCode, 
  FiPackage, 
  FiMail, 
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiUser,
  FiBook,
  FiActivity,
  FiCommand,
  FiX
} from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';

/**
 * CommandPalette Component - Fast navigation and actions
 * @description Developer-focused command palette with keyboard shortcuts
 */

const COMMANDS = [
  {
    id: 'home',
    label: 'Go to Home',
    icon: FiHome,
    action: 'navigate',
    target: '#home',
    category: 'Navigation',
    keywords: ['home', 'start', 'top', 'beginning']
  },
  {
    id: 'terminal',
    label: 'Open Terminal',
    icon: FiTerminal,
    action: 'navigate',
    target: '#terminal',
    category: 'Navigation',
    keywords: ['terminal', 'console', 'shell', 'command']
  },
  {
    id: 'projects',
    label: 'View Projects',
    icon: FiCode,
    action: 'navigate',
    target: '#projects',
    category: 'Navigation',
    keywords: ['projects', 'work', 'portfolio', 'code', 'repos']
  },
  {
    id: 'skills',
    label: 'View Skills',
    icon: FiPackage,
    action: 'navigate',
    target: '#home',
    category: 'Navigation',
    keywords: ['skills', 'tech', 'stack', 'technologies', 'tools']
  },
  {
    id: 'experience',
    label: 'View Experience',
    icon: FiBook,
    action: 'navigate',
    target: '#home',
    category: 'Navigation',
    keywords: ['experience', 'work', 'jobs', 'career', 'history']
  },
  {
    id: 'contributions',
    label: 'View GitHub Activity',
    icon: FiActivity,
    action: 'navigate',
    target: '#contributions',
    category: 'Navigation',
    keywords: ['github', 'contributions', 'activity', 'commits']
  },
  {
    id: 'about',
    label: 'About Me',
    icon: FiUser,
    action: 'navigate',
    target: '#home',
    category: 'Navigation',
    keywords: ['about', 'bio', 'me', 'info', 'profile']
  },
  {
    id: 'contact',
    label: 'Contact / Get in Touch',
    icon: FiMail,
    action: 'navigate',
    target: '#home',
    category: 'Actions',
    keywords: ['contact', 'email', 'reach', 'message', 'touch']
  },
  {
    id: 'resume',
    label: 'Open Resume',
    icon: FiDownload,
    action: 'link',
    target: PERSONAL_INFO.resumeLink,
    category: 'Actions',
    keywords: ['resume', 'cv', 'download', 'pdf']
  },
  {
    id: 'github',
    label: 'Open GitHub Profile',
    icon: FiGithub,
    action: 'link',
    target: SOCIAL_LINKS.github,
    category: 'Social',
    keywords: ['github', 'code', 'repos', 'profile']
  },
  {
    id: 'linkedin',
    label: 'Open LinkedIn Profile',
    icon: FiLinkedin,
    action: 'link',
    target: SOCIAL_LINKS.linkedin,
    category: 'Social',
    keywords: ['linkedin', 'profile', 'professional', 'network']
  }
];

const CommandPalette = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Detect mobile and OS
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const checkMac = () => setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
    checkMobile();
    checkMac();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Filter commands based on search
  const filteredCommands = search.trim()
    ? COMMANDS.filter(cmd => 
        cmd.label.toLowerCase().includes(search.toLowerCase()) ||
        cmd.category.toLowerCase().includes(search.toLowerCase()) ||
        cmd.keywords.some(keyword => keyword.toLowerCase().includes(search.toLowerCase()))
      )
    : COMMANDS;

  // Reset selected index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  // Keyboard shortcut to open palette (Cmd/Win + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd+K (Mac) or Win+K (Windows/Linux)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }

      // ESC to close
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Keyboard navigation inside palette
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      // Arrow Down
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        setSelectedIndex(prev => 
          prev < filteredCommands.length - 1 ? prev + 1 : prev
        );
      } 
      // Arrow Up
      else if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
      } 
      // Enter to select
      else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        e.preventDefault();
        e.stopPropagation();
        executeCommand(filteredCommands[selectedIndex]);
      }
      // Escape to close (handled in main useEffect but keeping here for safety)
      else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  // Auto-focus input when opened - improved timing
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Use requestAnimationFrame for better timing after render
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else {
      // Clear search when closing
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current && isOpen) {
      const selectedElement = listRef.current.children[selectedIndex];
      if (selectedElement) {
        selectedElement.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [selectedIndex, isOpen]);

  // Prevent background scroll when open - Enhanced for all browsers
  useEffect(() => {
    if (isOpen) {
      // Store current scroll position
      const scrollY = window.scrollY;
      
      // Prevent scrolling on body
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      // Also prevent scrolling on html element
      document.documentElement.style.overflow = 'hidden';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    
    return () => {
      // Cleanup on unmount
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // Execute command
  const executeCommand = useCallback((command) => {
    if (command.action === 'navigate') {
      const sectionId = command.target.replace('#', '');
      if (scrollToSection) {
        scrollToSection(sectionId);
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else if (command.action === 'link') {
      window.open(command.target, '_blank', 'noopener,noreferrer');
    }
    
    setIsOpen(false);
    setSearch('');
    setSelectedIndex(0);
  }, [scrollToSection]);

  // Group commands by category
  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {});

  return (
    <>
      {/* Mobile Trigger Button - Minimal docs style */}
      {isMobile && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg shadow-lg flex items-center justify-center text-slate-300 hover:text-white transition-colors touch-target"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <FiCommand size={20} />
        </motion.button>
      )}

      {/* Command Palette Modal - Documentation Style */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop - Subtle blur, clickable to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
              style={{ 
                cursor: 'default',
                pointerEvents: 'auto'
              }}
            />

            {/* Palette Container - centered with proper z-index */}
            <div 
              className="fixed inset-0 z-[60] flex items-start justify-center p-4 sm:p-6 pointer-events-none"
              style={{ 
                overflowY: 'auto',
                overflowX: 'hidden'
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-xl mt-[15vh] relative pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Palette Card - Clean docs style with proper interaction */}
                <div 
                  className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
                  style={{ pointerEvents: 'auto' }}
                >
                  {/* Search Input Section */}
                  <div className="relative border-b border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-3">
                      <FiCommand className="text-slate-400 flex-shrink-0" size={18} />
                      <input
                        ref={inputRef}
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search commands..."
                        className="flex-1 bg-transparent border-none outline-none text-slate-100 placeholder-slate-500 text-base font-normal"
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        style={{ pointerEvents: 'auto' }}
                      />
                      {/* Keyboard Shortcut Hint - Docs style */}
                      <div className="hidden sm:flex items-center gap-1">
                        <kbd className="px-2 py-1 text-xs font-medium text-slate-400 bg-slate-800 border border-slate-700 rounded shadow-sm">
                          {isMac ? '⌘' : '⊞'}
                        </kbd>
                        <kbd className="px-2 py-1 text-xs font-medium text-slate-400 bg-slate-800 border border-slate-700 rounded shadow-sm">
                          K
                        </kbd>
                      </div>
                    </div>
                  </div>

                  {/* Command List - Smooth internal scrolling with mouse/trackpad support */}
                  <div 
                    ref={listRef}
                    className="max-h-[50vh] overflow-y-auto overflow-x-hidden scroll-smooth command-palette-scroll"
                    style={{
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#334155 #1e293b',
                      WebkitOverflowScrolling: 'touch',
                      pointerEvents: 'auto',
                      overscrollBehavior: 'contain'
                    }}
                  >
                    {Object.keys(groupedCommands).length > 0 ? (
                      Object.entries(groupedCommands).map(([category, commands], catIndex) => (
                        <div key={category}>
                          {/* Category Header - Subtle separator */}
                          <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-900/50 sticky top-0 backdrop-blur-sm border-b border-slate-800/50">
                            {category}
                          </div>
                          
                          {/* Commands in Category */}
                          <div className="py-1">
                            {commands.map((command) => {
                              const globalIndex = filteredCommands.indexOf(command);
                              const isSelected = globalIndex === selectedIndex;
                              const Icon = command.icon;

                              return (
                                <button
                                  key={command.id}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    executeCommand(command);
                                  }}
                                  onMouseEnter={() => setSelectedIndex(globalIndex)}
                                  onMouseDown={(e) => e.preventDefault()}
                                  className={`
                                    w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors min-h-[44px] cursor-pointer
                                    ${isSelected 
                                      ? 'bg-slate-800 text-white' 
                                      : 'text-slate-300 hover:bg-slate-800/50'
                                    }
                                  `}
                                  style={{ pointerEvents: 'auto' }}
                                >
                                  <Icon 
                                    size={16} 
                                    className={isSelected ? 'text-cyan-400' : 'text-slate-400'} 
                                  />
                                  <span className="flex-1 font-normal text-sm">
                                    {command.label}
                                  </span>
                                  {isSelected && (
                                    <kbd className="px-2 py-0.5 text-xs font-medium text-slate-400 bg-slate-700 border border-slate-600 rounded">
                                      ↵
                                    </kbd>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 px-4">
                        <FiCommand size={40} className="mx-auto text-slate-600 mb-3" />
                        <p className="text-slate-400 text-sm">No commands found</p>
                        <p className="text-slate-500 text-xs mt-1">Try a different search term</p>
                      </div>
                    )}
                  </div>

                  {/* Footer with Navigation Hints - Docs style */}
                  <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-900/50">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px]">↑</kbd>
                          <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px]">↓</kbd>
                          <span className="text-slate-500">to navigate</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px]">↵</kbd>
                          <span className="text-slate-500">to select</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px]">esc</kbd>
                          <span className="text-slate-500">to close</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
