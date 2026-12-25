
export type Skill = {
  name: string;
  mark: string;
};

export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  stack: string[];
  live: string;
  github: string;
  visual: "zevro" | "portfolio" | "coffee";
};

// PRIMARY TECHNOLOGIES
export const coreSkills: Skill[] = [
  { name: "React", mark: "⚛" },
  { name: "Node.js", mark: "⬡" },
  { name: "Express.js", mark: "Ex" },
  { name: "MongoDB", mark: "M" },
  { name: "JavaScript", mark: "JS" },
  { name: "TypeScript", mark: "TS" },
];

// ADDITIONAL TECHNOLOGIES
export const additionalSkills: Skill[] = [
  { name: "HTML5", mark: "5" },
  { name: "CSS3", mark: "3" },
  { name: "Tailwind CSS", mark: "≈" },
  { name: "Firebase", mark: "✦" },
  { name: "MySQL", mark: "SQL" },
];

// DEVELOPMENT TOOLS
export const developmentTools: Skill[] = [
  { name: "Git", mark: "⌘" },
  { name: "GitHub", mark: "GH" },
  { name: "VS Code", mark: "<>" },
];

// PROJECTS
export const projects: Project[] = [
  {
    number: "01",
    name: "ZEVRO",
    type: "E-commerce Platform",
    description:
      "A modern e-commerce application featuring Google authentication, product browsing, cart management and wishlist functionality.",
    stack: ["React", "Firebase", "Tailwind CSS"],
    live: "https://zevro-nine.vercel.app/",
    github: "https://github.com/bharathv29/zevro",
    visual: "zevro",
  },
  {
    number: "02",
    name: "Bharath Portfolio",
    type: "Personal Portfolio",
    description:
      "A responsive developer portfolio showcasing my technical skills, development journey and selected projects.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://bharath-portfolio-sepia-five.vercel.app/",
    github: "https://github.com/bharathv29/bharath-portfolio",
    visual: "portfolio",
  },
  {
    number: "03",
    name: "Coffee Rating App",
    type: "Full-stack Practice Project",
    description:
      "A coffee rating application concept focused on sharing ratings and discovering coffee favourites.",
    stack: ["React", "Node.js", "MongoDB"],
    live: "",
    github: "",
    visual: "coffee",
  },
];
export type WorkExperience = {
  id: number;
  company: string;
  role: string;
  period: string;
  status: "Current" | "Completed";
  description: string;
  category: string;
  technologies: string[];
};

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    company: "Datheon",
    role: "Full Stack Development Intern",
    period: "Present",
    status: "Current",
    category: "INTERNSHIP",
    description:
      "Currently gaining practical experience in full-stack development through internship-based work and hands-on software development tasks.",
    technologies: ["Full Stack Development"],
  },
];