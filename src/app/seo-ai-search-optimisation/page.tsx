import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["seo-ai-search-optimisation"].metaTitle,
  description: servicePages["seo-ai-search-optimisation"].metaDescription,
};

export default function SeoAiSearchOptimisationPage() {
  return <ServiceLandingPage service="seo-ai-search-optimisation" />;
}
