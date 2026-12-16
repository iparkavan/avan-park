export type Project = {
  slug: string;
  number: string;
  title: string;
  status: string;
  category: string;
  description: string;
  focus?: string;
  preview: string;
  imageAlt: string;
  technologies?: string[];
  github?: string;
  live?: string;
  stats?: {
    stars: number;
    forks: number;
    views: number;
  };
};

export const projects: Project[] = [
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
  {
    slug: "e-commerce-platform",
    number: "04",
    title: "E-Commerce Platform",
    status: "Live application",
    category: "Commerce / Full-stack",
    description:
      "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, inventory management, and admin dashboard.",
    preview:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=720&fit=crop",
    imageAlt: "Online shopping experience with a customer choosing a product",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Razorpay",
      "JWT",
      "Tailwind CSS",
    ],
    github: "https://github.com/iparkavan/zencart",
    live: "https://zencart-sand.vercel.app/",
    stats: {
      stars: 124,
      forks: 45,
      views: 2300,
    },
  },
  {
    slug: "learning-management-system",
    number: "05",
    title: "Learning Management System (LMS)",
    status: "Live application",
    category: "EdTech / Learning Management",
    description:
      "A learning platform for structured courses, learner progress, and interactive digital education experiences.",
    preview:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=720&fit=crop",
    imageAlt: "Analytics dashboard for an online learning platform",
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "Express.js",
      "Razorpay",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    github: "https://github.com/iparkavan/maxskill.ai",
    live: "https://maxskill-ai.vercel.app/",
    stats: {
      stars: 89,
      forks: 32,
      views: 1850,
    },
  },
  {
    slug: "chat-application",
    number: "06",
    title: "Chat Application",
    status: "Live application",
    category: "AI / Real-time messaging",
    description:
      "Modern chat application with AI integration, real-time messaging, and smart conversation features using OpenAI API.",
    preview:
      "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=1200&h=720&fit=crop",
    imageAlt: "Chat interface representing a real-time messaging application",
    technologies: [
      "React",
      "Node.js",
      "OpenAI API",
      "Socket.io",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    github: "https://github.com/iparkavan/chat-app-client",
    live: "https://chat-app-client-rose.vercel.app/login",
    stats: {
      stars: 156,
      forks: 62,
      views: 3100,
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
