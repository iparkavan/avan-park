import type { Metadata } from "next";

import { WorkPage } from "@/components/pages/work-page";

export const metadata: Metadata = {
  title: "Explore Our Work — AvanPark",
  description:
    "Explore AI & Machine Learning solutions, SaaS & web applications, and selected works built by the AvanPark team.",
};

export default function WorkRoute() {
  return <WorkPage />;
}
