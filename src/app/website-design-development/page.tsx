import type { Metadata } from "next";

import { WebsiteDesignDevelopmentPage } from "@/components/services/website-design-development-page";

export const metadata: Metadata = {
  title: "Website Design & Development — AvanPark",
  description:
    "A collaborative approach to strategy, design, and website development—built around your goals and the people you want to reach.",
  openGraph: {
    title: "Website Design & Development — AvanPark",
    description:
      "Thoughtful websites, shaped together from the first conversation to launch.",
    type: "website",
  },
};

export default function WebsiteDesignDevelopmentRoute() {
  return <WebsiteDesignDevelopmentPage />;
}
