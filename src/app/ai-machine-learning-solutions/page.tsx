import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["ai-machine-learning-solutions"].metaTitle,
  description: servicePages["ai-machine-learning-solutions"].metaDescription,
};

export default function AiMachineLearningSolutionsPage() {
  return <ServiceLandingPage service="ai-machine-learning-solutions" />;
}
