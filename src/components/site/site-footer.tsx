"use client";

import AvanParkNameLogo from "@/common/avanpark-name";
import AvanParkLogo from "@/common/avanpark-name";
import { Logo } from "@/common/logo";
import { useTheme } from "next-themes";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ContactModalTrigger } from "@/components/contact/contact-modal";

export function SiteFooter() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto_auto] md:gap-16 md:px-10 md:py-18">
        <div>
          <Link href="/#home" className="inline-flex items-center gap-3">
            {/* <span className="flex size-9 items-center justify-center rounded-md bg-primary text-xs font-semibold tracking-tight text-primary-foreground">
              AP
            </span> */}
            <motion.span
              className="shrink-0"
              whileHover={
                shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              <Logo
                width={50}
                height={40}
                className="h-8 w-auto sm:h-10 md:h-12"
              />
            </motion.span>
            <motion.span
              whileHover={shouldReduceMotion ? undefined : { x: 2 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
              <AvanParkNameLogo
                width={250}
                className="w-28 sm:w-36 md:w-[250px]"
              />
            </motion.span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            Technology, thoughtfully built.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid content-start gap-3"
        >
          <Link
            href="/#home"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/projects"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/careers"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Careers
          </Link>
          <ContactModalTrigger
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </ContactModalTrigger>
        </nav>

        <div className="grid content-start gap-3 text-sm text-muted-foreground">
          <p>LinkedIn · profile not configured</p>
          <p>GitHub · profile not configured</p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-muted-foreground md:px-10">
          AvanPark · Technology, thoughtfully built.
        </p>
      </div>
    </footer>
  );
}
