"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp, stagger } from "@/lib/animation";
import { projects } from "@/lib/projects";
import { ContactModalTrigger } from "@/components/contact/contact-modal";

export function ProjectsPage() {
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <>
      <main className="overflow-hidden bg-background text-foreground">
        <section className="mx-auto grid min-h-[calc(70svh-5rem)] max-w-7xl items-center gap-12 px-5 pb-20 pt-24 md:px-10 md:pb-24 md:pt-28 lg:grid-cols-[1fr_0.75fr]">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Selected work
            </p>
            <h1 className="text-display max-w-3xl text-5xl font-semibold sm:text-6xl md:text-7xl">
              <PageTitleText text="Ideas taking shape." accent="Ideas" />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              A look at concepts and products we&apos;re exploring—from learning
              experiences to connected technology and personal finance.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mx-auto flex min-h-[300px] w-full max-w-[500px] items-center justify-center"
            role="img"
            aria-label="Illustration of three digital product concepts in progress"
          >
            <div className="absolute inset-5 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative grid w-full grid-cols-2 gap-3">
              <div className="row-span-2 flex min-h-64 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <span className="block h-2.5 w-3/4 rounded-full bg-foreground/60" />
                  <span className="mt-2 block h-1.5 w-full rounded-full bg-muted-foreground/20" />
                  <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-muted-foreground/20" />
                </div>
              </div>
              <div className="flex min-h-28 flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-soft">
                <span className="h-7 w-7 rounded-lg bg-muted" />
                <div>
                  <span className="block h-2 w-3/4 rounded-full bg-foreground/45" />
                  <span className="mt-2 block h-1.5 w-full rounded-full bg-muted-foreground/20" />
                </div>
              </div>
              <div className="flex min-h-28 flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-soft">
                <span className="flex h-7 items-end gap-1">
                  {[40, 70, 50, 90].map((height, index) => (
                    <span
                      key={index}
                      className="w-2 rounded-t-sm bg-foreground/35"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </span>
                <span className="block h-2 w-4/5 rounded-full bg-foreground/45" />
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="flex flex-wrap items-end justify-between gap-5"
            >
              <div>
                <p className="mb-4 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Concepts &amp; products in progress
                </p>
                <h2 className="text-display text-3xl font-semibold sm:text-4xl">
                  Explore what we&apos;re thinking about.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                These selected explorations are works in progress. They show
                how we approach product questions—not finished client case
                studies.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {projects.map((project) => (
              <motion.article
                key={project.slug}
                variants={fadeUp}
                className="group overflow-hidden rounded-3xl border border-border bg-card transition-shadow duration-300 hover:shadow-soft"
              >
                <div className="relative aspect-[5/3] overflow-hidden bg-muted">
                  <Image
                    src={project.preview}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-obsidian/90 px-3.5 py-2 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm">
                    {project.status}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-sm"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {project.category}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.number}
                    </span>
                  </div>
                  <p className="mt-5 leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-5 border-t border-border pt-4 text-sm">
                    <span className="font-medium">Exploring: </span>
                    <span className="text-muted-foreground">{project.focus}</span>
                  </p>
                </div>
              </motion.article>
            ))}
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
                Your idea could be next
              </p>
              <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl">
                Have a product question to explore?
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                Tell us what you&apos;re hoping to make or improve. We&apos;d
                love to hear what you have in mind.
              </p>
            </div>
            <ContactModalTrigger
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Start a conversation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </ContactModalTrigger>
          </motion.div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
