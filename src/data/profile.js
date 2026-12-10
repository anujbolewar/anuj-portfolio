/**
 * Single source of truth for all site content.
 * Components read from here; do not hard-code personal text in JSX.
 * Every fact below comes from public/Anuj_Bolewar_Resume.pdf.
 */

const LINKS = {
  kernelCommit:
    "https://github.com/torvalds/linux/commit/6802ad4b6b267dda02209b5811edac7825c8a5f6",
  cve: "https://www.cve.org/CVERecord?id=CVE-2026-99510",
  virtioPatch:
    "https://patch.msgid.link/20260802-virtio-gpu-reclaim-vbufs-v2-1-5767fb860691@gmail.com",
  vllmPr: "https://github.com/vllm-project/vllm/pull/50867",
  openclaw: "https://github.com/openclaw/openclaw/pull",
  allPrs: "https://github.com/pulls?q=author%3Aanujbolewar+is%3Apr",
  fitquestDemo: "https://app.16.176.89.134.nip.io",
  fitquestPaper: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7233140",
  fitquestCode: "https://github.com/anujbolewar/Fit-quest",
  katalystDemo: "https://16.176.89.134.nip.io",
  katalystCode: "https://github.com/anujbolewar/katalyst",
  secondBrainPaper:
    "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7231823",
  secondBrainCode: "https://github.com/anujbolewar/AB-s_Second_Brain",
  deepLens: "https://github.com/anujbolewar/DeepLens-Research",
};

export const person = {
  name: "Anuj Bolewar",
  role: "Backend & AI engineer",
  location: "Nagpur, India",
  email: "bolewara@gmail.com",
  github: "https://github.com/anujbolewar",
  linkedin: "https://www.linkedin.com/in/anujbolewar",
  x: "https://x.com/Anuj_11_11",
  resume: "/Anuj_Bolewar_Resume.pdf",
  photo: "/profile.webp",
  status:
    "Graduating May 2027 · open to AI agent, backend and cloud roles, incl. remote",
};

export const site = {
  url: "https://bolewara.netlify.app/",
  footer: "Built with React, Vite and Tailwind",
};

