"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Layers3,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { capabilities, technologyGroups } from "@/lib/home";
import { ease, fadeUp, stagger } from "@/lib/animation";
import { ContactModalTrigger } from "@/components/contact/contact-modal";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { thikshayaAIWork, thikshayaMahendran } from "@/lib/ai-experience";

const principles = [
  {
    number: "01",
    title: "Start with people",
    description:
      "Good technology begins with understanding who it is for and what they are trying to do.",
  },
  {
    number: "02",
    title: "Make the complex clear",
    description:
      "We look for the simplest useful path through a problem, without losing the detail that matters.",
  },
  {
    number: "03",
    title: "Build with intention",
    description:
      "From early decisions to the final details, we aim for work that is purposeful, dependable, and considered.",
  },
];

const aiFocusPreview = [
  "LLMs & RAG",
  "Computer Vision",
  "Deep Learning",
  "Azure AI",
] as const;

function AITeamBadge({
  label,
  reducedMotion,
  className = "",
}: {
  label: string;
  reducedMotion: boolean | null;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 ${className}`}
    >
      <span className="relative flex size-2">
        {!reducedMotion && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
        )}
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
        {label}
      </span>
    </div>
  );
}

function ExperiencePill({
  experience,
  className = "",
}: {
  experience: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 rounded-xl border border-border bg-card/85 px-3.5 py-2 ${className}`}
    >
      <span className="font-mono text-sm font-semibold text-brand-gradient">
        5+ Years
      </span>
      <span aria-hidden="true" className="h-3.5 w-px bg-border" />
      <span className="text-xs text-muted-foreground">{experience}</span>
    </div>
  );
}

function MemberPortrait({
  sizeClass,
  sizes,
  reducedMotion,
  scanline = false,
  showBadge = false,
}: {
  sizeClass: string;
  sizes: string;
  reducedMotion: boolean | null;
  scanline?: boolean;
  showBadge?: boolean;
}) {
  return (
    <div className="relative shrink-0 self-start sm:self-auto">
      <div className="rounded-2xl bg-brand-gradient p-[2px] shadow-soft transition-shadow duration-300 group-hover:shadow-[0_0_32px_-8px_oklch(0.56_0.15_184_/_0.65)]">
        <div
          className={`relative overflow-hidden rounded-[14px] bg-muted ${sizeClass}`}
        >
          <Image
            src="/images/Thikshaya Mahendren.webp"
            alt={thikshayaMahendran.name}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          {scanline && !reducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ y: ["-100%", "220%"] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-white/25 to-transparent"
            />
          )}
        </div>
      </div>
      {showBadge && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 -right-1.5 flex size-7 items-center justify-center rounded-full border border-border bg-background shadow-sm"
        >
          <BrainCircuit className="size-3.5 text-primary" />
        </span>
      )}
    </div>
  );
}

