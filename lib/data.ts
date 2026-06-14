export const site = {
  name: "Atharva Sonawane",
  role: "Full Stack Developer",
  location: "Boston, MA — open to relocation",
  email: "atharvaboston10@gmail.com",
  phone: "(857) 370-7531",
  linkedin: "https://linkedin.com/in/atharva-sonawane-25b801227",
  github: "https://github.com/aatharva22",
  medium: "https://medium.com/@atharvaboston10",
  resumeUrl: "/Atharva_Sonawane_Resume.pdf",
  photo: "/atharva.jpg", 
  tagline:
    "Full Stack Developer building scalable web applications and AI-powered tools — React, Next.js, Node.js, FastAPI, PostgreSQL.",
  about:
    "I'm a full stack developer with 2+ years of experience shipping production web applications and integrating LLM-powered workflows. Currently looking for full-time opportunities — open to roles anywhere in the U.S.",
};

export type Project = {
  title: string;
  blurb: string;
  stack: string[];
  highlights: string[];
  href?: string;
  repo?: string;
  repoSecondary?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "Healthcare FHIR API",
    blurb:
      "FHIR R4-compliant patient data API with an AI clinical documentation pipeline that turns free-text physician notes into structured medical records.",
    stack: ["FastAPI", "PostgreSQL", "Docker", "Llama 3.3 70B", "SQLAlchemy", "Pydantic", "JWT"],
    highlights: [
      "23 endpoints across four clinical resources, mirroring production EHR data exchange standards.",
      "LLM pipeline extracts structured FHIR resources from physician notes and persists them to PostgreSQL.",
      "HIPAA-aligned security: JWT auth, role-based access, and middleware-driven audit logging on every PHI interaction.",
    ],
    repo: "https://github.com/aatharva22/healthcare-fhir",
    href: "https://healthcare-fhir.onrender.com/docs#/default"
  },
  {
    title: "SEC 10-K RAG",
    blurb:
      "Hybrid retrieval system that surfaces citation-grounded answers from SEC filings, unifying vectors, full-text indexes, and metadata into a single Postgres store.",
    stack: ["RAG", "pgvector", "Next.js 14", "FastAPI", "PostgreSQL 17", "TypeScript"],
    highlights: [
      "BM25 + pgvector cosine search fused with RRF, hitting sub-5-second query latency.",
      "Consolidated vectors, full-text, and metadata into one Postgres store with HNSW and GIN indexes — eliminated multi-system orchestration.",
      "Next.js 14 chat UI on Vercel with deep-linked citations and built-in latency instrumentation.",
    ],
    repo: "https://github.com/aatharva22/sec-10k-rag",
    href: "https://sec-10k-rag.vercel.app/"
  },
  {
    title: "Kapi Cars",
    blurb:
      "Car rental and leasing marketplace spanning web and mobile, with a Clean Architecture NestJS backend and Stripe-powered transactions.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Native",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Tailwind",
    ],
    highlights: [
      "Built a multi-step prerequisite gate (identity, license, payment verification) across web and mobile, reducing invalid bookings and improving completion rates.",
      "Integrated Stripe with saved-card support and secure checkout across both Next.js web and React Native mobile clients.",
      "Designed RESTful APIs on a NestJS + Prisma + PostgreSQL backend using Clean Architecture across modular feature domains.",
      "Shipped a reusable Tailwind component library to standardize layouts and cut UI inconsistencies.",
    ],
    href: "https://www.kapicars.com",
  },
  {
    title: "Kambaz",
    blurb:
      "Full-stack learning platform inspired by Canvas — secure auth, modular course content, and a reusable REST API powering web and admin flows.",
    stack: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Redux"],
    highlights: [
      "Supported 100+ concurrent users with secure session-based authentication using Next.js and Express.",
      "Powered end-to-end academic workflows across 5+ core modules with reusable REST APIs and a MongoDB-backed data layer.",
      "Improved UI responsiveness and state consistency ~25% with centralized Redux state and component-based React architecture.",
      "Cut API-related bugs and duplicated logic ~30% by standardizing backend routes and reusable service patterns.",
    ],
    repo: "https://github.com/aatharva22/kambaz-next-js",
    repoSecondary: {
      label: "Server",
      href: "https://github.com/aatharva22/kambaz-node-server-app",
    },
  },
  {
    title: "Disaster Relief Drones",
    blurb:
      "Reinforcement learning system that plans drone coverage and emergency routing in disaster zones with no surviving network infrastructure.",
    stack: ["Python", "Reinforcement Learning", "Deep Q-Learning", "A* Search"],
    highlights: [
      "Tackled emergency communication and navigation in disaster-hit areas with no existing network infrastructure.",
      "Designed a drone-based coverage and routing system simulating 2D grid environments from 22×22 to 25×25.",
      "Achieved >99% area coverage by training a tabular Q-learning agent over 20,000 episodes, optimizing drone placement and count.",
      "Enabled emergency path planning by integrating A* search on environmental data for simulated emergency vehicle routing.",
    ],
    repo: "https://github.com/aatharva22/Disaster_relief_drones",
  },
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: "Northeastern University",
    role: "Graduate Teaching Assistant — iOS Mobile App Development",
    location: "Boston, MA",
    period: "Aug 2025 — Dec 2025",
    bullets: [
      "Mentored 100+ students through weekly office hours, resolving challenging concepts in Swift, UIKit, and MVC, and strengthening debugging fundamentals.",
      "Led students end-to-end across 25+ course projects — ideation, technical scoping, implementation, debugging, and final shipment ahead of presentations.",
      "Reviewed 200+ assignments and projects, delivering structured feedback on code quality, testing (XCTest/XCUITest), and documentation to lift overall submission quality and stability.",
    ],
  },
  {
    company: "Rudram Solutions",
    role: "Full Stack Developer",
    location: "Nashik, India",
    period: "Jul 2023 — Jul 2024",
    bullets: [
      "Re-architected e-commerce purchase and browsing workflows with React and Tailwind, achieving ~20% lift in user satisfaction.",
      "Tuned Node.js/Express APIs and MongoDB queries to handle growing transaction volumes — ~$25K+/month throughput, ~15% faster app responsiveness.",
      "Built GitHub Actions CI/CD pipelines with QA coordination, cutting deployment failures ~30% and saving ~$12K+/year in engineering cost.",
    ],
  },
  {
    company: "Precise Vacuum Systems",
    role: "Software Developer",
    location: "Nashik, India",
    period: "Nov 2022 — May 2023",
    bullets: [
      "Engineered a MERN-stack inventory management system to replace ad-hoc tracking, lifting operational efficiency ~30% and reducing fulfillment errors.",
      "Delivered live REST-driven dashboards with operations stakeholders, cutting manual reporting time ~40%.",
      "Authored reusable React + Tailwind component libraries, accelerating feature delivery ~20%.",
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  location: string;
  period: string;
  detail?: string;
};

export const education: Education[] = [
  {
    school: "Northeastern University",
    degree: "M.S. in Computer Science — Khoury College",
    location: "Boston, MA",
    period: "Sep 2024 — May 2026",
  },
  {
    school: "Sinhgad College of Engineering",
    degree: "B.S. in Computer Science",
    location: "Pune, India",
    period: "Aug 2018 — May 2022",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "JavaScript", "TypeScript", "Java", "Swift", "SQL", "HTML5", "CSS3", "C", "C++"],
  "Frameworks & Libraries": [
    "React",
    "Next.js",
    "Angular",
    "Node.js",
    "NestJS",
    "Express",
    "Spring Boot",
    "FastAPI",
    "React Native",
    "Redux",
    "Tailwind CSS",
  ],
  Databases: ["PostgreSQL", "MongoDB", "Firebase", "Redis", "Prisma ORM", "pgvector"],
  "Cloud & DevOps": ["AWS", "Azure (AZ-900)", "Docker", "GitHub Actions", "CI/CD", "REST APIs"],
  "AI & ML": ["LLM Integration", "RAG", "Vector DB", "Prompt Engineering", "AI-assisted Development"],
  Testing: ["Jest", "JUnit", "pytest", "XCTest", "Unit & Integration Testing"],
  Tools: ["Git", "OpenAPI", "GraphQL", "WebSockets", "OAuth / JWT"],
  Methodologies: ["Agile / Scrum", "SDLC", "Microservices", "OOP", "System Design", "Code Review"],
};