export const nav = [
  { id: "open-source", label: "Work" },
  { id: "open-source", label: "Open source" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  eyebrow: `${person.role} · ${person.location}`,
  headline: "I fix the infrastructure AI runs on.",
  sub: "Linux kernel, vLLM and OpenClaw contributor. I build agent platforms and backends that ship to production on AWS.",
  chips: [
    { label: "Linux kernel · CVE-2026-99510", href: LINKS.cve },
    { label: "vLLM · PR merged", href: LINKS.vllmPr },
    { label: "HackNagpur 2.0 · Winner", href: "#about-leadership" },
  ],
  primaryCta: { label: "See my work", target: "open-source" },
  secondaryCta: { label: "Download resume", href: person.resume },
};

export const highlights = [
  {
    value: "1 CVE",
    label: "Linux kernel use-after-free fix",
    href: LINKS.cve,
  },
  { value: "5+", label: "Merged upstream PRs", href: LINKS.allPrs },
  {
    value: "~13k req/s",
    label: "FitQuest load test",
    href: LINKS.fitquestCode,
  },
  {
    value: "Top 50",
    label: "Capgemini AgentifAI",
    href: LINKS.katalystCode,
  },
];

export const openSource = [
  {
    id: "linux-kernel",
    name: "Linux kernel",
    languages: ["C"],
    problem:
      "A 2014-era use-after-free in the HackRF USB driver's error path freed URBs twice.",
    work: "Fixed the error path. Also wrote a drm/virtio patch that reclaims pending buffers before teardown, fixing a syzbot warning (submitted, v2).",
    result:
      "Merged into mainline, backported to 7 stable branches and assigned CVE-2026-99510 (CVSS 7.0, High).",
    links: [
      { label: "Commit", href: LINKS.kernelCommit },
      { label: "CVE-2026-99510", href: LINKS.cve },
      { label: "virtio-gpu patch v2", href: LINKS.virtioPatch },
    ],
  },
  {
    id: "vllm",
    name: "vLLM",
    languages: ["Python", "PyTorch"],
    problem:
      "The RMSNorm fusion pass sized weightless norms from the model hidden size (5376 vs a 72-wide vision norm), which broke tensor-parallel runs.",
    work: "Fixed the sizing and added a regression test.",
    result: "PR #50867, merged Aug 2026.",
    links: [{ label: "PR #50867", href: LINKS.vllmPr }],
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    languages: ["TypeScript"],
    problem:
      "Cron edits turned one-shot triggers into repeating ones, agents retried unrecoverable replay errors, and the sanitiser deleted tool markers inside code blocks.",
    work: "Fixed all three, with an E2E test that restarts a real Gateway.",
    result: "PRs #120226, #116987 and #116971, all merged.",
    links: [
      { label: "PR #120226", href: `${LINKS.openclaw}/120226` },
      { label: "PR #116987", href: `${LINKS.openclaw}/116987` },
      { label: "PR #116971", href: `${LINKS.openclaw}/116971` },
    ],
  },
];

export const moreContributions = {
  label: "See all contributions on GitHub",
  href: LINKS.allPrs,
};

export const projects = [
  {
    id: "fitquest",
    name: "FitQuest",
    tagline: "Gamified running app",
    stack: ["Kotlin", "FastAPI", "MongoDB", "AWS"],
    bullets: [
      "Runners claim map territory stored as H3 hexagonal cells.",
      "JWT, bcrypt and rate limiting; load-tested at ~13,000 req/s with no high or medium OWASP ZAP alerts.",
      "On AWS EC2 Graviton with automatic HTTPS; co-authored paper.",
    ],
    demo: LINKS.fitquestDemo,
    paper: LINKS.fitquestPaper,
    code: LINKS.fitquestCode,
  },
  {
    id: "katalyst",
    name: "katalyst",
    tagline: "AI agent platform",
    stack: ["Python", "Node.js", "Next.js", "AWS Bedrock", "LiteLLM"],
    bullets: [
      "Turns one goal into a ranked task plan run by specialised agents in parallel.",
      "Claude and Nova on Bedrock with cost-aware routing and fallback.",
      "JWT login, daily quotas, IAM roles, SSM deploys, SSH disabled. Capgemini AgentifAI Top 50.",
    ],
    demo: LINKS.katalystDemo,
    code: LINKS.katalystCode,
  },
  {
    id: "secondbrain",
    name: "SecondBrain",
    tagline: "MCP knowledge layer for AI tools",
    stack: ["Python", "MCP", "Ollama", "ChromaDB"],
    bullets: [
      "Private searchable memory of 500+ notes for Claude Desktop, with ~150 ms retrieval. Self-hosted and local.",
      "Every answer cites its source chunk; SHA-256 incremental re-indexing.",
      "Evaluated with Precision@k, Recall@k, MRR and NDCG.",
    ],
    paper: LINKS.secondBrainPaper,
    code: LINKS.secondBrainCode,
  },
];

export const otherWork = [
  {
    name: "CodeAB",
    description: "Browser IDE",
    href: "https://github.com/anujbolewar/Code_AB",
  },
  {
    name: "Help Desk",
    description: "Help desk platform (MERN + WebSockets)",
    href: "https://github.com/anujbolewar/Help-Desk",
  },
  {
    name: "Cyber Shield",
    description: "Hackathon NLP project",
    href: "https://github.com/anujbolewar/Cyber_shield_hackathon",
  },
];

export const research = [
  { title: "FitQuest", venue: "SSRN", href: LINKS.fitquestPaper, link: "Paper" },
  {
    title: "SecondBrain",
    venue: "SSRN",
    href: LINKS.secondBrainPaper,
    link: "Paper",
  },
  {
    title: "DeepLens",
    venue: "IEEE",
    href: LINKS.deepLens,
    link: "Repository",
  },
];

export const leadership = {
  org: "ACM Student Chapter, YCCE",
  role: "Tech Lead",
  bullets: [
    "Co-organised an inter-department hackathon with a team of 20.",
    "Ran a Docker workshop.",
  ],
};

export const awards = [
  "HackNagpur 2.0 Winner",
  "Capgemini AgentifAI Top 50",
  "ET Genathon Top 1%",
  "Central India Hackathon 3.0 Top 10",
  "300+ DSA problems solved",
];

export const certifications = [
  "DeepLearning.AI Supervised ML and Advanced Learning Algorithms (2025)",
  "AWS Cloud Practitioner Essentials",
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C", "TypeScript", "JavaScript", "Kotlin", "Java", "SQL"],
  },
  {
    group: "Backend & Cloud",
    items: [
      "FastAPI",
      "Node.js",
      "REST APIs",
      "MongoDB",
      "SQLite",
      "JWT",
      "AWS EC2/IAM/SSM/Bedrock",
      "Docker",
      "Linux",
      "Git",
    ],
  },
  {
    group: "AI/ML",
    items: [
      "vLLM",
      "RAG",
      "MCP",
      "Ollama",
      "ChromaDB",
      "LiteLLM",
      "agentic workflows",
      "retrieval evaluation",
    ],
  },
  {
    group: "Core CS",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
      "System Design",
    ],
  },
];

export const education = {
  school: "YCCE Nagpur",
  degree: "B.Tech Computer Science (AI/ML), Minor: IoT",
  dates: "Aug 2023 – May 2027",
  cgpa: "7.9/10",
};

export const about = [
  "I'm looking for AI agent, backend and cloud roles, and I'm open to remote. I graduate in May 2027.",
  "I ship to production, test against regressions and explain my work clearly.",
  `${education.degree} at ${education.school}, ${education.dates}. CGPA ${education.cgpa}.`,
];

export const contact = {
  headline: "Let's build something.",
  cta: "Email me",
};

const profile = {
  person,
  site,
  nav,
  hero,
  highlights,
  openSource,
  moreContributions,
  projects,
  otherWork,
  research,
  leadership,
  awards,
  certifications,
  skills,
  education,
  about,
  contact,
};

export default profile;
