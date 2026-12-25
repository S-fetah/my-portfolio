/* Site copy. Project facts live in projects.json. */
import data from "./projects.json" with { type: "json" };

export const PRODUCTION_URL = "https://www.abdelfetah-safiddine.com";

export const PROFILE = {
  name: "Abdelfetah Safiddine",
  firstName: "Abdelfetah",
  lastName: "Safiddine",
  title: "Full-Stack Developer",
  roleLine: "Full-stack developer, backend-focused",
  location: "Médéa, Algeria",
  phone: "+213 659 235 442",
  email: "fettahsafi.6@gmail.com",
};

export const SITE = {
  url: PRODUCTION_URL,
  title: "Abdelfetah Safiddine | Full-Stack Developer, Backend-Focused",
  description:
    "Abdelfetah Safiddine is a full-stack developer in Algeria who builds booking, payment and rental systems with Node.js, TypeScript, PostgreSQL and React.",
  ogImage: "/og/home.png",
};

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/abdelfetah-safiddine-46582b263/",
  github: "https://github.com/S-fetah",
  twitter: "https://x.com/abdelfetah78",
};

export const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

const STATUS = {
  production: "In production",
  live: "Live",
  "live-demo": "Live demo",
  "in-development": "In development",
  "pre-alpha": "Pre-alpha",
  "research-prototype": "Research prototype",
  completed: "Completed",
  built: "Built",
};

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

function formatDate(value) {
  const [year, month] = value.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

function formatPeriod({ start, end }) {
  if (!end) return `${formatDate(start)} to present`;
  return start === end ? formatDate(start) : `${formatDate(start)} to ${formatDate(end)}`;
}

const byTier = (tier) =>
  data.projects
    .filter((project) => project.tier === tier)
    .map((project) => ({
      ...project,
      statusLabel: STATUS[project.status],
      periodLabel: formatPeriod(project.period),
    }));

export const FLAGSHIP_PROJECTS = byTier("flagship").map((project) => ({
  ...project,
  route: `/work/${project.slug}`,
  ogImage: `/og/${project.slug}.png`,
}));
export const SELECTED_PROJECTS = byTier("selected");
export const COMPACT_PROJECTS = byTier("compact");

export const EXPERIENCE = [
  {
    title: "Full-Stack Developer, Fennec Booking",
    period: "Oct 2025 to present",
    summary:
      "Travel platform for web and mobile, built by a multi-developer team. My focus is the backend.",
    points: [
      "Build backend features for travel booking and customer accounts.",
      "Build customer support features.",
      "Work on the web and mobile apps, from new features to releases.",
    ],
    link: { to: "/work/fennec-booking", label: "About my role at Fennec Booking" },
  },
  {
    title: "Freelance and independent products",
    period: "2022 to present",
    summary: "Client websites first, then complete products of my own.",
    points: [
      "Early client work with MongoDB, Express, React and Node.js: a book-printing shop, a library system and a clothing store.",
      "Recent work includes the EasyPharm DZ website, LocaPlus and the AlgeriaDoctors API.",
    ],
  },
  {
    title: "Master's in Systems Engineering and Web Technologies",
    period: "2023 to 2025",
    summary:
      "Yahia Farès University of Médéa. Dissertation on a psychological assessment tool built with language models.",
    points: [],
    link: { to: "/work/saha-mind", label: "Read the Saha Mind case study" },
  },
  {
    title: "Bachelor's in Computer Systems",
    period: "2023",
    summary: "Yahia Farès University of Médéa.",
    points: [],
  },
];

export const SKILLS = [
  {
    area: "Backend",
    items: "Node.js, TypeScript, Express, NestJS, Fastify, ASP.NET Core",
    where: "Fennec Booking, Makseb Travel, AlgeriaDoctors, Foodie, LocaPlus (ASP.NET Core)",
  },
  {
    area: "Data",
    items: "PostgreSQL, Prisma, Entity Framework Core, Redis, MongoDB, Supabase",
    where: "Fennec Booking, LocaPlus, Foodie, Makseb Travel",
  },
  {
    area: "Web and mobile",
    items: "React, Next.js, React Native, Expo, Electron, Tailwind CSS",
    where: "LocaPlus, DZ-AutoImport, Jarvis, Saha Mind, Fennec Booking",
  },
  {
    area: "Applied AI",
    items: "Tool-calling agents, retrieval, LoRA fine-tuning, model evaluation, Python, FastAPI",
    where: "Jarvis, Saha Mind",
  },
  {
    area: "Security and delivery",
    items: "JWT and OAuth, role-based access, Argon2id, Docker, GitHub Actions, Vitest",
    where: "Foodie, Jarvis, LocaPlus",
  },
];
