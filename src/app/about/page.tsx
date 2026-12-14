import type { Metadata } from "next";

import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About — AvanPark",
  description:
    "Learn how AvanPark brings thoughtful design and modern engineering together to build useful digital experiences.",
};

export default function AboutRoute() {
  return <AboutPage />;
}