export function AboutPage() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <>
      <main className="overflow-hidden bg-background text-foreground">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-24 md:px-10 md:pb-20 md:pt-28 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Our Team &amp; Work
            </p>
            <h1 className="text-display max-w-3xl text-5xl font-semibold sm:text-6xl md:text-7xl">
              <PageTitleText
                text="Meet the team behind the work."
                accent="team"
              />
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              AvanPark brings AI specialists, software engineers, and product
              designers together—turning research, intelligent systems, and
              modern engineering into dependable real-world products.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#thikshaya-mahendran"
                className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Meet the team
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                Explore team work
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.12 }}
            role="img"
            aria-label="AvanPark team disciplines across AI and ML, software engineering, product design, and research delivery"
            className="relative mx-auto flex min-h-[340px] w-full max-w-[560px] items-center justify-center"
          >
            <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,oklch(0.56_0.15_184_/_0.14),transparent_68%)]" />
            <div className="relative grid w-full grid-cols-2 gap-3 sm:gap-5">
              {[
                {
                  label: "AI & ML Team",
                  detail: "LLMs, RAG & vision",
                  icon: BrainCircuit,
                  className: "sm:translate-y-4",
                },
                {
                  label: "Engineering",
                  detail: "React, Python & APIs",
                  icon: Code2,
                  className: "sm:-translate-y-2",
                },
                {
                  label: "Product Design",
                  detail: "Human-centered UX",
                  icon: Layers3,
                  className: "sm:translate-y-2",
                },
                {
                  label: "Applied Research",
                  detail: "7+ shipped AI works",
                  icon: Sparkles,
                  className: "sm:-translate-y-4",
                },
              ].map(({ label, detail, icon: Icon, className }) => (
                <div
                  key={label}
                  className={`flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft sm:min-h-40 sm:p-6 ${className}`}
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                    <Icon className="size-4 text-primary" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-background shadow-soft">
              <Cpu className="size-6 text-primary" />
            </span>
          </motion.div>
        </section>

        <section
          id="thikshaya-mahendran"
          className="relative scroll-mt-24 overflow-hidden border-y border-border bg-card/40"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,oklch(0.56_0.15_184_/_0.045)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.56_0.15_184_/_0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.82fr_1.18fr]">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <AITeamBadge
                label="AI & ML Team"
                reducedMotion={shouldReduceMotion}
                className="mb-5"
              />
              <h2 className="text-display max-w-xl text-4xl font-semibold sm:text-5xl">
                Experience where software meets intelligent systems.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                AI work at AvanPark is grounded in research, practical
                engineering, and an understanding of the people who use the
                tools we build.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1">
                  <BrainCircuit className="size-3.5 text-primary" />
                  LLMs &amp; RAG
                </span>
                <span className="rounded-full border border-border bg-background/80 px-3 py-1">
                  Computer Vision
                </span>
                <span className="rounded-full border border-border bg-background/80 px-3 py-1">
                  Applied ML
                </span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                <DialogTrigger
                  render={
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`Open AI & ML Team profile for ${thikshayaMahendran.name}`}
                      className="group relative w-full cursor-pointer rounded-3xl text-left outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    />
                  }
                >
                  <motion.div
                    whileHover={
                      shouldReduceMotion ? undefined : { y: -4, scale: 1.005 }
                    }
                    whileTap={
                      shouldReduceMotion ? undefined : { scale: 0.992 }
                    }
                    transition={{ type: "spring", stiffness: 340, damping: 26 }}
                    className="relative overflow-hidden rounded-3xl border border-border bg-background/95 p-6 shadow-soft transition-colors duration-300 group-hover:border-primary/50 sm:p-8"
                  >
                    <motion.div
                      aria-hidden="true"
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                            opacity: [0.1, 0.2, 0.1],
                            scale: [1, 1.08, 1],
                          }
                      }
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-brand-gradient opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.56_0.15_184_/_0.09),transparent_55%)]"
                    />

                    <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        <Cpu className="size-3.5 text-primary" />
                        AI &amp; ML Team · Specialist
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Sparkles className="size-3" />
                        View details
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div className="relative mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
                      <MemberPortrait
                        sizeClass="size-28 sm:size-32"
                        sizes="(max-width: 640px) 112px, 128px"
                        reducedMotion={shouldReduceMotion}
                        scanline
                        showBadge
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                          {thikshayaMahendran.name}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-muted-foreground sm:text-base">
                          {thikshayaMahendran.role}
                        </p>
                        <ExperiencePill
                          experience={thikshayaMahendran.experience}
                          className="mt-4"
                        />
                      </div>
                    </div>

                    <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {aiFocusPreview.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                        <span className="rounded-full border border-primary/25 bg-primary/8 px-2.5 py-1 font-mono text-[11px] text-primary">
                          +{thikshayaMahendran.expertise.length - aiFocusPreview.length} skills
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                        Click to inspect full profile
                      </span>
                    </div>
                  </motion.div>
                </DialogTrigger>

                <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-3xl border border-border/80 bg-background/95 p-0 shadow-2xl backdrop-blur-2xl sm:max-w-3xl">
                  <motion.div
                    key={isProfileOpen ? "open" : "closed"}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 12, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <div className="relative overflow-hidden border-b border-border bg-card/60 p-6 pr-14 sm:p-8 sm:pr-16">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,oklch(0.56_0.15_184_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.56_0.15_184_/_0.06)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle_at_top_right,black,transparent_75%)]"
                      />
                      <motion.div
                        aria-hidden="true"
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                              opacity: [0.14, 0.28, 0.14],
                              scale: [1, 1.1, 1],
                            }
                        }
                        transition={{
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-brand-gradient opacity-20 blur-3xl"
                      />

                      <AITeamBadge
                        label="AI & ML Team Profile"
                        reducedMotion={shouldReduceMotion}
                        className="relative mb-5"
                      />

                      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                        <MemberPortrait
                          sizeClass="size-24 sm:size-28"
                          sizes="(max-width: 640px) 96px, 112px"
                          reducedMotion={shouldReduceMotion}
                        />

                        <div className="min-w-0">
                          <DialogTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {thikshayaMahendran.name}
                          </DialogTitle>
                          <DialogDescription className="mt-1.5 text-sm font-medium text-muted-foreground sm:text-base">
                            {thikshayaMahendran.role}
                          </DialogDescription>
                          <ExperiencePill
                            experience={thikshayaMahendran.experience}
                            className="mt-3 bg-background/80"
                          />
                        </div>
                      </div>
                    </div>

                    <motion.div
                      variants={stagger}
                      initial={shouldReduceMotion ? false : "hidden"}
                      animate="show"
                      className="space-y-7 p-6 sm:p-8"
                    >
                      <motion.div variants={fadeUp}>
                        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                          01 // Overview
                        </p>
                        <p className="leading-7 text-muted-foreground">
                          {thikshayaMahendran.bio}
                        </p>
                      </motion.div>

                      <motion.div variants={fadeUp}>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                          02 // Key Milestones
                        </p>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {thikshayaMahendran.achievements.map(
                            (achievement, index) => (
                              <div
                                key={achievement}
                                className="rounded-2xl border border-border bg-card/70 p-4 transition-colors hover:border-primary/40"
                              >
                                <span className="font-mono text-[11px] text-primary">
                                  0{index + 1}
                                </span>
                                <p className="mt-2 text-sm leading-6">
                                  {achievement}
                                </p>
                              </div>
                            ),
                          )}
                        </div>
                      </motion.div>

                      <motion.div variants={fadeUp}>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                          03 // AI &amp; Engineering Stack
                        </p>
                        <ul
                          aria-label="Thikshaya Mahendran's technical expertise"
                          className="flex flex-wrap gap-2"
                        >
                          {thikshayaMahendran.expertise.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      <motion.div
                        variants={fadeUp}
                        className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5"
                      >
                        <Link
                          href="/ai-machine-learning-solutions#thikshaya-ai-work"
                          onClick={() => setIsProfileOpen(false)}
                          className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                        >
                          Explore selected AI work
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <DialogClose
                          render={
                            <button
                              type="button"
                              className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                            />
                          }
                        >
                          Close
                        </DialogClose>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </DialogContent>
              </Dialog>
            </motion.div>
          </div>
        </section>

        <section
          id="team-work"
          className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"
        >
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <AITeamBadge
                label="Team Members' Work"
                reducedMotion={shouldReduceMotion}
                className="mb-5"
              />
              <h2 className="text-display text-4xl font-semibold sm:text-5xl">
                Research and engineering built by our team.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                Selected projects, experiments, and production workflows led by
                our AI &amp; ML team—from computer vision and synthetic data to
                RAG assistants and enterprise software.
              </p>
            </div>
            <Link
              href="/ai-machine-learning-solutions#thikshaya-ai-work"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
            >
              AI &amp; ML Solutions
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-5 md:grid-cols-2"
          >
            {thikshayaAIWork.map((work, index) => (
              <motion.article
                key={work.number}
                variants={fadeUp}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/70 p-6 transition-colors duration-300 hover:border-primary/45 sm:p-8 ${
                  index === thikshayaAIWork.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-brand-gradient opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-15"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.18em] text-primary">
                      {work.number}
                    </span>
                    <span className="text-right font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {work.category}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
                    {work.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {work.description}
                  </p>
                </div>

                <div className="relative mt-6 space-y-5">
                  <ul
                    aria-label={`${work.title} methods`}
                    className="flex flex-wrap gap-2"
                  >
                    {work.methods.map((method) => (
                      <li
                        key={method}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                      >
                        {method}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between gap-3 border-t border-border/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsProfileOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-2.5 text-left transition-colors hover:text-primary"
                    >
                      <span className="relative size-6 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
                        <Image
                          src="/images/Thikshaya Mahendren.webp"
                          alt={thikshayaMahendran.name}
                          fill
                          sizes="24px"
                          className="object-cover object-top"
                        />
                      </span>
                      <span className="text-xs font-medium">
                        {thikshayaMahendran.name}
                      </span>
                      <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                        · AI &amp; ML Team
                      </span>
                    </button>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Case {work.number}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                What we believe
              </p>
              <h2 className="text-display max-w-xl text-4xl font-semibold sm:text-5xl">
                Useful things happen when disciplines work together.
              </h2>
            </motion.div>
            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid gap-4"
            >
              {principles.map((principle) => (
                <motion.article
                  key={principle.number}
                  variants={fadeUp}
                  className="grid gap-4 rounded-2xl border border-border bg-background p-6 sm:grid-cols-[4rem_1fr] sm:p-7"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {principle.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mb-12 max-w-2xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              What we do
            </p>
            <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
              From a useful question to a thoughtful solution.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              We work across software, intelligent systems, and digital
              experiences—choosing an approach to fit the problem, not the
              other way around.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {capabilities.map(({ number, icon: Icon, title, text }) => (
              <motion.article
                key={number}
                variants={fadeUp}
                className="min-h-64 rounded-2xl border border-border bg-card p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {number}
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                    <Icon className="size-4" />
                  </span>
                </div>
                <h3 className="mt-10 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {text}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="border-y border-border bg-foreground text-background">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-background/55">
                How we work
              </p>
              <h2 className="text-display text-4xl font-semibold sm:text-5xl">
                Open collaboration. Clear decisions.
              </h2>
              <p className="mt-5 leading-7 text-background/65">
                We keep people close to the work with clear conversations,
                visible progress, and feedback at the moments it can make a
                difference.
              </p>
            </motion.div>
            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid gap-px overflow-hidden rounded-2xl border border-background/15 bg-background/15 sm:grid-cols-3"
            >
              {[
                ["Listen", "Understand the people, context, and desired outcome."],
                ["Explore", "Make room for ideas, test assumptions, and find a direction."],
                ["Deliver", "Turn the agreed direction into useful, dependable work."],
              ].map(([title, description], index) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="bg-foreground p-6 sm:p-7"
                >
                  <span className="font-mono text-xs text-background/50">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 text-lg font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-background/60">
                    {description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start"
          >
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                Our toolkit
              </p>
              <h2 className="text-display text-4xl font-semibold sm:text-5xl">
                The right tools for the job.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {technologyGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {group.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border-t border-border pt-3 text-sm font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-start justify-between gap-7 rounded-3xl border border-border bg-card p-8 sm:p-12 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                Let&apos;s make something meaningful
              </p>
              <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl">
                Have a challenge in mind?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                Tell us what you&apos;re working toward. We&apos;ll start with a
                conversation.
              </p>
            </div>
            <ContactModalTrigger
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Talk to us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </ContactModalTrigger>
          </motion.div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
