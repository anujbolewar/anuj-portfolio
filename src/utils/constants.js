/**
 * Core personal profile details used across the site.
 * @type {{name: string, title: string, role: string, email: string, location: string, github: string, linkedin: string, twitter: string, resumeLink: string, education: string, educationYears: string, description: string}}
 */
export const PERSONAL_INFO = {
  name: "Anuj Bolewar",
  title: "Software Engineer",
  role: "Software Engineer & Cybersecurity Enthusiast",
  email: "bolewara@gmail.com",
  location: "Nagpur, Maharashtra, India",
  github: "https://github.com/anujbolewar",
  linkedin: "https://www.linkedin.com/in/anujbolewar/",
  twitter: "https://x.com/Anuj_11_11",
  resumeLink:
    "https://drive.google.com/file/d/1iazGZFyJ1cDqopNSDPUMSRI576KGR9zT/view?usp=drive_link",
  education: "B.Tech CSE (AI/ML) at YCCE Nagpur",
  educationYears: "2023-2027",
  description:
    "Building secure, intelligent solutions through full-stack engineering and security-focused machine learning.",
};

/**
 * Centralized social URLs for reuse.
 * @type {{github: string, linkedin: string, twitter: string}}
 */
export const SOCIAL_LINKS = {
  github: "https://github.com/anujbolewar",
  linkedin: "https://www.linkedin.com/in/anujbolewar/",
  twitter: "https://x.com/Anuj_11_11",
};

/**
 * Navigation items for header, footer, and mobile menus.
 * @type {Array<{id: string, label: string, path: string}>}
 */
export const NAVIGATION_ITEMS = [
  { id: "home", label: "Home", path: "#home" },
  { id: "terminal", label: "Terminal", path: "#terminal" },
  { id: "projects", label: "Projects", path: "#projects" },
];

/**
 * Portfolio stats displayed across sections.
 * @type {{problemsSolved: number, githubContributions: number, projectsBuilt: number, technologiesMastered: number}}
 */
export const STATS = {
  problemsSolved: 500,
  githubContributions: 410,
  projectsBuilt: 10,
  technologiesMastered: 3,
};
