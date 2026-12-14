import type { Metadata } from "next";

import { ServiceLandingPage } from "@/components/services/service-landing-page";
import { servicePages } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: servicePages["ecommerce-shopify-websites"].metaTitle,
  description: servicePages["ecommerce-shopify-websites"].metaDescription,
};

export default function EcommerceShopifyWebsitesPage() {
  return <ServiceLandingPage service="ecommerce-shopify-websites" />;
}
