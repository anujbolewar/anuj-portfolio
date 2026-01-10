import { PERSONAL_INFO } from "./constants";

/**
 * Interactive Terminal Commands System
 * @description Portfolio terminal with comprehensive command set and personality!
 * author: Anuj Bolewar
 */

/**
 * Random welcome messages for terminal personality
 */
const WELCOME_MESSAGES = [
  `<span class="text-accent">👋 Hey there! Welcome to my terminal.</span>\n\nType <span class="text-arch">'help'</span> to see what I can do, or try <span class="text-arch">'neofetch'</span> for something cool!\n\n<span class="text-muted">Pro tip: I respond to typos with grace 😄</span>`,

  `<span class="text-accent">🚀 Terminal initialized successfully!</span>\n\nReady to explore? Type <span class="text-arch">'help'</span> for available commands.\nFeeling adventurous? Try <span class="text-arch">'neofetch'</span>!\n\n<span class="text-muted">Built with caffeine and React ☕</span>`,

  `<span class="text-accent">💻 Welcome aboard, fellow developer!</span>\n\nNew here? Start with <span class="text-arch">'help'</span> to see all commands.\nWant the full experience? Run <span class="text-arch">'neofetch'</span>!\n\n<span class="text-muted">This terminal has personality (I hope) ✨</span>`,

  `<span class="text-accent">🎉 Terminal v1.0 - Now with 100% more personality!</span>\n\nLost? Type <span class="text-arch">'help'</span> for guidance.\nCurious? Type <span class="text-arch">'neofetch'</span> for a surprise!\n\n<span class="text-muted">No commands were harmed in the making of this terminal</span>`,
];

/**
 * Friendly error messages for unknown commands
 */
const COMMAND_NOT_FOUND_MESSAGES = [
  `<span class="text-yellow-400">🤔 Hmm, I don't know that command...</span>\n\nBut I won't judge! Try <span class="text-arch">'help'</span> to see what I can actually do.`,

  `<span class="text-yellow-400">😅 Oops! That's not a valid command.</span>\n\nNo worries though! Type <span class="text-arch">'help'</span> for a list of my superpowers.`,

  `<span class="text-yellow-400">🔍 Command not found!</span>\n\nEither you're testing me, or you need <span class="text-arch">'help'</span>. (It's probably the latter)`,

  `<span class="text-yellow-400">💡 Nice try, but that's not a command I know.</span>\n\nWant to see what I can do? Type <span class="text-arch">'help'</span>!`,
];

/**
 * Skills organized by category
 */
const SKILLS = {
  languages: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  frameworks: ["React", "Node.js", "Express.js", "FastAPI", "Tailwind CSS"],
  databases: ["MongoDB", "MySQL", "PostgreSQL"],
  ml_ai: ["Machine Learning", "NLP", "scikit-learn", "Pandas", "NumPy"],
  tools: ["Git", "Docker", "Vite", "JWT", "WebSockets", "RESTful APIs"],
  concepts: [
    "Full Stack Development",
    "Microservices",
    "Cybersecurity",
    "Web Scraping",
  ],
};

/**
 * Top projects for terminal display
 */
const TOP_PROJECTS = [
  {
    name: "Anti-India Campaign Detection",
    desc: "ML-powered threat detection with 90%+ accuracy",
    tech: "Python, NLP, FastAPI",
    link: "https://github.com/anujbolewar/Cyber_shield_hackathon",
  },
  {
    name: "Help Desk Platform",
    desc: "Real-time MERN stack communication system",
    tech: "MongoDB, Express, React, Node.js",
    link: "https://github.com/anujbolewar/Help-Desk",
  },
  {
    name: "CodeAB Editor",
    desc: "Browser-based collaborative IDE",
    tech: "TypeScript, Docker, ML",
    link: "https://github.com/anujbolewar/Code_AB",
  },
  {
    name: "PhyPhone Dashboard",
    desc: "Premium sensor visualization dashboard",
    tech: "HTML5, CSS3, JavaScript",
    link: "https://github.com/anujbolewar/phyphone-dashboard",
  },
];

/**
 * Command handlers - each returns formatted output
 */
