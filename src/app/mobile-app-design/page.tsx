import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["mobile-app-design"].metaTitle,
  description: servicePages["mobile-app-design"].metaDescription,
};

export default function MobileAppDesignPage() {
  return <ServiceLandingPage service="mobile-app-design" />;
}
