"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { ContactModalTrigger } from "@/components/contact/contact-modal";
export const serviceGroups = [
  {
    title: "UI/UX Design & Development",
    services: [
      // {
      //   title: "UX Research & Design Audits",
      //   description: "Find the friction in an existing experience.",
      // },
      {
        title: "Website Design & Development",
        description: "Make your offer clear and easy to use.",
        href: "/website-design-development",
      },
      {
        title: "Mobile App Design",
        description: "Shape useful journeys for smaller screens.",
        href: "/mobile-app-design",
      },
      {
        title: "SaaS & Web App Design",
        description: "Bring clarity to complex product workflows.",
        href: "/saas-web-app-design",
      },
      {
        title: "eCommerce & Shopify Websites",
        description: "Help people discover and choose products.",
        href: "/ecommerce-shopify-websites",
      },
      {
        title: "Interior Design",
        description:
          "Create thoughtful spaces that balance aesthetics and functionality.",
        href: "/interior-design",
      },
    ],
  },
  // {
  //   title: "Branding & Marketing",
  //   services: [
  //     {
  //       title: "Brand Strategy & Identity",
  //       description: "Define a distinct direction for your brand.",
  //     },
  //     {
  //       title: "Graphic Design",
  //       description: "Keep the details consistent wherever you appear.",
  //     },
  //     {
  //       title: "Video Production & Motion Graphics",
  //       description: "Explain ideas through movement and film.",
  //     },
  //     {
  //       title: "Social Media Marketing",
  //       description: "Create content for ongoing conversations.",
  //     },
  //     {
  //       title: "SEO & AI Search Optimisation",
  //       description: "Make useful content easier to find.",
  //     },
  //   ],
  // },
  {
    title: "AI & Emerging Technologies",
    services: [
      {
        title: "AI & Machine Learning Solutions",
        description:
          "Build intelligent solutions that turn data into insights and simplify complex challenges.",
        href: "/ai-machine-learning-solutions",
      },
      {
        title: "SEO & AI Search Optimisation",
        description: "Make useful content easier to find.",
        href: "/seo-ai-search-optimisation",
      },
    ],
  },
];

export function SiteNavigationMainMenu() {
  const [value, setValue] = useState<string | null>(null);
  const closeMenu = () => setValue(null);

  return (
    <NavigationMenu
      value={value}
      onValueChange={setValue}
      align="center"
      className="relative z-50 hidden flex-1 justify-center md:flex"
    >
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/#home">Home</Link>}
            onClick={closeMenu}
          />
        </NavigationMenuItem>
        {/* <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/projects">Projects</Link>}
            onClick={closeMenu}
          />
        </NavigationMenuItem> */}
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/work">Work</Link>}
            onClick={closeMenu}
          />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent hover:bg-muted/70 data-popup-open:bg-muted/70">
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-[min(94vw,1180px)] overflow-hidden p-0">
            <div className="grid md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_18rem]">
              {serviceGroups.map((group) => (
                <section
                  key={group.title}
                  className="border-b border-border p-6 md:p-7 lg:border-r lg:border-b-0"
                >
                  <Link
                    href="/#capabilities"
                    onClick={closeMenu}
                    className="group mb-5 inline-flex items-center gap-2 text-base font-medium tracking-tight text-foreground"
                  >
                    {group.title}
                    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <ul className="space-y-3.5">
                    {group.services.map((service) => (
                      <li key={service.title}>
                        <Link
                          href={service.href}
                          onClick={closeMenu}
                          className="group block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span className="block text-sm font-medium leading-5 text-primary transition-colors group-hover:text-primary/75">
                            {service.title}
                          </span>
                          <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                            {service.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <aside className="flex flex-col bg-muted/35 p-6 md:col-span-2 md:flex-row md:gap-6 lg:col-span-1 lg:flex-col lg:gap-0 lg:p-6">
                <Link
                  href="/projects"
                  onClick={closeMenu}
                  className="relative block aspect-[1.65] w-full shrink-0 overflow-hidden rounded-md bg-muted md:max-w-[45%] lg:aspect-[1.65] lg:max-w-none"
                >
                  <Image
                    src="/imges/avanpark-finance.png"
                    alt="AvanPark  Finance product design concept"
                    fill
                    sizes="(max-width: 1024px) 40vw, 288px"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
                <div className="pt-4 md:pt-1 lg:pt-5">
                  <h3 className="text-lg font-medium tracking-tight">
                    Learnify
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Explore the digital product design case study.
                  </p>
                  <Link
                    href="/projects"
                    onClick={closeMenu}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/75"
                  >
                    View project
                    <ChevronRight className="size-4" />
                  </Link>
                </div>
              </aside>

              <div className="border-t border-border px-6 py-4 md:col-span-2 lg:col-span-3">
                <ContactModalTrigger className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/75">
                  Talk about your project
                  <ArrowRight className="size-4" />
                </ContactModalTrigger>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/about">About</Link>}
            onClick={closeMenu}
          />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={<Link href="/careers">Careers</Link>}
            onClick={closeMenu}
          />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
