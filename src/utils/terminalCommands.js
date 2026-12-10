import {
  awards,
  certifications,
  education,
  leadership,
  openSource,
  person,
  projects,
  skills,
} from "../data/profile";

/**
 * Terminal commands. All content comes from src/data/profile.js.
 * Each command returns an array of lines; a line is a string or
 * { text, href } for a link, or { text, tone: "accent" | "muted" }.
 */

const heading = (text) => ({ text, tone: "accent" });
const muted = (text) => ({ text, tone: "muted" });
const link = (text, href) => ({ text, href });

const COMMANDS = {
  help: {
    description: "List commands",
    run: () => [
      heading("Commands"),
      ...Object.entries(COMMANDS).map(
        ([name, command]) => `  ${name.padEnd(12)}${command.description}`
      ),
    ],
  },
  whoami: {
    description: "Name and role",
    run: () => [
      heading(person.name),
      `${person.role} · ${person.location}`,
      muted(person.status),
    ],
  },
  opensource: {
    description: "Upstream contributions",
    run: () =>
      openSource.flatMap((entry) => [
        heading(`${entry.name} (${entry.languages.join(", ")})`),
        `  ${entry.result}`,
        ...entry.links.map((item) => link(`  ${item.label}`, item.href)),
        "",
      ]),
  },
  projects: {
    description: "Featured projects",
    run: () =>
      projects.flatMap((project) => [
        heading(`${project.name} – ${project.tagline}`),
        muted(`  ${project.stack.join(", ")}`),
        ...(project.demo ? [link("  Live demo", project.demo)] : []),
        ...(project.paper ? [link("  Paper", project.paper)] : []),
        link("  GitHub", project.code),
        "",
      ]),
  },
  skills: {
    description: "Skills by group",
    run: () =>
      skills.flatMap((row) => [heading(row.group), `  ${row.items.join(", ")}`]),
  },
  education: {
    description: "Degree and CGPA",
    run: () => [
      heading(education.school),
      education.degree,
      muted(`${education.dates} · CGPA ${education.cgpa}`),
    ],
  },
  awards: {
    description: "Awards and leadership",
    run: () => [
      heading(`${leadership.org} – ${leadership.role}`),
      ...leadership.bullets.map((item) => `  ${item}`),
      "",
      heading("Awards"),
      ...awards.map((item) => `  ${item}`),
      "",
      heading("Certifications"),
      ...certifications.map((item) => `  ${item}`),
    ],
  },
  contact: {
    description: "Email and social links",
    run: () => [
      link(person.email, `mailto:${person.email}`),
      link("GitHub", person.github),
      link("LinkedIn", person.linkedin),
      link("X", person.x),
    ],
  },
  resume: {
    description: "Open the resume PDF",
    run: () => [link("Anuj_Bolewar_Resume.pdf", person.resume)],
  },
  "git log": {
    description: "Upstream commits and PRs",
    run: () => [
      heading("Upstream contributions"),
      ...openSource.flatMap((entry) =>
        entry.links.map((item) => link(`  ${entry.name} · ${item.label}`, item.href))
      ),
    ],
  },
  hire: {
    description: "How to hire me",
    run: () => [
      heading("Thanks for asking."),
      person.status,
      link(`Email ${person.email}`, `mailto:${person.email}`),
      link("Resume (PDF)", person.resume),
    ],
  },
  clear: {
    description: "Clear the screen",
    run: () => [],
  },
};

export const CLEAR = "clear";

export const welcome = () => [
  `${person.name} · ${person.role}`,
  muted("Type 'help' to list commands."),
];

export const runCommand = (input) => {
  const name = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!name) return [];
  if (name === "sudo" || name.startsWith("sudo ")) {
    return [muted("Permission denied: this portfolio runs without root. Try 'hire'.")];
  }
  const command = COMMANDS[name];
  if (!command) {
    return [muted(`Command not found: ${name}. Type 'help' to list commands.`)];
  }
  return command.run();
};

export const suggestCommands = (partial) =>
  Object.keys(COMMANDS).filter((name) =>
    name.startsWith(partial.trim().toLowerCase())
  );
