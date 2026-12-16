"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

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

const CURSOR_PARTICLE_COUNT = 200;
const RIPPLE_RING_COUNT = 4;
const RIPPLE_DURATION = 2.8;
const RIPPLE_RADIUS = 300;
const CURSOR_PARTICLE_COLORS = [
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#ea580c",
  "#2563eb",
  "#059669",
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const startAnimationRef = useRef<(() => void) | null>(null);

  //   useEffect(() => {
  //     const canvas = canvasRef.current;
  //     const context = canvas?.getContext("2d");

  //     if (!canvas || !context || shouldReduceMotion) return;

  //     let width = 0;
  //     let height = 0;
  //     let frameId: number | null = null;
  //     let lastFrameTime = 0;
  //     let elapsed = 0;
  //     let centerX = 0;
  //     let centerY = 0;
  //     let pointerOpacity = 0;
  //     const particles: CursorParticle[] = Array.from(
  //       { length: CURSOR_PARTICLE_COUNT },
  //       (_, index) => {
  //         return {
  //           x: 0,
  //           y: 0,
  //           angle:
  //             ((index % (CURSOR_PARTICLE_COUNT / RIPPLE_RING_COUNT)) /
  //               (CURSOR_PARTICLE_COUNT / RIPPLE_RING_COUNT)) *
  //               Math.PI *
  //               2 +
  //             (Math.random() - 0.5) * 0.08,
  //           ring: Math.floor(index / (CURSOR_PARTICLE_COUNT / RIPPLE_RING_COUNT)),
  //           radius: 0.45 + Math.random() ** 3 * 2.6,
  //           opacity: Math.random() * 0.45 + 0.4,
  //           phase: Math.random(),
  //           color: CURSOR_PARTICLE_COLORS[index % CURSOR_PARTICLE_COLORS.length],
  //         };
  //       },
  //     );

  //     function resizeCanvas() {
  //       const bounds = canvas!.getBoundingClientRect();
  //       const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  //       width = bounds.width;
  //       height = bounds.height;
  //       centerX = width / 2;
  //       centerY = height / 2;
  //       canvas!.width = width * pixelRatio;
  //       canvas!.height = height * pixelRatio;
  //       context!.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  //     }

  //     function drawFrame(timestamp: number) {
  //       frameId = null;
  //       const deltaTime =
  //         lastFrameTime === 0
  //           ? 0
  //           : Math.min((timestamp - lastFrameTime) / 1000, 0.05);
  //       lastFrameTime = timestamp;
  //       elapsed += deltaTime;
  //       pointerOpacity +=
  //         ((pointerRef.current.active ? 1 : 0) - pointerOpacity) *
  //         Math.min(deltaTime * 5, 1);

  //       context!.clearRect(0, 0, width, height);

  //       const targetX = pointerRef.current.x;
  //       const targetY = pointerRef.current.y;
  //       const centerFollow = 1 - Math.exp(-deltaTime * 1.2);
  //       centerX += (targetX - centerX) * centerFollow;
  //       centerY += (targetY - centerY) * centerFollow;

  //       if (pointerOpacity > 0.01) {
  //         for (let ring = 0; ring < RIPPLE_RING_COUNT; ring += 1) {
  //           const progress =
  //             (elapsed / RIPPLE_DURATION + ring / RIPPLE_RING_COUNT) % 1;
  //           const radius = progress * RIPPLE_RADIUS;
  //           const fade = Math.sin(progress * Math.PI);

  //           context!.beginPath();
  //           context!.arc(centerX, centerY, radius, 0, Math.PI * 2);
  //           context!.strokeStyle =
  //             CURSOR_PARTICLE_COLORS[ring % CURSOR_PARTICLE_COLORS.length];
  //           context!.globalAlpha = fade * pointerOpacity * 0.14;
  //           context!.lineWidth = 1.5;
  //           context!.stroke();
  //         }

  //         for (const particle of particles) {
  //           const progress =
  //             (elapsed / RIPPLE_DURATION +
  //               particle.ring / RIPPLE_RING_COUNT +
  //               particle.phase * 0.08) %
  //             1;
  //           const radius = progress * RIPPLE_RADIUS;
  //           const wave = Math.sin(progress * Math.PI);
  //           const twinkle =
  //             0.72 + Math.sin(elapsed * 2.5 + particle.phase * 20) * 0.28;

  //           particle.x = centerX + Math.cos(particle.angle) * radius;
  //           particle.y = centerY + Math.sin(particle.angle) * radius;

  //           context!.fillStyle = particle.color;
  //           context!.globalAlpha =
  //             particle.opacity * twinkle * wave * pointerOpacity;
  //           context!.beginPath();
  //           context!.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
  //           context!.fill();
  //         }
  //       }
  //       context!.globalAlpha = 1;

  //       if (pointerRef.current.active || pointerOpacity > 0.01) {
  //         frameId = requestAnimationFrame(drawFrame);
  //       }
  //     }

  //     function startAnimation() {
  //       if (frameId === null) {
  //         frameId = requestAnimationFrame(drawFrame);
  //       }
  //     }

  //     startAnimationRef.current = startAnimation;
  //     resizeCanvas();

  //     const resizeObserver = new ResizeObserver(resizeCanvas);
  //     resizeObserver.observe(canvas);

  //     return () => {
  //       if (frameId !== null) cancelAnimationFrame(frameId);
  //       resizeObserver.disconnect();
  //       startAnimationRef.current = null;
  //     };
  //   }, [shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative isolate min-h-svh overflow-hidden bg-background text-foreground"
      //   onPointerMove={(event) => {
      //     if (shouldReduceMotion || event.pointerType === "touch") return;

      //     const bounds = event.currentTarget.getBoundingClientRect();
      //     pointerRef.current.x = event.clientX - bounds.left;
      //     pointerRef.current.y = event.clientY - bounds.top;
      //     pointerRef.current.active = true;
      //     startAnimationRef.current?.();
      //   }}
      //   onPointerLeave={() => {
      //     pointerRef.current.active = false;
      //   }}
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
              href="/#projects"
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
