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
  role: "Software engineer",
  location: "Nagpur, India",
  email: "bolewara@gmail.com",
  github: "https://github.com/anujbolewar",
  linkedin: "https://www.linkedin.com/in/anujbolewar",
  x: "https://x.com/Anuj_11_11",
  resume: "/Anuj_Bolewar_Resume.pdf",
  photo: "/profile.webp",
  status:
    "Graduating May 2027 · open to software engineer (SDE) roles, incl. remote",
};

export const site = {
  url: "https://bolewara.netlify.app/",
  // Shown on the page so visitors can see the content is current.
  updated: "December 2026",
  footer: "Built with React, Vite and Tailwind",
};

export const nav = [
  { id: "projects", label: "Projects" },
  { id: "open-source", label: "Open source" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  eyebrow: `${person.role} · ${person.location}`,
  headline: "I build software that ships.",
  sub: "Software engineer who takes products from idea to production: APIs, web apps and AI features. My code is merged into the Linux kernel, vLLM and OpenClaw.",
  chips: [
    { label: "Linux kernel · CVE-2026-99510", href: LINKS.cve },
    { label: "vLLM · PR merged", href: LINKS.vllmPr },
    { label: "HackNagpur 2.0 · Winner", href: "#about-leadership" },
  ],
  now: {
    label: "Lately:",
    phrases: [
      "fixed a use-after-free in the Linux kernel",
      "got an RMSNorm fix merged into vLLM",
      "shipped an AI agent platform on AWS Bedrock",
      "gave Claude Desktop a private memory over MCP",
    ],
  },
  primaryCta: { label: "See my work", target: "projects" },
  secondaryCta: { label: "Download resume", href: person.resume },
  recruiterLink: { label: "Hiring? Read the 30-second version", target: "glance" },
  // Interactive 3D processor beside the headline.
  chip: {
    lidText: "AB-01",
    lidSub: "SOFTWARE ENGINEER",
    labels: {
      lid: "Heat spreader",
      die: "Silicon die",
      substrate: "Substrate",
      balls: "Solder balls",
    },
    explode: "Take it apart",
    assemble: "Put it back",
    caption: "Drag to rotate. Click to take it apart.",
    alt: "An interactive 3D model of a processor chip. It can be rotated and taken apart into its heat spreader, silicon die, substrate and solder balls.",
  },
};

export const highlights = [
  {
    value: "1 CVE",
    label: "Linux kernel use-after-free fix",
    href: LINKS.cve,
    // The linked page itself confirms the claim, so it gets a "Verify on" label.
    verifiable: true,
  },
  { value: "5+", label: "Merged upstream PRs", href: LINKS.allPrs, verifiable: true },
  { value: "2 live apps", label: "Full-stack, deployed on AWS", href: "#projects" },
  { value: "300+", label: "DSA problems solved", href: "#skills" },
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

/** Exploded view of a software stack, bottom layer first. */
export const stack = {
  eyebrow: "Exploded view",
  headline: "Code at every layer.",
  sub: "A modern software stack, taken apart. Scroll to separate the layers, or pick one to see what I've shipped there.",
  workLabel: "My work:",
  layers: [
    {
      id: "hardware",
      name: "Hardware",
      tag: "AWS Graviton",
      detail: "CPUs, GPUs and USB devices such as the HackRF software-defined radio.",
      work: "FitQuest runs on AWS EC2 Graviton (ARM) with automatic HTTPS.",
      links: [{ label: "FitQuest", href: LINKS.fitquestCode }],
    },
    {
      id: "drivers",
      name: "Drivers",
      tag: "CVE-2026-99510",
      detail: "Kernel code that talks to devices: USB, graphics and virtual GPUs.",
      work: "Fixed a 2014-era double free in the HackRF USB driver and wrote a virtio-gpu patch for a syzbot warning.",
      links: [
        { label: "CVE-2026-99510", href: LINKS.cve },
        { label: "virtio-gpu patch v2", href: LINKS.virtioPatch },
      ],
    },
    {
      id: "kernel",
      name: "Linux kernel",
      tag: "mainline + 7 stable",
      detail: "Memory, scheduling and the syscall boundary everything else sits on.",
      work: "The HackRF fix is merged into mainline and backported to 7 stable branches.",
      links: [{ label: "Commit", href: LINKS.kernelCommit }],
    },
    {
      id: "runtime",
      name: "Inference runtime",
      tag: "vLLM #50867",
      detail: "vLLM on PyTorch serves models across GPUs with tensor parallelism.",
      work: "Fixed RMSNorm fusion sizing that broke tensor-parallel runs, with a regression test. Merged Aug 2026.",
      links: [{ label: "PR #50867", href: LINKS.vllmPr }],
    },
    {
      id: "agents",
      name: "Agents & tools",
      tag: "3 PRs · 2 platforms",
      detail: "Agent frameworks, planners and memory layers built on the models.",
      work: "Three merged OpenClaw PRs; built the katalyst agent platform and the SecondBrain MCP memory layer.",
      links: [
        { label: "OpenClaw #120226", href: `${LINKS.openclaw}/120226` },
        { label: "katalyst", href: LINKS.katalystCode },
        { label: "SecondBrain", href: LINKS.secondBrainCode },
      ],
    },
  ],
};

/** Step-through explainer for the kernel fix. Simplified on purpose. */
export const kernelFix = {
  eyebrow: "Inside the fix",
  title: "Anatomy of CVE-2026-99510",
  intro:
    "A simplified walk through the HackRF driver bug. The real diff is in the commit.",
  pointerLabel: "HackRF driver → 4 URB pointers",
  status: {
    alloc: "in use",
    freed: "freed",
    double: "freed 2×",
    fixed: "freed 1×",
  },
  steps: [
    {
      label: "Allocate",
      state: "alloc",
      text: "The driver allocates a set of URBs (USB request blocks) to stream samples from the radio.",
      diagram: "driver holds 4 live URBs",
    },
    {
      label: "Fail",
      state: "freed",
      text: "Setup fails partway. The error path frees the URBs, but the driver still points at them.",
      diagram: "pointers now dangle",
    },
    {
      label: "Free again",
      state: "double",
      text: "A second cleanup path frees the same URBs again. A double free like this can corrupt kernel memory, and this one had been in the driver since 2014.",
      diagram: "same URBs freed twice",
    },
    {
      label: "Fix",
      state: "fixed",
      text: "The fix makes the error path release each URB exactly once. Merged into mainline, backported to 7 stable branches, CVSS 7.0 (High).",
      diagram: "each URB freed exactly once",
    },
  ],
  link: { label: "Read the commit", href: LINKS.kernelCommit },
};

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
      "JWT, bcrypt and rate limiting; load-tested, with no high or medium OWASP ZAP alerts.",
      "On AWS EC2 Graviton with automatic HTTPS; co-authored paper.",
    ],
    demo: LINKS.fitquestDemo,
    paper: LINKS.fitquestPaper,
    code: LINKS.fitquestCode,
    illustration: {
      caption:
        "Illustration: a run claims H3 hex cells as it moves. Tap a cell to claim it yourself.",
      alt: "Animated hex map where a runner's path claims hexagonal cells",
      counterLabel: "cells claimed",
    },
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
    illustration: {
      caption:
        "Illustration: one goal becomes a ranked plan that agents run in parallel, with model fallback.",
      alt: "Animated agent pipeline: a goal becomes three ranked tasks run in parallel",
      goal: "Plan a product launch",
      tasks: ["Research the market", "Draft launch copy", "Review and score"],
      models: ["Claude", "Nova", "Nova"],
      fallback: { task: 2, to: "Claude" },
      status: [
        "waiting for a goal…",
        "ranking tasks…",
        "agents running in parallel…",
        "plan complete",
      ],
    },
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
    illustration: {
      caption:
        "Illustration: a question retrieves cited chunks from local notes.",
      alt: "Animated search: a question retrieves three note chunks and a cited answer",
      query: "What did I note about H3 indexing?",
      searching: "searching 500+ notes…",
      latency: "~150 ms",
      results: [
        { source: "notes/fitquest.md #3", score: 0.91 },
        { source: "notes/geo-indexing.md #1", score: 0.84 },
        { source: "notes/mongodb.md #7", score: 0.62 },
      ],
      answer:
        "Territory is stored as H3 cells, so ownership checks are indexed lookups.",
    },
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
];

