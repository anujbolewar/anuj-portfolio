/**
 * Experience Data
 *
 * @module experienceData
 * @description Professional experience and work history
 * Includes job titles, companies, dates, and achievements
 */

export const EXPERIENCE_DATA = [
  {
    id: 1,
    company: "Tech Company",
    position: "Full Stack Developer",
    location: "Remote",
    startDate: "2023-01",
    endDate: null, // null = current
    isCurrent: true,
    description: "Building scalable web applications with modern technologies",
    achievements: [
      "Developed 10+ full-stack applications serving 50K+ users",
      "Improved application performance by 40% through optimization",
      "Mentored junior developers and conducted code reviews",
    ],
    technologies: ["React", "Node.js", "MongoDB", "AWS"],
    logo: "/logos/company1.png",
  },
  // TODO: Add more experience entries
];

/**
 * Get current job
 * @returns {Object|null} Current job or null
 */
export const getCurrentJob = () => {
  return EXPERIENCE_DATA.find((job) => job.isCurrent) || null;
};

/**
 * Get experience sorted by date (newest first)
 * @returns {Array} Sorted experience
 */
export const getSortedExperience = () => {
  return [...EXPERIENCE_DATA].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateB - dateA;
  });
};

/**
 * Calculate total years of experience
 * @returns {number} Years of experience
 */
export const calculateTotalExperience = () => {
  const earliestJob = EXPERIENCE_DATA.reduce((earliest, job) => {
    const jobDate = new Date(job.startDate);
    return !earliest || jobDate < new Date(earliest.startDate) ? job : earliest;
  }, null);

  if (!earliestJob) return 0;

  const startDate = new Date(earliestJob.startDate);
  const endDate = new Date();
  const years = (endDate - startDate) / (1000 * 60 * 60 * 24 * 365);
  return Math.floor(years * 10) / 10; // Round to 1 decimal
};

export default EXPERIENCE_DATA;
