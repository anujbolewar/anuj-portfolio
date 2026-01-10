/**
 * Portfolio Projects Data
 * @description Centralized project showcase with metadata for filtering and display
 * @author Anuj Kumar
 */

/**
 * @typedef {Object} Project
 * @property {string} id - Unique project identifier
 * @property {string} title - Project name
 * @property {string} slug - URL-friendly identifier
 * @property {string} status - Project completion status
 * @property {string} category - Primary project category
 * @property {string} difficulty - Technical complexity level
 * @property {string} description - Detailed project overview
 * @property {string[]} tech - Technology stack used
 * @property {string[]} highlights - Key achievements and metrics
 * @property {string} github - Repository URL
 * @property {string|null} demo - Live demo URL (if available)
 * @property {number} year - Year of completion
 * @property {boolean} featured - Featured project flag
 */

/**
 * All portfolio projects with comprehensive metadata
 * @type {Project[]}
 */
export const projectsData = [
  {
    id: "cyber-shield",
    title: "Anti-India Campaign Detection",
    slug: "anti-india-campaign-detection",
    status: "Completed",
    category: "Machine Learning",
    difficulty: "Advanced",
    description:
      "Real-time threat detection system processing social media content using advanced NLP. Ensemble ML models achieving 90%+ accuracy with response times under 500ms. Built with scalable microservices architecture for production deployment.",
    tech: [
      "Python",
      "Machine Learning",
      "NLP",
      "FastAPI",
      "Web Scraping",
      "Pandas",
      "scikit-learn",
    ],
    highlights: [
      "90%+ accuracy rate",
      "Real-time processing (<500ms)",
      "Scalable microservices architecture",
      "Custom NLP pipelines",
    ],
    github: "https://github.com/anujbolewar/Cyber_shield_hackathon",
    demo: null,
    year: 2024,
    featured: true,
  },
  {
    id: "help-desk",
    title: "Help Desk Communication Platform",
    slug: "help-desk-platform",
    status: "Completed",
    category: "Full Stack",
    difficulty: "Intermediate",
    description:
      "Full-stack platform facilitating communication between students and mentors with real-time messaging and admin dashboard. Built with MERN stack featuring WebSocket integration for instant notifications and secure JWT authentication.",
    tech: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "WebSockets",
      "JWT",
      "Redux",
    ],
    highlights: [
      "Real-time messaging with WebSockets",
      "Role-based access control",
      "Secure JWT authentication",
      "Investor pitch ready",
    ],
    github: "https://github.com/anujbolewar/Help-Desk",
    demo: null,
    year: 2024,
    featured: true,
  },
  {
    id: "code-ab",
    title: "CodeAB Editor",
    slug: "code-ab-editor",
    status: "Completed",
    category: "Developer Tools",
    difficulty: "Advanced",
    description:
      "Browser-based IDE with intelligent syntax highlighting, autocomplete, and collaborative editing features. Type-safe architecture built with TypeScript ensuring reliability and maintainability with Docker containerization.",
    tech: [
      "TypeScript",
      "JavaScript",
      "Docker",
      "ML",
      "Monaco Editor",
      "Node.js",
    ],
    highlights: [
      "Type-safe architecture",
      "Fast performance optimizations",
      "Multi-language support",
      "Collaborative real-time editing",
    ],
    github: "https://github.com/anujbolewar/Code_AB",
    demo: null,
    year: 2023,
    featured: true,
  },
  {
    id: "phyphone",
    title: "PhyPhone Dashboard",
    slug: "phyphone-dashboard",
    status: "Completed",
    category: "Frontend",
    difficulty: "Intermediate",
    description:
      "Premium mobile-first dashboard for PhyPhone sensor data visualization with glassmorphism design and real-time updates. Touch-optimized interface with smooth animations and responsive layouts.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Chart.js"],
    highlights: [
      "Mobile-first design approach",
      "Modern glassmorphism UI",
      "Real-time sensor monitoring",
      "Touch-optimized interactions",
    ],
    github: "https://github.com/anujbolewar/phyphone-dashboard",
    demo: null,
    year: 2023,
    featured: false,
  },
  {
    id: "keylogger",
    title: "KeyLogger (Educational)",
    slug: "keylogger-educational",
    status: "Completed",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    description:
      "Educational cybersecurity tool demonstrating keylogging, file transfer, and remote shell capabilities for security research. Cross-platform implementation showcasing security vulnerabilities for ethical hacking education.",
    tech: [
      "Python",
      "Cybersecurity",
      "Reverse Shell",
      "Socket Programming",
      "OS Libraries",
    ],
    highlights: [
      "Cross-platform compatibility",
      "Remote shell capabilities",
      "Educational purpose only",
      "Security research tool",
    ],
    github: "https://github.com/anujbolewar/KeyLogger",
    demo: null,
    year: 2023,
    featured: false,
  },
];

/**
 * Get unique categories from all projects
 * @returns {string[]} Array of unique category names
 */
export const getCategories = () => {
  return [...new Set(projectsData.map((project) => project.category))].sort();
};

/**
 * Get unique technologies from all projects
 * @returns {string[]} Array of unique technology names
 */
export const getTechnologies = () => {
  const allTech = projectsData.flatMap((project) => project.tech);
  return [...new Set(allTech)].sort();
};

/**
 * Filter projects by category
 * @param {string} category - Category to filter by
 * @returns {Project[]} Filtered projects
 */
export const getProjectsByCategory = (category) => {
  return projectsData.filter((project) => project.category === category);
};

/**
 * Filter projects by technology
 * @param {string} tech - Technology to filter by
 * @returns {Project[]} Filtered projects
 */
export const getProjectsByTech = (tech) => {
  return projectsData.filter((project) => project.tech.includes(tech));
};

/**
 * Get featured projects only
 * @returns {Project[]} Featured projects
 */
export const getFeaturedProjects = () => {
  return projectsData.filter((project) => project.featured);
};

/**
 * Get projects sorted by year (newest first)
 * @returns {Project[]} Sorted projects
 */
export const getProjectsByYear = () => {
  return [...projectsData].sort((a, b) => b.year - a.year);
};

/**
 * Get project by slug
 * @param {string} slug - Project slug identifier
 * @returns {Project|undefined} Project data or undefined
 */
export const getProjectBySlug = (slug) => {
  return projectsData.find((project) => project.slug === slug);
};

/**
 * Project statistics
 */
export const projectStats = {
  total: projectsData.length,
  featured: projectsData.filter((p) => p.featured).length,
  completed: projectsData.filter((p) => p.status === "Completed").length,
  categories: getCategories().length,
  technologies: getTechnologies().length,
};