const commands = {
  help: () => {
    return `
<span class="text-accent">Available Commands:</span>

  <span class="text-arch">help</span>         Show all available commands
  <span class="text-arch">whoami</span>       Display identity and role
  <span class="text-arch">about</span>        Detailed background and bio
  <span class="text-arch">skills</span>       List technical skills by category
  <span class="text-arch">projects</span>     Showcase top projects
  <span class="text-arch">education</span>    Academic background
  <span class="text-arch">experience</span>   Work and internship history
  <span class="text-arch">contact</span>      Get in touch
  <span class="text-arch">social</span>       Social media links
  <span class="text-arch">resume</span>       Download resume
  <span class="text-arch">neofetch</span>     System info (Arch style)
  <span class="text-arch">clear</span>        Clear terminal

<span class="text-muted">Tip: Try 'neofetch' for a surprise! 🐧</span>
`;
  },

  whoami: () => {
    return `
<span class="text-accent">${PERSONAL_INFO.name}</span>
<span class="text-muted">${PERSONAL_INFO.role}</span>

Building intelligent systems with ML, full-stack development, 
and a passion for cybersecurity. Currently pursuing B.Tech 
in CSE (AI/ML) at YCCE Nagpur.

<span class="text-arch">→</span> Type <span class="text-arch">'about'</span> for more details
`;
  },

  about: () => {
    return `
<span class="text-accent">About Me</span>

I'm a software engineer passionate about building scalable, intelligent 
systems that solve real-world problems. My work spans machine learning, 
full-stack web development, and cybersecurity research.

<span class="text-arch">Core Strengths:</span>
• ML/NLP: Real-time threat detection systems with 90%+ accuracy
• Full Stack: MERN applications with WebSocket integration
• DevTools: Browser-based IDEs with collaborative features
• Security: Ethical hacking and vulnerability research

Currently pursuing B.Tech in Computer Science (AI/ML specialization) 
at YCCE Nagpur while building production-ready applications and 
contributing to open-source projects.

<span class="text-muted">Philosophy:</span> Clean code, scalable architecture, and user-first design.
`;
  },

  skills: () => {
    return `
<span class="text-accent">Technical Skills</span>

<span class="text-arch">Languages:</span>
  ${SKILLS.languages.join(" • ")}

<span class="text-arch">Frameworks & Libraries:</span>
  ${SKILLS.frameworks.join(" • ")}

<span class="text-arch">Databases:</span>
  ${SKILLS.databases.join(" • ")}

<span class="text-arch">ML & AI:</span>
  ${SKILLS.ml_ai.join(" • ")}

<span class="text-arch">Tools & Technologies:</span>
  ${SKILLS.tools.join(" • ")}

<span class="text-arch">Core Concepts:</span>
  ${SKILLS.concepts.join(" • ")}
`;
  },

  projects: () => {
    let output = `\n<span class="text-accent">Featured Projects</span>\n\n`;
    TOP_PROJECTS.forEach((project, index) => {
      output += `<span class="text-arch">${index + 1}. ${project.name}</span>
   ${project.desc}
   <span class="text-muted">Tech:</span> ${project.tech}
   <span class="text-muted">Link:</span> <a href="${
     project.link
   }" target="_blank" class="text-accent hover:underline">${project.link}</a>

`;
    });
    output += `<span class="text-muted">View all projects on GitHub: <a href="${PERSONAL_INFO.github}" target="_blank" class="text-accent">${PERSONAL_INFO.github}</a></span>`;
    return output;
  },

  education: () => {
    return `
<span class="text-accent">Education</span>

<span class="text-arch">B.Tech in Computer Science & Engineering</span>
<span class="text-muted">Specialization: Artificial Intelligence & Machine Learning</span>
Yeshwantrao Chavan College of Engineering (YCCE), Nagpur
${PERSONAL_INFO.educationYears} | Currently Pursuing

<span class="text-arch">Focus Areas:</span>
• Machine Learning & Deep Learning
• Natural Language Processing
• Full Stack Web Development
• Cybersecurity & Ethical Hacking
• Data Structures & Algorithms
`;
  },

  experience: () => {
    return `
<span class="text-accent">Experience & Achievements</span>

<span class="text-arch">Key Projects & Contributions:</span>

• <span class="text-arch">Cyber Shield Hackathon</span> - Built ML-powered threat detection
  Achieved 90%+ accuracy in real-time social media analysis

• <span class="text-arch">Help Desk Platform</span> - Investor pitch ready
  Full-stack MERN application with real-time features

• <span class="text-arch">Open Source</span> - Active contributor
  Building developer tools and educational security projects

<span class="text-muted">Looking for internship/collaboration opportunities in:</span>
Full Stack Development | Machine Learning | Cybersecurity
`;
  },

  contact: () => {
    return `
<span class="text-accent">Get In Touch</span>

<span class="text-arch">Email:</span>      <a href="mailto:${PERSONAL_INFO.email}" class="text-accent">${PERSONAL_INFO.email}</a>
<span class="text-arch">Location:</span>   ${PERSONAL_INFO.location}

<span class="text-muted">Or use the contact form on this site!</span>
Type <span class="text-arch">'social'</span> for social media links.
`;
  },

  social: () => {
    return `
<span class="text-accent">Social Links</span>

<span class="text-arch">GitHub:</span>    <a href="${PERSONAL_INFO.github}" target="_blank" class="text-accent hover:underline">${PERSONAL_INFO.github}</a>
<span class="text-arch">LinkedIn:</span>  <a href="${PERSONAL_INFO.linkedin}" target="_blank" class="text-accent hover:underline">${PERSONAL_INFO.linkedin}</a>
<span class="text-arch">Twitter:</span>   <a href="${PERSONAL_INFO.twitter}" target="_blank" class="text-accent hover:underline">${PERSONAL_INFO.twitter}</a>

<span class="text-muted">Let's connect and build something amazing!</span>
`;
  },

  resume: () => {
    return `
<span class="text-accent">Resume</span>

<span class="text-arch">→</span> Download: <a href="${PERSONAL_INFO.resumeLink}" target="_blank" class="text-accent hover:underline">resume.pdf</a>

<span class="text-muted">Note: Resume link is managed in shared constants.</span>
`;
  },

  neofetch: () => {
    return `
<span class="text-arch">                   -\`                    </span><span class="text-accent">${
      PERSONAL_INFO.name
    }</span>
<span class="text-arch">                  .o+\`                   </span>──────────────────────────
<span class="text-arch">                 \`ooo/                   </span><span class="text-arch">OS:</span> Arch Linux btw 🐧
<span class="text-arch">                \`+oooo:                  </span><span class="text-arch">Role:</span> ${
      PERSONAL_INFO.role
    }
<span class="text-arch">               \`+oooooo:                 </span><span class="text-arch">Education:</span> ${
      PERSONAL_INFO.education
    }
<span class="text-arch">               -+oooooo+:                </span><span class="text-arch">Location:</span> ${
      PERSONAL_INFO.location
    }
<span class="text-arch">             \`/:-:++oooo+:               </span><span class="text-arch">Shell:</span> portfolio.sh
<span class="text-arch">            \`/++++/+++++++:              </span><span class="text-arch">Theme:</span> Arch Blue
<span class="text-arch">           \`/++++++++++++++:             </span><span class="text-arch">Uptime:</span> Building amazing projects
<span class="text-arch">          \`/+++ooooooooooooo/\`           </span><span class="text-arch">Packages:</span> React, FastAPI, ML
<span class="text-arch">         ./ooosssso++osssssso+\`          </span><span class="text-arch">Terminal:</span> Interactive Portfolio
<span class="text-arch">        .oossssso-\`\`\`\`/ossssss+\`         </span><span class="text-arch">GitHub:</span> ${PERSONAL_INFO.github.replace(
      "https://github.com/",
      ""
    )}
<span class="text-arch">       -osssssso.      :ssssssso.        </span>
<span class="text-arch">      :osssssss/        osssso+++.       </span><span class="text-muted">Fun fact: I use Arch... in my terminal!</span>
<span class="text-arch">     /ossssssss/        +ssssooo/-       </span>
<span class="text-arch">   \`/ossssso+/:-        -:/+osssso+-     </span>
<span class="text-arch">  \`+sso+:-\`                 \`.-/+oso:    </span>
<span class="text-arch"> \`++:.                           \`-/+/   </span>
<span class="text-arch"> .\`                                 \`/   </span>
`;
  },

  clear: () => {
    return "__CLEAR__"; // Special command to trigger clear in terminal component
  },
};

