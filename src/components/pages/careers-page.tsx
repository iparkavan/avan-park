"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Lightbulb,
  PenTool,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp, stagger } from "@/lib/animation";
import { ContactModalTrigger } from "@/components/contact/contact-modal";

const values = [
  {
    icon: Users,
    title: "People before process",
    description:
      "We value listening well, sharing context, and making room for different points of view.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity with purpose",
    description:
      "We ask good questions and explore new ideas in service of a real need.",
  },
  {
    icon: Code2,
    title: "Care in the craft",
    description:
      "We take the details seriously, keep learning, and aim to leave the work better than we found it.",
  },
];

const disciplines = [
  {
    icon: PenTool,
    title: "Product & experience design",
    description:
      "People who make digital products feel clear, useful, and considered.",
  },
  {
    icon: Code2,
    title: "Software engineering",
    description:
      "Builders who care about reliable systems and thoughtful user experiences.",
  },
  {
    icon: BrainCircuit,
    title: "AI & emerging technology",
    description:
      "Practical thinkers who can connect new technology to meaningful outcomes.",
  },
];

export function CareersPage() {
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
              Careers at AvanPark
            </p>
            <h1 className="text-display max-w-3xl text-5xl font-semibold sm:text-6xl md:text-7xl">
              <PageTitleText
                text="Do thoughtful work. Keep growing."
                accent="thoughtful"
              />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              We believe good work comes from curiosity, care, and people who
              want to make useful things. If that sounds like you, we&apos;d be
              glad to hear what you&apos;re interested in.
            </p>
            <ContactModalTrigger
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Introduce yourself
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
            aria-label="Illustration of different creative and technical disciplines working together"
            className="relative mx-auto flex min-h-[360px] w-full max-w-[560px] items-center justify-center"
          >
            <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative grid w-full grid-cols-2 gap-3 sm:gap-5">
              {[
                { icon: PenTool, label: "Design", offset: "sm:translate-y-4" },
                { icon: Code2, label: "Engineering", offset: "sm:-translate-y-3" },
                { icon: BrainCircuit, label: "Ideas", offset: "sm:translate-y-3" },
                { icon: Users, label: "People", offset: "sm:-translate-y-4" },
              ].map(({ icon: Icon, label, offset }) => (
                <div
                  key={label}
                  className={`flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft sm:min-h-40 sm:p-7 ${offset}`}
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-soft">
              <Users className="size-6" />
            </span>
          </motion.div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end"
            >
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  What matters to us
                </p>
                <h2 className="text-display text-4xl font-semibold sm:text-5xl">
                  Bring care to the work and respect to the room.
                </h2>
              </div>
              <p className="max-w-xl leading-7 text-muted-foreground md:justify-self-end">
                These are the principles we try to bring to every project and
                collaboration. We value thoughtful contributions over fitting
                a narrow checklist.
              </p>
            </motion.div>
            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-10 grid gap-4 md:grid-cols-3"
            >
              {values.map(({ icon: Icon, title, description }) => (
                <motion.article
                  key={title}
                  variants={fadeUp}
                  className="rounded-2xl border border-border bg-background p-6 sm:p-7"
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="mt-7 text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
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
            className="mb-10 max-w-2xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Areas we work in
            </p>
            <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
              Different skills. Shared curiosity.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              Our projects bring together design, engineering, and emerging
              technology. We welcome conversations with people whose skills
              complement that work.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {disciplines.map(({ icon: Icon, title, description }) => (
              <motion.article
                key={title}
                variants={fadeUp}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <Icon className="size-5 text-muted-foreground" />
                <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {description}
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
                Starting a conversation
              </p>
              <h2 className="text-display text-4xl font-semibold sm:text-5xl">
                Make it easy for us to get to know your work.
              </h2>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-2xl border border-background/15 bg-background/5 p-6 sm:p-8"
            >
              <p className="leading-7 text-background/70">
                We aren&apos;t listing specific openings on this page right
                now. If you&apos;d like to be considered for future
                opportunities, tell us what kind of work you do and include a
                portfolio or examples if you have them.
              </p>
              <ContactModalTrigger
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background/85"
              >
                Get in touch
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </ContactModalTrigger>
            </motion.div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