export const education = {
  school: "YCCE Nagpur",
  degree: "B.Tech Computer Science (AI/ML), Minor: IoT",
  dates: "Aug 2023 – May 2027",
  cgpa: "7.9/10",
};

/** Names a recruiter will recognise, each backed by a link elsewhere on the page. */
export const trust = {
  groups: [
    { label: "Code merged into", names: ["Linux kernel", "vLLM", "OpenClaw"] },
    {
      label: "Recognised by",
      names: ["Capgemini AgentifAI · Top 50", "ET Genathon · Top 1%", "HackNagpur 2.0 · Winner"],
    },
  ],
  note: "Every claim on this page links to a public source you can check.",
};

/** The 30-second summary for recruiters and hiring managers. */
export const glance = {
  eyebrow: "For recruiters",
  headline: "The 30-second version.",
  facts: [
    {
      label: "Looking for",
      value: "Software engineer (SDE) roles: backend, full-stack and AI products",
    },
    { label: "Available", value: "Graduating May 2027" },
    { label: "Location", value: `${person.location} · open to remote` },
    {
      label: "Education",
      value: `${education.degree}, ${education.school} · CGPA ${education.cgpa}`,
    },
    {
      label: "Strongest in",
      value: "Python, TypeScript, Java, C · FastAPI, Node.js, REST APIs · MongoDB, SQL · AWS, Docker · DSA, OOP, system design",
    },
    {
      label: "Proof",
      value: "Two live full-stack apps, merged PRs in the Linux kernel, vLLM and OpenClaw, 300+ DSA problems solved",
    },
  ],
  resume: "Download resume (PDF)",
  copy: "Copy email",
  copied: "Email copied",
  updated: "Updated",
};

export const about = [
  "I'm looking for software engineer (SDE) roles, building backend, full-stack and AI products, and I'm open to remote. I graduate in May 2027.",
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
  stack,
  kernelFix,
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
  trust,
  glance,
  about,
  contact,
};

export default profile;
