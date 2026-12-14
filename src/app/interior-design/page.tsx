import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["interior-design"].metaTitle,
  description: servicePages["interior-design"].metaDescription,
};

export default function InteriorDesignPage() {
  return <ServiceLandingPage service="interior-design" />;
}
