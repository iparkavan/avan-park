"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { useRef } from "react";

import { ArrowRight, ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ContactModalTrigger } from "@/components/contact/contact-modal";
import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp, stagger } from "@/lib/animation";

interface CursorParticle {
  x: number;
  y: number;
  angle: number;
  ring: number;
  radius: number;
  opacity: number;
  phase: number;
  color: string;
}


export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <section
      id="home"
      className="relative isolate min-h-svh overflow-hidden bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-fade opacity-70"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 78% 45%, color-mix(in oklch, var(--foreground) 5%, transparent), transparent 42%), radial-gradient(ellipse at 18% 82%, color-mix(in oklch, var(--muted-foreground) 7%, transparent), transparent 40%)",
        }}
      />

      <canvas
        aria-hidden="true"
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Hero content */}

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex min-h-svh max-w-7xl items-center px-5 py-20 md:px-10 md:py-24"
      >
        <div className="max-w-4xl">
          <motion.h1
            variants={fadeUp}
            className="text-display max-w-4xl text-4xl font-semibold sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <PageTitleText
              text="We Craft, Build & Grow Exceptional Digital Experiences."
              accent="Exceptional"
            />
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8"
          >
            We create intelligent software products and digital experiences that
            solve meaningful problems, simplify complexity, and create lasting
            value.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/work"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "flex-row flex-nowrap gap-2 px-5",
              })}
            >
              <span className="whitespace-nowrap">Explore our work</span>
              <ArrowRight className="size-4 shrink-0" />
            </Link>

            <ContactModalTrigger
              variant="outline"
              size="lg"
              className="flex-row flex-nowrap gap-2 px-5"
            >
              <span className="whitespace-nowrap">Let&apos;s talk</span>
              <ArrowUpRight className="size-4 shrink-0" />
            </ContactModalTrigger>
          </motion.div>
        </div>

        {/* Floating bottom text */}

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 right-10 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground lg:flex"
        >
          <span className="h-px w-12 bg-foreground/40" />
          Thoughtfully made, for what&apos;s next
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}

      <a
        href="#capabilities"
        aria-label="Scroll to what we build"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground md:block"
      >
        Scroll to explore ↓
      </a>
    </section>
  );
}
