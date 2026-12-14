"use client";

import AvanParkNameLogo from "@/common/avanpark-name";
import AvanParkLogo from "@/common/avanpark-name";
import { Logo } from "@/common/logo";
import { useTheme } from "next-themes";
import Link from "next/link";

export function SiteFooter() {
  const { theme } = useTheme();
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto_auto] md:gap-16 md:px-10 md:py-18">
        <div>
          <Link href="/#home" className="inline-flex items-center gap-3">
            {/* <span className="flex size-9 items-center justify-center rounded-md bg-primary text-xs font-semibold tracking-tight text-primary-foreground">
              AP
            </span> */}
            <Logo width={50} height={40} className="h-10 w-auto md:h-12" />
            <AvanParkNameLogo theme={theme} width={250} />
            {/* <span className="text-base text-xl font-semibold tracking-tight">
              AvanPark
            </span> */}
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
            href="/#projects"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Projects
          </Link>
          <Link
            href="/#capabilities"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </Link>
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
