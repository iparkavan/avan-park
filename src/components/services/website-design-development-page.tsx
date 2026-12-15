"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Gauge,
  LayoutTemplate,
  MessageCircle,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp, stagger } from "@/lib/animation";
import { ContactModalTrigger } from "@/components/contact/contact-modal";

const process = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Get to know your goals",
    description:
      "We start with a real conversation about your business, audience, challenges, and what success should look like. No jargon, no assumptions—just the right questions.",
    outcome: "A shared understanding of what matters",
  },
  {
    number: "02",
    icon: Compass,
    title: "Find the right direction",
    description:
      "We turn what we learn into a clear plan: the pages you need, the story they should tell, and the journeys that help visitors take the next step.",
    outcome: "A practical website plan and clear scope",
  },
  {
    number: "03",
    icon: LayoutTemplate,
    title: "Design with your audience in mind",
    description:
      "We shape the visual language and page layouts around your brand and your users. You see the direction early, so feedback can guide the work before development begins.",
    outcome: "Reviewed designs ready to build",
  },
  {
    number: "04",
    icon: Code2,
    title: "Build for real-world use",
    description:
      "We develop responsive, accessible pages with clean, maintainable code. We keep you in the loop with regular previews and straightforward progress updates.",
    outcome: "A working website you can review",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Test, launch, and keep improving",
    description:
      "We check the experience across devices, refine the details, and help you get ready to launch. Afterward, we can support the next improvements as your needs grow.",
    outcome: "A confident launch and a path forward",
  },
];

const deliverables = [
  {
    icon: Search,
    title: "A clear foundation",
    description:
      "Audience, goals, content priorities, and a page structure that gives every visit a purpose.",
  },
  {
    icon: Sparkles,
    title: "A distinctive experience",
    description:
      "A considered visual system and intuitive layouts that feel like your brand—not a template.",
  },
  {
    icon: Code2,
    title: "A dependable build",
    description:
      "Responsive, accessible development with performance and maintainability in mind.",
  },
  {
    icon: Gauge,
    title: "A smoother launch",
    description:
      "Device checks, quality review, launch coordination, and support for what comes next.",
  },
];

