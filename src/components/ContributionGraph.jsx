import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiActivity, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';
import useGitHubContributions from '../hooks/useGitHubContributions';
import { GITHUB_API } from '../config/api';

/**
 * Contribution Graph Component - GitHub-style activity heatmap with REAL data
 * @description Visualizes actual coding activity from GitHub
 */

const GITHUB_USERNAME = GITHUB_API.username;

const CONTRIBUTION_LEVELS = {
  NONE: { color: '#0d1117', label: 'No contributions', min: 0, max: 0 },
  LOW: { color: '#0e4429', label: 'Low', min: 1, max: 3 },
  MEDIUM: { color: '#006d32', label: 'Medium', min: 4, max: 6 },
  HIGH: { color: '#26a641', label: 'High', min: 7, max: 10 },
  VERY_HIGH: { color: '#39d353', label: 'Very High', min: 11, max: 20 },
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Format date for tooltip
 */
const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Contribution Cell Component
 */
const ContributionCell = ({ day, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const level = CONTRIBUTION_LEVELS[day.level];
  
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.001, duration: 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="w-3 h-3 rounded-sm cursor-pointer transition-all"
        style={{ backgroundColor: level.color }}
        whileHover={{ scale: 1.4, boxShadow: '0 0 8px rgba(23, 147, 209, 0.5)' }}
      />
      
      {/* Tooltip */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black border border-cyan-500 rounded-lg text-xs whitespace-nowrap pointer-events-none shadow-lg shadow-cyan-500/20"
        >
          <div className="text-snow font-medium">
            {day.count} contribution{day.count !== 1 ? 's' : ''}
          </div>
          <div className="text-muted text-xs">{formatDate(day.date)}</div>
          {/* Arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px">
            <div className="border-4 border-transparent border-t-cyan-500" />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

/**
 * Format relative time (e.g., "2 hours ago")
 */
const formatRelativeTime = (timestamp) => {
  if (!timestamp) return 'Never';
  
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  return `${Math.floor(seconds / 86400)} days ago`;
};

/**
 * Loading Skeleton Component
 */
const LoadingSkeleton = () => (
  <div className="glass-card p-4 sm:p-6 lg:p-8">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 bg-arch/20 rounded animate-pulse" />
        <div className="h-6 w-32 bg-arch/20 rounded animate-pulse" />
      </div>
      <div className="flex gap-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-10 w-16 bg-arch/20 rounded animate-pulse" />
        ))}
      </div>
    </div>
    <div className="h-32 bg-arch/10 rounded animate-pulse" />
    <div className="mt-6 flex justify-between">
      <div className="h-4 w-24 bg-arch/20 rounded animate-pulse" />
      <div className="h-4 w-32 bg-arch/20 rounded animate-pulse" />
    </div>
  </div>
);

/**
 * Main Contribution Graph Component with Real Data
 */
const ContributionGraph = () => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  
  // Fetch real GitHub contributions
  const { 
    data: contributionResult, 
    loading, 
    error, 
    lastUpdated,
    usingFallback,
    refresh 
  } = useGitHubContributions(GITHUB_USERNAME, selectedYear);
  
  // Extract contribution data
  const contributionData = contributionResult?.contributions || [];
  const totalContributions = contributionResult?.totalContributions || 0;
  
  // Organize data into weeks
  const weeks = useMemo(() => {
    const weeksArray = [];
    let currentWeek = [];
    
    contributionData.forEach((day, index) => {
      currentWeek.push(day);
      
      if (day.date.getDay() === 6 || index === contributionData.length - 1) {
        weeksArray.push(currentWeek);
        currentWeek = [];
      }
    });
    
    return weeksArray;
  }, [contributionData]);
  
  // Get month labels
  const monthLabels = useMemo(() => {
    const labels = [];
    let currentMonth = -1;
    
    weeks.forEach((week, weekIndex) => {
      const firstDay = week[0];
      if (firstDay && firstDay.date.getMonth() !== currentMonth) {
        currentMonth = firstDay.date.getMonth();
        labels.push({ month: MONTHS[currentMonth], weekIndex });
      }
    });
    
    return labels;
  }, [weeks]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  
  return (
    <section id="contributions" className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <motion.div
        className="container-page relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-8 sm:mb-12 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
            <span className="text-gradient-arch">GitHub Activity</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-muted max-w-2xl mx-auto">
            Real-time contribution data from GitHub • Updated automatically
          </p>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-3 sm:mt-4" />
        </motion.div>
        
        {/* Loading State */}
        {loading && (
          <motion.div variants={itemVariants} className="max-w-5xl mx-auto">
            <LoadingSkeleton />
          </motion.div>
        )}
        
        {/* Main Graph Container */}
        {!loading && (
          <motion.div variants={itemVariants} className="max-w-5xl mx-auto">
            <div className="glass-card p-4 sm:p-6 lg:p-8 overflow-x-auto touch-scroll">
              {/* Warning for fallback data */}
              {usingFallback && (
                <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start gap-2">
                  <FiAlertCircle size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-yellow-400">
                    <p className="font-semibold">Demo Mode</p>
                    <p className="text-yellow-300/80">GitHub API unavailable. Showing simulated data for demonstration.</p>
                  </div>
                </div>
              )}
              
              {/* Header with Year Selector and Stats */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <FiGithub size={24} className="text-accent" />
                <div>
                  <h3 className="text-xl font-bold text-snow">
                    {totalContributions.toLocaleString()} contributions
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <span>in {selectedYear}</span>
                    {lastUpdated && (
                      <>
                        <span>•</span>
                        <span>Updated {formatRelativeTime(lastUpdated)}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Year Selector and Refresh Button */}
              <div className="flex items-center gap-2">
                {/* Refresh Button */}
                <motion.button
                  onClick={refresh}
                  className="p-2 glass rounded-lg text-muted hover:text-accent transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Refresh data"
                >
                  <FiRefreshCw size={18} />
                </motion.button>
                
                {/* Year Selector */}
                {[2024, 2025, 2026].map((year) => (
                  <motion.button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedYear === year
                        ? 'bg-arch text-white'
                        : 'glass text-muted hover:text-accent'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {year}
                  </motion.button>
                ))}
              </div>
            </div>
            
            {/* Contribution Graph */}
            <div className="relative">
              {/* Month Labels */}
              <div className="flex gap-1 mb-2 ml-8">
                {monthLabels.map((label, index) => (
                  <div
                    key={index}
                    className="text-xs text-muted font-medium"
                    style={{ marginLeft: `${label.weekIndex * 16}px` }}
                  >
                    {label.month}
                  </div>
                ))}
              </div>
              
              {/* Graph Grid */}
              <div className="flex gap-1">
                {/* Day Labels */}
                <div className="flex flex-col gap-1 justify-between pr-2">
                  {DAYS.map((day, index) => (
                    index % 2 === 1 && (
                      <div key={day} className="text-xs text-muted font-medium h-3 flex items-center">
                        {day}
                      </div>
                    )
                  ))}
                </div>
                
                {/* Contribution Cells */}
                <div className="flex gap-1">
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                      {week.map((day, dayIndex) => (
                        <ContributionCell
                          key={`${weekIndex}-${dayIndex}`}
                          day={day}
                          index={weekIndex * 7 + dayIndex}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Legend */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs text-muted">
                <FiActivity size={14} />
                <span>Less</span>
                {Object.entries(CONTRIBUTION_LEVELS).map(([key, level]) => (
                  <motion.div
                    key={key}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: level.color }}
                    whileHover={{ scale: 1.3 }}
                    title={level.label}
                  />
                ))}
                <span>More</span>
              </div>
              
              <a
                href={GITHUB_API.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent hover:text-arch transition-colors"
              >
                <FiGithub size={16} />
                View on GitHub
              </a>
            </div>
          </div>
          
          {/* Stats Summary */}
          <div className="mt-8 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="glass-card text-center">
              <p className="text-3xl font-bold text-gradient-arch">
                {totalContributions > 0 ? Math.floor(totalContributions / 12) : 0}
              </p>
              <p className="text-sm text-muted mt-1">Avg per month</p>
            </div>
            <div className="glass-card text-center">
              <p className="text-3xl font-bold text-accent">
                {contributionData.filter(d => d.count > 0).length || 0}
              </p>
              <p className="text-sm text-muted mt-1">Active days</p>
            </div>
            <div className="glass-card text-center">
              <p className="text-3xl font-bold text-arch">
                {contributionData.length > 0 ? Math.max(...contributionData.map(d => d.count)) : 0}
              </p>
              <p className="text-sm text-muted mt-1">Max in a day</p>
            </div>
          </div>
        </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default ContributionGraph;