/**
 * Process terminal command and return output
 * @param {string} input - User input command
 * @returns {string} Formatted command output
 */
export const processCommand = (input) => {
  const trimmedInput = input.trim().toLowerCase();

  if (!trimmedInput) {
    return "";
  }

  if (commands[trimmedInput]) {
    return commands[trimmedInput]();
  }

  // Handle unknown commands with personality
  const randomError =
    COMMAND_NOT_FOUND_MESSAGES[
      Math.floor(Math.random() * COMMAND_NOT_FOUND_MESSAGES.length)
    ];

  return randomError;
};

/**
 * Get all available command names
 * @returns {string[]} Array of command names
 */
export const getAvailableCommands = () => {
  return Object.keys(commands);
};

/**
 * Get command suggestions based on partial input
 * @param {string} partial - Partial command input
 * @returns {string[]} Matching command suggestions
 */
export const getCommandSuggestions = (partial) => {
  const lowerPartial = partial.toLowerCase();
  return Object.keys(commands).filter((cmd) => cmd.startsWith(lowerPartial));
};

/**
 * Welcome message for terminal initialization with personality
 */
export const getWelcomeMessage = () => {
  // Return a random welcome message each time
  const randomWelcome =
    WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)];
  return randomWelcome;
};

/**
 * Export for backward compatibility
 */
export const terminalCommands = Object.keys(commands).map((cmd) => ({
  command: cmd,
  description: commands[cmd]().split("\n")[1]?.trim() || "",
}));
