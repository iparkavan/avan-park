"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  Layers3,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { capabilities, technologyGroups } from "@/lib/home";
import { fadeUp, stagger } from "@/lib/animation";
import { ContactModalTrigger } from "@/components/contact/contact-modal";
import { thikshayaMahendran } from "@/lib/ai-experience";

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

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <>
      <main className="overflow-hidden bg-background text-foreground">
        <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-28 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              About AvanPark
            </p>
            <h1 className="text-display max-w-3xl text-5xl font-semibold sm:text-6xl md:text-7xl">
              <PageTitleText
                text="Technology, thoughtfully built."
                accent="thoughtfully"
              />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              We bring design and engineering together to shape digital
              experiences that make sense, solve real problems, and move ideas
              forward.
            </p>
            <ContactModalTrigger
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Get to know us
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ContactModalTrigger>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.12 }}
            role="img"
            aria-label="Illustration connecting people, ideas, design, and technology"
            className="relative mx-auto flex min-h-[360px] w-full max-w-[560px] items-center justify-center"
          >
            <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative grid w-full grid-cols-2 gap-3 sm:gap-5">
              {[
                { label: "People", icon: Sparkles, className: "sm:translate-y-5" },
                { label: "Ideas", icon: Compass, className: "sm:-translate-y-2" },
                { label: "Design", icon: Layers3, className: "sm:translate-y-2" },
                { label: "Technology", icon: Code2, className: "sm:-translate-y-5" },
              ].map(({ label, icon: Icon, className }) => (
                <div
                  key={label}
                  className={`flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft sm:min-h-40 sm:p-7 ${className}`}
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-soft">
              <BrainCircuit className="size-6" />
            </span>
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

        <section
          id="thikshaya-mahendran"
          className="scroll-mt-24 border-y border-border bg-card/40"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                Meet the team
              </p>
              <h2 className="text-display max-w-xl text-4xl font-semibold sm:text-5xl">
                Experience where software meets intelligent systems.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                AI work at AvanPark is grounded in research, practical
                engineering, and an understanding of the people who use the
                tools we build.
              </p>
            </motion.div>

            <motion.article
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl border border-border bg-background p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-lg font-semibold text-white shadow-soft">
                  TM
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {thikshayaMahendran.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {thikshayaMahendran.role}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-primary">
                    {thikshayaMahendran.experience}
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-7 text-muted-foreground">
                {thikshayaMahendran.bio}
              </p>

              <ul
                aria-label="Thikshaya Mahendran's technical expertise"
                className="mt-6 flex flex-wrap gap-2"
              >
                {thikshayaMahendran.expertise.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {thikshayaMahendran.achievements.map((achievement) => (
                  <p
                    key={achievement}
                    className="rounded-xl border border-border bg-card p-4 text-sm leading-6"
                  >
                    {achievement}
                  </p>
                ))}
              </div>

              <Link
                href="/ai-machine-learning-solutions#thikshaya-ai-work"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/75"
              >
                Explore selected AI work
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.article>
          </div>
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
