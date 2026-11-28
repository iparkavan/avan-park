export const projects = [
  {
    slug: "learnify",
    number: "01",
    title: "Learnify",
    status: "Concept / in development",
    category: "EdTech / Learning Management System",
    description:
      "A modern learning platform designed to make education more accessible through structured learning experiences and intelligent tools.",
    focus:
      "Structured learning, course discovery, and useful tools for learners.",
    preview: "/imges/avanpark-learnify.png",
    imageAlt: "Monochrome learning dashboard concept displayed on a device",
  },
  {
    slug: "nilaurah",
    number: "02",
    title: "Nilaurah",
    status: "Concept / in development",
    category: "Smart Wearable Technology",
    description:
      "An exploration of intelligent wearable fragrance technology, combining compact electronics, connected experiences, and personalisation.",
    focus: "Compact connected hardware and a personal fragrance experience.",
    preview: "/imges/avanpark-nilaurah.png",
    imageAlt:
      "Brushed-metal wearable fragrance device and connected interface concept",
  },
  {
    slug: "avanpark-finance",
    number: "03",
    title: "AvanPark Finance",
    status: "Concept / in development",
    category: "FinTech / Personal Finance",
    description:
      "A concept for bringing financial information and investment tracking into one intuitive digital experience.",
    focus: "Personal finance information and investment tracking in one place.",
    preview: "/imges/avanpark-finance.png",
    imageAlt: "Monochrome personal finance dashboard concept on a tablet",
  },
] as const;

export type Project = (typeof projects)[number];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
