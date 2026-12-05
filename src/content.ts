// Edit this catalog to change the available Skill tags and their display order.
export const skillTags = [
  "Web development",
  "Backend",
  "Databases",
  "Cloud & DevOps",
  "Native apps",
  "AI tooling",
] as const;

export type SkillTag = (typeof skillTags)[number];

// Add languages here, then assign them to projects below. Order controls filters.
export const languageTags = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Swift",
  "Java",
  "Go",
] as const;

export type LanguageTag = (typeof languageTags)[number];

export interface Project {
  id: string;
  name: string;
  summary: string;
  repository: string;
  tags: SkillTag[];
  languages: LanguageTag[];
  visible: boolean;
  featured: boolean;
  education: boolean;
  order: number;
}

export const portfolio = {
  name: "James Teuscher",
  role: "Software engineer & computer science student",
  introduction:
    "I'm James, a software engineer and computer science student. I'm curious, and I learn by building things that interest me or that I feel have potential for good. I care about steadily improving my craft and making useful things.",
  currentWork:
    "I'm turning a personal exercise app into OpenFit, an open-source project that others can contribute to.",
  contacts: {
    email: "mailto:james.teuscher@outlook.com",
    resume:
      "https://mega.nz/file/cJxC2CrD#r9PMHAd4utssUWPVjPUyhGsuXkUcNAIPQq3hOOZXZNA",
    linkedin: "https://www.linkedin.com/in/james-teuscher-871a69316",
    github: "https://github.com/jtoosh",
  },
};

// Set visible to false to hide a repository; featured projects lead the list.
// Lower order values appear first within each featured/additional group.
export const projects: Project[] = [
  {
    id: "exercise-app",
    name: "OpenFit",
    summary:
      "I maintain OpenFit, a free, open-source mobile app for planning workouts with React Native and Expo. It's in early development and already supports saving workout templates on your phone and browsing a searchable exercise catalog.",
    repository: "https://github.com/open-source-fitness/open-fit",
    tags: ["Databases", "Native apps"],
    languages: ["TypeScript"],
    visible: true,
    featured: true,
    education: false,
    order: 1,
  },
  {
    id: "note-of-the-day",
    name: "Note of the Day",
    summary:
      "An experiment in bringing small learning snippets into everyday life, including a native macOS widget scaffold. Built with extensive Codex assistance; my work involved prompting, reviewing, and testing the result.",
    repository: "https://github.com/Jtoosh/note-of-the-day",
    tags: ["Native apps"],
    languages: ["Python", "Swift", "TypeScript"],
    visible: true,
    featured: true,
    education: false,
    order: 2,
  },
  {
    id: "tweeter",
    name: "Tweeter",
    summary:
      "A course-built social application with an AWS backend. My work included backend endpoints, asynchronous feed updates, infrastructure configuration, and debugging request handling.",
    repository: "https://github.com/Jtoosh/byu-cs340",
    tags: ["Backend", "Databases", "Cloud & DevOps"],
    languages: ["TypeScript"],
    visible: true,
    featured: true,
    education: true,
    order: 3,
  },
  {
    id: "network-chess",
    name: "Network Chess",
    summary:
      "A networked Java chess application developed through coursework, with SQL persistence and WebSocket game updates. My notes trace lessons from testing, serialization, shared state, and debugging multiplayer behavior.",
    repository: "https://github.com/Jtoosh/byu-cs240",
    tags: ["Backend", "Databases"],
    languages: ["Java"],
    visible: true,
    featured: false,
    education: true,
    order: 4,
  },
  {
    id: "study-platform",
    name: "Study Platform",
    summary:
      "A course-built study platform that followed a progression from HTML to React, an Express backend, MongoDB, and WebSockets.",
    repository: "https://github.com/Jtoosh/byu-cs260",
    tags: ["Web development", "Backend", "Databases"],
    languages: ["JavaScript"],
    visible: true,
    featured: false,
    education: true,
    order: 5,
  },
  {
    id: "jwt-pizza",
    name: "JWT Pizza",
    summary:
      "A course application used to practice deployment and operations, including automated delivery through AWS, Docker, and monitoring. I also explored cron-based traffic generation to support the monitoring exercises.",
    repository: "https://github.com/Jtoosh/jwt-pizza",
    tags: ["Cloud & DevOps"],
    languages: ["TypeScript"],
    visible: true,
    featured: false,
    education: true,
    order: 6,
  },
  {
    id: "conference-rag",
    name: "Conference RAG",
    summary:
      "A CS 452 project that uses semantic search and retrieval-augmented generation to answer questions about General Conference talks. I added speaker filters across keyword search, semantic search, and generated answers.",
    repository: "https://github.com/Jtoosh/conference-rag",
    tags: ["Web development", "Backend", "Databases", "AI tooling"],
    languages: ["JavaScript", "Python", "TypeScript"],
    visible: true,
    featured: false,
    education: true,
    order: 7,
  },
  {
    id: "baseball-mcp",
    name: "Baseball MCP",
    summary:
      "A web app that answers plain-English questions about MLB batting statistics. A Go server runs read-only queries against a SQLite snapshot. I designed the features, directed coding agents, and tested the results.",
    repository: "https://github.com/Jtoosh/baseball-mcp",
    tags: ["Web development", "Backend", "Databases", "AI tooling"],
    languages: ["Go", "JavaScript"],
    visible: true,
    featured: false,
    education: false,
    order: 8,
  },
  {
    id: "agent-skills",
    name: "Agent Skills",
    summary:
      "A collection of skills I write for coding agents, including grill-you, which keeps answers concise when I ask an agent a series of questions about its implementation.",
    repository: "https://github.com/Jtoosh/agent-skills",
    tags: ["AI tooling"],
    languages: [],
    visible: true,
    featured: false,
    education: false,
    order: 9,
  },
];
