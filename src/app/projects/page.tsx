import type { Metadata } from "next";

import { ProjectsPage } from "@/components/pages/projects-page";

export const metadata: Metadata = {
  title: "Projects — AvanPark",
  description:
    "Explore AvanPark live applications and concepts in development across commerce, learning, connected devices, AI, and personal finance.",
};

export default function ProjectsRoute() {
  return <ProjectsPage />;
}
