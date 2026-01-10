import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiActivity } from 'react-icons/fi';

/**
 * Contribution Graph Component - GitHub-style activity heatmap
 * @description Visualizes coding activity with a year-long contribution calendar
 */

const CONTRIBUTION_LEVELS = {
  NONE: { color: '#161b22', label: 'No contributions', min: 0, max: 0 },
  LOW: { color: '#0e4429', label: 'Low', min: 1, max: 3 },
  MEDIUM: { color: '#006d32', label: 'Medium', min: 4, max: 6 },
  HIGH: { color: '#26a641', label: 'High', min: 7, max: 10 },
  VERY_HIGH: { color: '#39d353', label: 'Very High', min: 11, max: 20 },
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Generate realistic contribution data for a year
 */
const generateContributionData = (year) => {
  const data = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);
  
  // Calculate how many days to go back to get to Sunday
  const startDay = startDate.getDay();
  const adjustedStart = new Date(startDate);
  adjustedStart.setDate(startDate.getDate() - startDay);
  
  let currentDate = new Date(adjustedStart);
  let totalContributions = 0;
  
  // Create clusters for realistic patterns
  const projectSprints = [
    { start: 30, duration: 14, intensity: 'high' },
    { start: 60, duration: 20, intensity: 'very_high' },
    { start: 120, duration: 15, intensity: 'medium' },
    { start: 180, duration: 25, intensity: 'high' },
    { start: 240, duration: 18, intensity: 'very_high' },
    { start: 300, duration: 12, intensity: 'medium' },
  ];
  
  let dayIndex = 0;
  
  while (currentDate <= endDate || data.length < 371) {
    const dayOfWeek = currentDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Check if in a sprint period
    const inSprint = projectSprints.find(
      sprint => dayIndex >= sprint.start && dayIndex < sprint.start + sprint.duration
    );
    
    let contributions = 0;
    
    if (inSprint) {
      // Higher activity during sprints
      if (inSprint.intensity === 'very_high') {
        contributions = Math.floor(Math.random() * 15) + 8;
      } else if (inSprint.intensity === 'high') {
        contributions = Math.floor(Math.random() * 8) + 5;
      } else {
        contributions = Math.floor(Math.random() * 5) + 3;
      }
      
      // Reduce weekend contributions even in sprints
      if (isWeekend) {
        contributions = Math.floor(contributions * 0.6);
      }
    } else {
      // Regular activity with more on weekdays
      const randomChance = Math.random();
      if (isWeekend) {
        contributions = randomChance > 0.7 ? Math.floor(Math.random() * 3) + 1 : 0;
      } else {
        contributions = randomChance > 0.3 ? Math.floor(Math.random() * 5) + 1 : 0;
      }
    }
    
    totalContributions += contributions;
    
    data.push({
      date: new Date(currentDate),
      count: contributions,
      level: getContributionLevel(contributions),
    });
    
    currentDate.setDate(currentDate.getDate() + 1);
    dayIndex++;
  }
  
  return { data, totalContributions };
};

/**
 * Get contribution level based on count
 */
const getContributionLevel = (count) => {
  if (count === 0) return 'NONE';
  if (count <= 3) return 'LOW';
  if (count <= 6) return 'MEDIUM';
  if (count <= 10) return 'HIGH';
  return 'VERY_HIGH';
};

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
          className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-surface border border-arch rounded-lg text-xs whitespace-nowrap pointer-events-none"
        >
          <div className="text-snow font-medium">
            {day.count} contribution{day.count !== 1 ? 's' : ''}
          </div>
          <div className="text-muted text-xs">{formatDate(day.date)}</div>
          {/* Arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px">
            <div className="border-4 border-transparent border-t-arch" />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

/**
 * Main Contribution Graph Component
 */
const ContributionGraph = () => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  
  // Generate contribution data
  const { data: contributionData, totalContributions } = useMemo(
    () => generateContributionData(selectedYear),
    [selectedYear]
  );
  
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
    <section id="contributions" className="section-spacing relative overflow-hidden">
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
        <motion.div variants={itemVariants} className="mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-arch">Contribution Activity</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A year of consistent coding, learning, and building
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-4" />
        </motion.div>
        
        {/* Main Graph Container */}
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto">
          <div className="glass-card p-6 md:p-8 overflow-x-auto">
            {/* Header with Year Selector and Stats */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <FiGithub size={24} className="text-accent" />
                <div>
                  <h3 className="text-xl font-bold text-snow">
                    {totalContributions.toLocaleString()} contributions
                  </h3>
                  <p className="text-sm text-muted">in {selectedYear}</p>
                </div>
              </div>
              
              {/* Year Selector */}
              <div className="flex gap-2">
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
                href="https://github.com/anujbolewar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent hover:text-arch transition-colors"
              >
                <FiGithub size={16} />
                View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
        
        {/* Stats Summary */}
        <motion.div variants={itemVariants} className="mt-8 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="glass-card text-center">
            <p className="text-3xl font-bold text-gradient-arch">
              {Math.floor(totalContributions / 12)}
            </p>
            <p className="text-sm text-muted mt-1">Avg per month</p>
          </div>
          <div className="glass-card text-center">
            <p className="text-3xl font-bold text-accent">
              {contributionData.filter(d => d.count > 0).length}
            </p>
            <p className="text-sm text-muted mt-1">Active days</p>
          </div>
          <div className="glass-card text-center">
            <p className="text-3xl font-bold text-arch">
              {Math.max(...contributionData.map(d => d.count))}
            </p>
            <p className="text-sm text-muted mt-1">Max in a day</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContributionGraph;
