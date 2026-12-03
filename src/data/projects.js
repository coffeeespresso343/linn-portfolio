import { User, User2 } from "lucide-react";

export const projects = [
  {
    id: 1,
    num: "01",
    title: "Urabn Mart",
    description:
      "Type Script E-Commerce website. Fully responsive from mobile through desktop. Implemented user authentication and application features. Worked on frontend interfaces and database integration.",
    tags: [
      "Type Script",
      "React + Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide-React",
    ],
    category: ["web"],
    team: "Solo",
    Icon: User,
    year: "2026",
    featured: true,
    wip: false,
    github: "https://github.com/coffeeespresso343/urban-mart",
    demo: "https://urban-mart-linn.vercel.app/",
  },

  {
    id: 2,
    num: "02",
    title: "Nexora",
    description:
      "A full-stack movie and series discovery app built with React, TMDB, and Appwrite — featuring real authentication, curated browsing, genre filtering, and a search experience backed by live user data.",
    tags: [
      "React + Vite",
      "Tailwind CSS",
      "React Router",
      "TMDB API",
      "Appwrite Cloud",
    ],
    category: ["web", "api"],
    team: "Solo",
    Icon: User2,
    year: "2026",
    featured: true,
    wip: false,
    github: "https://github.com/coffeeespresso343/nexora-movie-app",
    demo: "https://nexoramovieapp.vercel.app/",
  },
  {
    id: 3,
    num: "03",
    title: "Linn Cafe",
    description:
      "A modern, premium, fully responsive coffee shop website built for school project. Fully responsive from mobile through desktop.",
    tags: ["React + Vite", "Tailwind CSS", "Framer Motion", "Lucide-React"],
    category: ["web"],
    team: "Solo",
    Icon: User2,
    year: "2025",
    featured: true,
    wip: false,
    github: "https://github.com/coffeeespresso343/linn-cafe",
    demo: "https://linncafe.vercel.app/",
  },

  {
    id: 4,
    num: "04",
    title: "Linn German",
    description:
      "Designing a structured vocabulary and grammar learning experience. Working with database integration and application architecture",
    tags: ["React + Vite", "Tailwind CSS", "Framer Motion", "Lucide-React"],
    category: ["web"],
    team: "Solo",
    Icon: User2,
    year: "present",
    featured: false,
    wip: true,
    github: "https://github.com/coffeeespresso343/linn-german",
    demo: null,
  },
];

export const filterTabs = [
  { key: "all", label: "All" },
  { key: "web", label: "Web App" },
  { key: "api", label: "API / Backend" },
];
