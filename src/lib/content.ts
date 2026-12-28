// All site copy lives here so the page and the resume stay in sync.
// No phone number anywhere: the owner asked for none on the site or resume.

import resumeAsset from "@/assets/Revanth-Mandala-Resume.pdf.asset.json";
import portraitAsset from "@/assets/revanth-mandala-portrait.jpg.asset.json";

export const profile = {
  name: "Revanth Reddy Mandala",
  firstNames: "Revanth Reddy",
  lastName: "Mandala",
  title: "Full Stack Engineer",
  headline: "I build fast, accessible web applications and modernize legacy systems.",
  email: "revanth.mandala12@gmail.com",
  linkedin: { label: "linkedin.com/in/revanth-mandala-78881120a", href: "https://www.linkedin.com/in/revanth-mandala-78881120a" },
  github: { label: "github.com/Revanth3113", href: "https://github.com/Revanth3113" },
  location: "Newark, DE",
  // Revanth's own resume with the phone number removed; null shows the button as unavailable.
  resumeHref: resumeAsset.url as string | null,
  resumeFilename: "Revanth-Mandala-Resume.pdf",
  // Pre-cropped to the 4:5 frame of the opening section; null shows the initials placeholder.
  photoUrl: portraitAsset.url as string | null,
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  bio: [
    "I'm a Full Stack Engineer at The Institutes with 8+ years of experience building digital products that are as powerful behind the scenes as they are intuitive to use.",
    "I love transforming complex ideas into elegant, scalable solutions, whether it's architecting modern applications, crafting seamless user experiences, or breathing new life into legacy platforms.",
    "My approach blends thoughtful design, clean code, and modern engineering practices. I thrive on collaboration, enjoy tackling challenging problems, and stay curious about emerging technologies that push what's possible on the web.",
  ],
  focus: ["React and Node.js development", "UI/UX design", "Legacy modernization", "Accessibility"],
  education: [
    {
      degree: "Master of Engineering in Computer Software Engineering",
      school: "Fairfield University",
      years: "2017 – 2019",
    },
    {
      degree: "Bachelor's in Mechanical Engineering",
      school: "Kakatiya University, Telangana, India",
      years: "2011 – 2015",
    },
  ],
} as const;

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  tags: readonly string[];
};

export const experience: readonly ExperienceEntry[] = [
  {
    id: "the-institutes",
    role: "Full Stack Engineer",
    company: "The Institutes",
    period: "May 2026 – Present",
    summary:
      "Migrating legacy PHP and PL/SQL applications to React, Node.js, Express.js, Oracle and MySQL, with architectural changes that make the application standalone.",
    tags: ["React", "Node.js", "Express.js", "Oracle", "MySQL", "PHP", "PL/SQL"],
  },
  {
    id: "bny-pershing",
    role: "Senior Full Stack Web Developer",
    company: "BNY Pershing",
    period: "Jul 2024 – Mar 2026",
    summary:
      "Led an Angular 16 migration, built a React funds transfer app, and delivered Node.js and Spring Boot APIs with Kafka.",
    tags: ["Angular 16", "React", "Node.js", "Spring Boot", "Kafka"],
  },
  {
    id: "homesite",
    role: "Full Stack Web Developer",
    company: "Homesite Insurance",
    period: "Jul 2023 – May 2024",
    summary: "Built insurance quoting and underwriting applications on AWS serverless.",
    tags: ["AWS", "Serverless"],
  },
  {
    id: "nationwide",
    role: "Full Stack Web Developer",
    company: "Nationwide Insurance",
    period: "Sep 2021 – Apr 2023",
    summary: "Built claims and policy applications with .NET Core and Node.js APIs.",
    tags: [".NET Core", "Node.js", "REST APIs"],
  },
  {
    id: "sentaca",
    role: "Full Stack Web Developer",
    company: "Sentaca",
    period: "Nov 2020 – Aug 2021",
    summary: "Built telecom analytics interfaces.",
    tags: ["Analytics", "Telecom"],
  },
  {
    id: "rwj",
    role: "Full Stack Web Developer",
    company: "RWJ Barnabas Health",
    period: "Sep 2019 – Oct 2020",
    summary: "Built accessible healthcare dashboards and APIs.",
    tags: ["Accessibility", "Dashboards", "APIs"],
  },
];

export const skills = [
  { group: "Front end", items: ["React", "TypeScript", "JavaScript", "Angular", "Redux", "Next.js"] },
  {
    group: "Back end",
    items: ["Node.js", "Express.js", "Spring Boot", ".NET Core", "PHP", "REST APIs", "Kafka"],
  },
  { group: "Databases", items: ["Oracle", "PL/SQL", "PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Cloud and DevOps", items: ["AWS", "GCP", "Docker", "Jenkins", "GitLab CI"] },
  {
    group: "Specialties",
    items: ["Legacy migration", "Headless CMS (Drupal)", "WCAG 2.1 AA", "UI design"],
  },
] as const;

export const projects = [
  {
    id: "legacy-modernization",
    title: "Legacy application modernization",
    client: "The Institutes",
    problem:
      "Business applications ran on legacy PHP and PL/SQL and depended on surrounding systems, which made them slow to load and hard to change.",
    approach:
      "Moved the applications to a React and Node.js architecture, with architectural changes that let the application run standalone.",
    technology: ["React", "Node.js", "Express.js", "Oracle", "MySQL"],
    outcomes: ["40% shorter load time", "25% higher user retention", "Better user satisfaction"],
  },
  {
    id: "funds-transfer",
    title: "Internal funds transfer app",
    client: "BNY Pershing",
    problem:
      "An internal funds transfer workflow needed to handle high-volume financial transactions without unpredictable interface state.",
    approach:
      "Built a React and Redux single-page application on a headless CMS architecture, keeping state changes explicit and predictable.",
    technology: ["React", "Redux", "Headless CMS", "Single-page application"],
    outcomes: [
      "Supports high-volume financial transactions",
      "Predictable state management",
    ],
  },
] as const;

export const services = [
  {
    id: "web",
    title: "Web application development",
    description: "Responsive, full stack applications.",
  },
  {
    id: "design",
    title: "UI/UX design",
    description: "User flows, wireframes, prototypes and interfaces.",
  },
  {
    id: "migration",
    title: "Legacy-to-modern migration",
    description: "Moving applications or individual features to current technology.",
  },
  {
    id: "api",
    title: "API development and management",
    description: "Design, build, document and maintain APIs.",
  },
  {
    id: "a11y",
    title: "Accessibility audits",
    description: "WCAG-based UI reviews with recommended fixes.",
  },
] as const;
