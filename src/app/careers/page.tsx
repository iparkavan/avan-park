import type { Metadata } from "next";

import { CareersPage } from "@/components/pages/careers-page";

export const metadata: Metadata = {
  title: "Careers — AvanPark",
  description:
    "Discover how AvanPark approaches thoughtful work and get in touch about future opportunities.",
};

export default function CareersRoute() {
  return <CareersPage />;
}
