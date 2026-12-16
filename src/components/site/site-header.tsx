"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { ContactModalTrigger } from "@/components/contact/contact-modal";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { SiteNavigationMainMenu, serviceGroups } from "./navigation-main-menu";
import { Logo } from "@/common/logo";
import AvanParkNameLogo from "@/common/avanpark-name";

export function SiteHeader() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesExpanded, setIsServicesExpanded] = useState(false);
  const mobileMenuRef = useRef<HTMLElement | null>(null);
  const mobileMenuToggleRef = useRef<HTMLButtonElement | null>(null);
  const isHomePage = pathname === "/";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServicesExpanded(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        mobileMenuRef.current?.contains(target) ||
        mobileMenuToggleRef.current?.contains(target)
      ) {
        return;
      }

      closeMobileMenu();
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`z-30 border-b bg-background/50 text-foreground transition-[background-color,border-color] duration-300 ${
          isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"
        } ${
          isScrolled
            ? "border-border/60"
            : "border-transparent"
        }`}
        style={{
          backdropFilter: "blur(10px) saturate(150%)",
          WebkitBackdropFilter: "blur(10px) saturate(150%)",
        }}
      >
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1, opacity: isScrolled ? 1 : 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.25,
            ease: [0.22, 1, 0.36, 1],
            opacity: { duration: shouldReduceMotion ? 0 : 0.2, delay: 0 },
          }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r from-transparent via-foreground/20 to-transparent"
        />

        <div
          className={`mx-auto flex max-w-7xl items-center justify-between transition-[height,padding] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            shouldReduceMotion ? "duration-0" : "duration-500"
          } ${isScrolled ? "h-14 px-3 md:px-4" : "h-14 px-5 md:h-20 md:px-10"}`}
        >
          <Link
            href="/#home"
            aria-label="AvanPark home"
            className="flex min-w-0 items-center gap-2 sm:gap-3"
          >
            <motion.span
              whileHover={
                shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              <Logo
                width={10}
                height={12}
                className="h-8 w-auto sm:h-9 md:h-12"
              />
            </motion.span>
            <motion.span
              whileHover={shouldReduceMotion ? undefined : { x: 2 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
              <AvanParkNameLogo
                width={180}
                className="w-24 sm:w-32 md:w-[180px]"
              />
            </motion.span>
          </Link>

          <SiteNavigationMainMenu />

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <motion.div
              initial={shouldReduceMotion ? "rest" : "hidden"}
              animate="rest"
              whileHover={shouldReduceMotion ? undefined : "hover"}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              variants={{
                hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 8 },
                rest: {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  y: 0,
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : 0.3,
                  },
                },
                hover: {
                  scale: 1.045,
                  y: -1,
                  transition: { type: "spring", stiffness: 380, damping: 22 },
                },
              }}
              className="relative hidden sm:block"
            >
              <ContactModalTrigger
                className="group relative block overflow-hidden rounded-lg bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85 hover:text-white dark:bg-primary-foreground dark:text-background dark:hover:bg-primary-foreground/90 dark:hover:text-background"
              >
                <span className="relative z-10">Let&apos;s talk</span>
                <motion.span
                  aria-hidden="true"
                  variants={{
                    hidden: { x: "-140%" },
                    rest: { x: "-140%" },
                    hover: {
                      x: "140%",
                      transition: {
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent"
                />
              </ContactModalTrigger>
            </motion.div>
            <button
              type="button"
              ref={mobileMenuToggleRef}
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="site-mobile-navigation"
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "menu"}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, rotate: -45, scale: 0.75 }
                  }
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    rotate: shouldReduceMotion ? 0 : 45,
                    scale: shouldReduceMotion ? 1 : 0.75,
                  }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
                  className="flex"
                >
                  {isMobileMenuOpen ? (
                    <X className="size-4" aria-hidden="true" />
                  ) : (
                    <Menu className="size-4" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence initial={false}>
        {isMobileMenuOpen && (
          <motion.nav
            ref={mobileMenuRef}
            id="site-mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              shouldReduceMotion ? false : { opacity: 0, height: 0, y: -12 }
            }
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{
              opacity: 0,
              height: 0,
              y: shouldReduceMotion ? 0 : -12,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-0 top-14 z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-border/60 bg-background/50 px-5 py-5 shadow-lg md:hidden"
            style={{
              backdropFilter: "blur(10px) saturate(150%)",
              WebkitBackdropFilter: "blur(10px) saturate(150%)",
            }}
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {[
                { label: "Home", href: "/#home" },
                { label: "Projects", href: "/projects" },
                { label: "About", href: "/about" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-muted"
                >
                  {label}
                </Link>
              ))}
              <button
                type="button"
                aria-expanded={isServicesExpanded}
                aria-controls="site-mobile-services"
                onClick={() =>
                  setIsServicesExpanded((isExpanded) => !isExpanded)
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors hover:bg-muted"
              >
                <span>Services</span>
                <motion.span
                  animate={{ rotate: isServicesExpanded ? 180 : 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  className="flex"
                >
                  <ChevronDown className="size-4" aria-hidden="true" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isServicesExpanded && (
                  <motion.div
                    id="site-mobile-services"
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, height: 0, y: -6 }
                    }
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{
                      opacity: 0,
                      height: 0,
                      y: shouldReduceMotion ? 0 : -6,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-3 pb-2 pl-3">
                      {serviceGroups.map((group) => (
                        <section
                          key={group.title}
                          className="grid gap-1 border-b border-border pb-3"
                        >
                          <h3 className="px-3 py-1 text-xs font-semibold text-foreground underline underline-offset-4">
                            {group.title}
                          </h3>
                          {group.services.map((service) => (
                            <Link
                              key={service.title}
                              href={service.href}
                              onClick={closeMobileMenu}
                              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                            >
                              <span className="block text-sm font-medium text-foreground">
                                {service.title}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                                {service.description}
                              </span>
                            </Link>
                          ))}
                        </section>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <Link
                href="/careers"
                onClick={closeMobileMenu}
                className="mt-2 rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                Careers
              </Link>
              <ContactModalTrigger
                onClick={closeMobileMenu}
                className="mt-2 rounded-lg bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 hover:text-white dark:bg-primary-foreground dark:text-background dark:hover:bg-primary-foreground/90 dark:hover:text-background"
              >
                Let&apos;s talk
              </ContactModalTrigger>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