export function WebsiteDesignDevelopmentPage() {
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <>
      <main className="overflow-hidden bg-background text-foreground">
        <section className="mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-7xl items-center gap-10 px-5 pb-16 pt-16 sm:gap-12 sm:pb-20 sm:pt-20 md:px-10 md:pb-28 md:pt-28 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            className="min-w-0"
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="mb-5 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground sm:mb-6 sm:text-xs sm:tracking-[0.24em]">
              Website design &amp; development
            </p>
            <h1 className="text-display max-w-3xl text-4xl font-semibold sm:text-5xl md:text-6xl lg:text-7xl">
              <PageTitleText
                text="A better website starts with a better conversation."
                accent="better conversation."
              />
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-7 md:text-lg md:leading-8">
              We bring strategy, thoughtful design, and careful development
              together to create a website that feels like you—and works for the
              people you want to reach.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <ContactModalTrigger
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-5 py-3.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 sm:w-auto sm:px-6"
              >
                Tell us about your project
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </ContactModalTrigger>
              <span className="text-center text-sm text-muted-foreground sm:text-left">
                Thoughtful from first hello to launch.
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.12 }}
            className="relative mx-auto min-w-0 w-full max-w-[620px]"
            aria-label="Illustration of a website being designed across desktop and mobile"
            role="img"
          >
            <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative rounded-[1.75rem] border border-border bg-card p-3 shadow-soft sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="size-2 rounded-full bg-foreground/20" />
                  <span className="size-2 rounded-full bg-foreground/20" />
                  <span className="size-2 rounded-full bg-foreground/20" />
                  <div className="ml-3 flex h-6 flex-1 items-center rounded-full bg-muted px-3 text-[10px] text-muted-foreground">
                    your-website.com
                  </div>
                </div>
                <div className="grid min-h-[220px] grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] sm:min-h-[280px] md:min-h-[330px]">
                    <div className="flex min-w-0 flex-col justify-center p-3 sm:p-5 md:p-8">
                    <span className="mb-5 h-2 w-14 rounded-full bg-foreground/15" />
                    <span className="h-4 w-[90%] rounded-full bg-foreground/80" />
                    <span className="mt-2 h-4 w-[72%] rounded-full bg-foreground/80" />
                    <span className="mt-4 h-2 w-[92%] rounded-full bg-muted-foreground/30" />
                    <span className="mt-2 h-2 w-[82%] rounded-full bg-muted-foreground/30" />
                    <span className="mt-2 h-2 w-[66%] rounded-full bg-muted-foreground/30" />
                    <span className="mt-6 flex h-8 w-28 items-center justify-center gap-2 rounded-full bg-primary text-[9px] text-primary-foreground">
                      Explore more <ArrowRight className="size-3" />
                    </span>
                    <div className="mt-7 flex gap-2">
                      <span className="h-10 flex-1 rounded-lg bg-muted" />
                      <span className="h-10 flex-1 rounded-lg bg-muted" />
                      <span className="h-10 flex-1 rounded-lg bg-muted" />
                    </div>
                  </div>
                  <div className="relative m-3 overflow-hidden rounded-xl bg-muted sm:m-5">
                    <div className="absolute inset-0 bg-[linear-gradient(145deg,oklch(0.58_0.012_260_/_0.18),transparent_65%)]" />
                    <div className="absolute inset-x-4 bottom-4 h-[42%] rounded-t-xl border border-foreground/10 bg-background/80 p-3 backdrop-blur-sm">
                      <span className="block h-2 w-1/2 rounded-full bg-foreground/60" />
                      <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-muted-foreground/25" />
                      <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-muted-foreground/25" />
                    </div>
                    <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-foreground/10 bg-background/70">
                      <Sparkles className="size-4 text-foreground/70" />
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 right-2 flex max-w-[calc(100%-1rem)] items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-soft sm:right-0 sm:gap-3 sm:px-4 sm:py-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-muted">
                  <Check className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium sm:text-xs">
                    Made to work everywhere
                  </span>
                  <span className="mt-1 block text-[9px] text-muted-foreground sm:text-[10px]">
                    Desktop · tablet · mobile
                  </span>
                </span>
              </div>
            </div>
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
                A partnership, not a hand-off
              </p>
              <h2 className="text-display max-w-xl text-4xl font-semibold sm:text-5xl">
                We listen first. Then we build together.
              </h2>
              <p className="mt-6 max-w-lg leading-7 text-muted-foreground">
                Your knowledge of your business matters as much as our design
                and development experience. We make room for both from the
                beginning.
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4 md:grid-cols-3"
            >
              {[
                {
                  number: "01",
                  title: "We ask",
                  text: "What do you need the website to do, and who needs it to work for?",
                },
                {
                  number: "02",
                  title: "We share",
                  text: "You see the plan and creative direction early, with time to shape them.",
                },
                {
                  number: "03",
                  title: "We refine",
                  text: "Regular check-ins keep feedback clear and the work moving together.",
                },
              ].map((item) => (
                <motion.article
                  key={item.number}
                  variants={fadeUp}
                  className="min-w-0 rounded-2xl border border-border bg-background p-5 sm:p-6"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {item.number}
                  </span>
                  <h3 className="mt-8 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.text}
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
            className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_0.65fr] md:items-end"
          >
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                How we work
              </p>
              <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl md:text-6xl">
                Clear steps. No mystery.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-muted-foreground md:justify-self-end">
              Every project is different, but the way we work stays open,
              considered, and grounded in your goals.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-4"
          >
            {process.map(({ number, icon: Icon, title, description, outcome }) => (
              <motion.article
                key={number}
                variants={fadeUp}
                className="group grid min-w-0 gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20 sm:p-6 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-7 md:p-8"
              >
                <div className="flex items-center gap-4 md:w-24 md:flex-col md:items-start">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {number}
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground/75 transition-colors group-hover:text-foreground">
                    <Icon className="size-4" />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {description}
                  </p>
                </div>
                <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground md:max-w-52 md:justify-self-end md:pt-1">
                  <Check className="size-4 shrink-0" />
                  {outcome}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="border-y border-border bg-foreground text-background">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="max-w-3xl"
            >
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-background/55">
                What you get
              </p>
              <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
                More than a fresh coat of paint.
              </h2>
              <p className="mt-6 max-w-2xl leading-7 text-background/65">
                The right website brings your story, customer experience, and
                technical foundation into focus—so each part works harder
                together.
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-4"
            >
              {deliverables.map(({ icon: Icon, title, description }) => (
                <motion.article
                  key={title}
                  variants={fadeUp}
                  className="bg-foreground p-6 sm:p-7"
                >
                  <Icon className="size-5 text-background/70" />
                  <h3 className="mt-7 text-lg font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-background/60">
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
            viewport={{ once: true, amount: 0.3 }}
            className="relative min-w-0 overflow-hidden rounded-3xl border border-border bg-card px-5 py-10 sm:px-8 sm:py-12 md:px-16 md:py-16"
          >
            <div className="absolute -right-20 -top-28 size-80 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative flex flex-col items-stretch justify-between gap-7 md:flex-row md:items-end">
              <div className="min-w-0">
                <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Your next step
                </p>
                <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl">
                  Let&apos;s start with what you need.
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                  Tell us where you are, what you&apos;re working toward, and
                  what&apos;s getting in the way. We&apos;ll take it from there,
                  together.
                </p>
              </div>
              <ContactModalTrigger
                className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-5 py-3.5 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 md:w-auto md:px-6"
              >
                Start a conversation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </ContactModalTrigger>
            </div>
          </motion.div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
