import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["saas-web-app-design"].metaTitle,
  description: servicePages["saas-web-app-design"].metaDescription,
};

export default function SaasWebAppDesignPage() {
  return <ServiceLandingPage service="saas-web-app-design" />;
}
