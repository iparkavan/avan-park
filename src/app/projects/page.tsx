import type { Metadata } from "next";

import { ProjectsPage } from "@/components/pages/projects-page";

export const metadata: Metadata = {
  title: "Projects — AvanPark",
  description:
    "Explore AvanPark concepts and products in development across learning, connected devices, and personal finance.",
};

export default function ProjectsRoute() {
  return <ProjectsPage />;
}
