"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useState } from "react";

import { ThemeToggle } from "@/components/site/theme-toggle";
import { SiteNavigationMainMenu } from "./navigation-main-menu";
import { Logo } from "@/common/logo";
import AvanParkNameLogo from "@/common/avanpark-name";
import { useTheme } from "next-themes";

export function SiteHeader() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHomePage = pathname === "/";
  const { theme } = useTheme();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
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
      className={`z-30 border-b text-foreground transition-[background-color,border-color] duration-300 ${
        isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"
      } ${
        isScrolled
          ? "border-border/80 bg-background"
          : isHomePage
            ? "border-transparent bg-background"
            : "border-border/80 bg-background"
      }`}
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
          className="flex items-center gap-3"
        >
          {/* <motion.span
            whileHover={
              shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }
            }
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
            className="flex size-9 items-center justify-center rounded-md bg-primary text-xs font-semibold tracking-tight text-primary-foreground"
          >
            AP
          </motion.span> */}
          <Logo width={10} height={12} className="h-10 w-auto md:h-12" />
          <motion.span
            whileHover={shouldReduceMotion ? undefined : { x: 2 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="text-base text-xl font-semibold tracking-tight"
          >
            <AvanParkNameLogo theme={theme} />
          </motion.span>
        </Link>

        <SiteNavigationMainMenu />

        <div className="flex items-center gap-3">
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
            className="relative"
          >
            <Link
              href="/contact"
              className="group relative block overflow-hidden bg-primary rounded-lg px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85"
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
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
