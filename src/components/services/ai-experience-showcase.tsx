"use client";

import Link from "next/link";
import { ArrowUpRight, BrainCircuit } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { fadeUp, stagger } from "@/lib/animation";
import { thikshayaAIWork, thikshayaMahendran } from "@/lib/ai-experience";

export function AIExperienceShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <section
      id="thikshaya-ai-work"
      className="border-y border-border bg-card/40"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <motion.div
          variants={fadeUp}
          initial={revealInitial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div className="max-w-3xl">
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Selected professional work
            </p>
            <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
              Research-led thinking. Product-minded delivery.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
              A view into the research, experiments, and engineering behind
              practical intelligent products—from first data questions to
              usable applications.
            </p>
          </div>

          <Link
            href="/about#thikshaya-mahendran"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Meet {thikshayaMahendran.name}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial={revealInitial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 flex flex-col gap-5 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BrainCircuit className="size-7" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold">{thikshayaMahendran.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {thikshayaMahendran.role} · {thikshayaMahendran.experience}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial={revealInitial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-4 grid gap-3 sm:grid-cols-3"
        >
          {thikshayaMahendran.achievements.map((achievement) => (
            <motion.p
              key={achievement}
              variants={fadeUp}
              className="rounded-xl border border-border bg-background px-4 py-4 text-sm leading-6"
            >
              {achievement}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          variants={stagger}
          initial={revealInitial}
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-6 grid gap-4 md:grid-cols-2"
        >
          {thikshayaAIWork.map((work) => (
            <motion.article
              key={work.number}
              variants={fadeUp}
              className="group rounded-2xl border border-border bg-background p-6 transition-colors hover:border-primary/40 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                  {work.number}
                </span>
                <span className="text-right text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {work.category}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl">
                {work.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                {work.description}
              </p>
              <ul
                aria-label={`${work.title} areas of work`}
                className="mt-6 flex flex-wrap gap-2"
              >
                {work.methods.map((method) => (
                  <li
                    key={method}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {method}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
