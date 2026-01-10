/**
 * Skills Data
 *
 * @module skillsData
 * @description Comprehensive skills and proficiency levels
 * Organized by category for easy filtering and display
 */

import { FiCode, FiDatabase, FiServer, FiGitBranch } from "react-icons/fi";

export const SKILLS_DATA = [
  // Frontend Skills
  {
    category: "Frontend",
    icon: FiCode,
    skills: [
      {
        name: "React",
        level: 90,
        color: "#61DAFB",
        description:
          "Advanced component architecture, hooks, and state management",
      },
      {
        name: "JavaScript",
        level: 85,
        color: "#F7DF1E",
        description: "ES6+, async programming, and functional concepts",
      },
      {
        name: "Tailwind CSS",
        level: 88,
        color: "#06B6D4",
        description: "Utility-first CSS framework with custom configurations",
      },
      // TODO: Add more frontend skills
    ],
  },

  // Backend Skills
  {
    category: "Backend",
    icon: FiServer,
    skills: [
      {
        name: "Node.js",
        level: 80,
        color: "#339933",
        description: "RESTful APIs, middleware, and server-side logic",
      },
      // TODO: Add more backend skills
    ],
  },

  // Database Skills
  {
    category: "Database",
    icon: FiDatabase,
    skills: [
      {
        name: "MongoDB",
        level: 75,
        color: "#47A248",
        description: "NoSQL database design and aggregation pipelines",
      },
      // TODO: Add more database skills
    ],
  },

  // Tools & DevOps
  {
    category: "Tools",
    icon: FiGitBranch,
    skills: [
      {
        name: "Git",
        level: 85,
        color: "#F05032",
        description: "Version control, branching strategies, and collaboration",
      },
      // TODO: Add more tools
    ],
  },
];

/**
 * Get skills by category
 * @param {string} category - Category name
 * @returns {Array} Filtered skills
 */
export const getSkillsByCategory = (category) => {
  const categoryData = SKILLS_DATA.find((cat) => cat.category === category);
  return categoryData ? categoryData.skills : [];
};

/**
 * Get all skills flattened
 * @returns {Array} All skills
 */
export const getAllSkills = () => {
  return SKILLS_DATA.flatMap((cat) => cat.skills);
};

export default SKILLS_DATA;
