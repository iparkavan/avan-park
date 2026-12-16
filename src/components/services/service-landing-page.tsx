"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp, stagger } from "@/lib/animation";
import { ContactModalTrigger } from "@/components/contact/contact-modal";
import {
  servicePages,
  type ServicePageKey,
} from "@/lib/service-pages";
import { AIExperienceShowcase } from "@/components/services/ai-experience-showcase";

export function ServiceLandingPage({ service }: { service: ServicePageKey }) {
  const content = servicePages[service];
  const shouldReduceMotion = useReducedMotion();
  const revealInitial = shouldReduceMotion ? false : "hidden";

  return (
    <>
      <main className="overflow-hidden bg-background text-foreground">
        <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-28 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              {content.title}
            </p>
            <h1 className="text-display max-w-3xl text-5xl font-semibold sm:text-6xl md:text-7xl">
              <PageTitleText
                text={content.headline}
                accent={content.titleAccent}
              />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              {content.intro}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ContactModalTrigger
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Talk about your project
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </ContactModalTrigger>
              <span className="text-sm text-muted-foreground">
                A thoughtful process, shaped around you.
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.12 }}
          >
            <ServiceIllustration
              service={service}
              label={content.imageAlt}
            />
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
                A conversation first
              </p>
              <h2 className="text-display max-w-xl text-4xl font-semibold sm:text-5xl">
                {content.conversationTitle}
              </h2>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="flex items-start gap-5 rounded-2xl border border-border bg-background p-6 sm:p-8"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="leading-7 text-muted-foreground">
                  {content.conversation}
                </p>
                <p className="mt-6 border-t border-border pt-5 text-sm font-medium">
                  Your goals, your context, and your feedback stay part of the
                  process.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <motion.div
            variants={fadeUp}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mb-12 max-w-2xl md:mb-16"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              How we work
            </p>
            <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
              A clear path from idea to outcome.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              We keep the work visible and the decisions collaborative, so you
              know what we&apos;re doing and what comes next.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial={revealInitial}
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {content.process.map((step, index) => (
              <motion.article
                key={step.title}
                variants={fadeUp}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-full border border-border bg-background transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {service === "ai-machine-learning-solutions" && (
          <AIExperienceShowcase />
        )}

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
                What we focus on
              </p>
              <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
                Good work is built on the right details.
              </h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial={revealInitial}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-4"
            >
              {content.deliverables.map((item) => (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  className="bg-foreground p-6 sm:p-7"
                >
                  <Check className="size-5 text-background/70" />
                  <h3 className="mt-7 text-lg font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-background/60">
                    {item.description}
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
            className="relative overflow-hidden rounded-3xl border border-border bg-card px-7 py-12 sm:px-12 md:px-16 md:py-16"
          >
            <div className="absolute -right-20 -top-28 size-80 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Let&apos;s get started
                </p>
                <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl">
                  Bring us the question you&apos;re trying to solve.
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                  We&apos;ll listen, talk through what you need, and figure out a
                  useful next step together.
                </p>
              </div>
              <ContactModalTrigger
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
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

function ServiceIllustration({
  service,
  label,
}: {
  service: ServicePageKey;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative mx-auto w-full max-w-[580px] rounded-[1.75rem] border border-border bg-card p-4 shadow-soft sm:p-6"
    >
      <div className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,oklch(0.58_0.012_260_/_0.12),transparent_68%)]" />
      {service === "mobile-app-design" && <MobileIllustration />}
      {service === "saas-web-app-design" && <SaasIllustration />}
      {service === "ecommerce-shopify-websites" && <CommerceIllustration />}
      {service === "interior-design" && <InteriorIllustration />}
      {service === "ai-machine-learning-solutions" && <AiIllustration />}
      {service === "seo-ai-search-optimisation" && <SearchIllustration />}
    </div>
  );
}

function MobileIllustration() {
  return (
    <div className="flex min-h-[340px] items-center justify-center gap-4 rounded-2xl bg-muted/50 p-5 sm:gap-8">
      {[0, 1].map((phone) => (
        <div
          key={phone}
          className={`w-[42%] max-w-[180px] rounded-[2rem] border-[5px] border-foreground/80 bg-background p-2.5 shadow-lg ${
            phone === 1 ? "mt-12" : "-mt-6"
          }`}
        >
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-foreground/30" />
          <div className="rounded-xl bg-foreground/5 p-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-foreground/10">
              <Sparkles className="size-4" />
            </div>
            <span className="mt-3 block h-2 w-4/5 rounded-full bg-foreground/70" />
            <span className="mt-1.5 block h-1.5 w-full rounded-full bg-muted-foreground/25" />
            <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-muted-foreground/25" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-border p-2">
              <span className="size-7 rounded-md bg-muted" />
              <span className="flex-1">
                <span className="block h-1.5 w-4/5 rounded-full bg-foreground/35" />
                <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-muted-foreground/20" />
              </span>
            </div>
            <div className="h-7 rounded-full bg-primary" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SaasIllustration() {
  return (
    <div className="min-h-[340px] rounded-2xl border border-border bg-background p-4 sm:p-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <span className="block h-2.5 w-24 rounded-full bg-foreground/70" />
          <span className="mt-2 block h-1.5 w-36 rounded-full bg-muted-foreground/20" />
        </div>
        <span className="flex size-8 items-center justify-center rounded-full bg-muted">
          <Sparkles className="size-4" />
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-xl border border-border p-3">
            <span className="block h-1.5 w-10 rounded-full bg-muted-foreground/25" />
            <span className="mt-3 block h-3 w-12 rounded-full bg-foreground/60" />
            <span className="mt-2 block h-1.5 w-8 rounded-full bg-muted-foreground/20" />
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[1.4fr_0.8fr] gap-3">
        <div className="rounded-xl border border-border p-4">
          <span className="block h-2 w-20 rounded-full bg-foreground/40" />
          <div className="mt-5 flex h-28 items-end gap-2">
            {[38, 58, 46, 72, 54, 90, 68, 100].map((height, index) => (
              <span
                key={index}
                className={`flex-1 rounded-t-sm ${
                  index === 5 ? "bg-foreground/65" : "bg-foreground/15"
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-2 rounded-xl border border-border p-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex items-center gap-2 border-b border-border pb-2 last:border-0">
              <span className="size-6 rounded-full bg-muted" />
              <span className="flex-1">
                <span className="block h-1.5 w-full rounded-full bg-foreground/30" />
                <span className="mt-1.5 block h-1 w-2/3 rounded-full bg-muted-foreground/20" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommerceIllustration() {
  return (
    <div className="min-h-[340px] rounded-2xl border border-border bg-background p-4 sm:p-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="text-xs font-semibold tracking-[0.2em]">STUDIO</span>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Search className="size-4" />
          <ShoppingBag className="size-4" />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto] items-end">
        <div>
          <span className="block h-3 w-36 rounded-full bg-foreground/70" />
          <span className="mt-2 block h-2 w-48 max-w-full rounded-full bg-muted-foreground/20" />
        </div>
        <span className="text-[10px] text-muted-foreground">VIEW ALL →</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {["bg-[#d9d4c9]", "bg-[#c6c1b6]", "bg-[#e6e2d9]"].map((tone, index) => (
          <div key={tone} className="min-w-0">
            <div className={`relative flex aspect-[0.8] items-center justify-center overflow-hidden rounded-xl ${tone}`}>
              <span className={`h-[58%] w-[48%] rounded-[35%_35%_18%_18%] bg-foreground/15 shadow-sm ${index === 1 ? "rotate-6" : "-rotate-3"}`} />
              {index === 2 && (
                <span className="absolute bottom-3 left-3 right-3 h-2 rounded-full bg-background/40" />
              )}
            </div>
            <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-foreground/40" />
            <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-muted-foreground/20" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/70 px-4 py-3">
        <span className="text-xs font-medium">Made for everyday living</span>
        <span className="flex size-7 items-center justify-center rounded-full bg-background">
          <ArrowRight className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

function InteriorIllustration() {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#e6e1d8] p-5 sm:p-7">
      <div className="absolute inset-x-0 top-0 h-[68%] bg-[linear-gradient(180deg,#eeeae2,#dfd9cf)]" />
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[#c4b8a7]" />
      <div className="absolute left-[12%] top-[13%] h-[39%] w-[30%] border-[7px] border-[#f4f1eb] bg-[linear-gradient(135deg,#d9e1df_0_48%,#b8c5c0_49%_51%,#e4e6df_52%)] shadow-sm" />
      <div className="absolute right-[13%] top-[16%] h-[33%] w-[25%] border border-[#b8afa2] bg-[#d6c6b1] p-2">
        <div className="h-full w-full border border-[#f2ede4]/70" />
      </div>
      <div className="absolute bottom-[18%] left-[20%] h-[19%] w-[54%] rounded-t-[2rem] bg-[#918a7f] shadow-lg" />
      <div className="absolute bottom-[14%] left-[16%] h-[14%] w-[62%] rounded-xl bg-[#a59c8e] shadow-md" />
      <div className="absolute bottom-[15%] left-[22%] h-[15%] w-2 bg-[#746e64]" />
      <div className="absolute bottom-[15%] right-[22%] h-[15%] w-2 bg-[#746e64]" />
      <div className="absolute bottom-[17%] right-[12%] flex h-[36%] w-[12%] flex-col items-center justify-end">
        <span className="z-10 h-4 w-4 rounded-full bg-[#71816f]" />
        <span className="-mt-1 h-8 w-5 -rotate-12 rounded-full bg-[#84917e]" />
        <span className="-mt-1 h-7 w-5 rotate-12 rounded-full bg-[#758571]" />
        <span className="h-8 w-1 bg-[#847967]" />
        <span className="h-4 w-7 rounded-b-md bg-[#a78e75]" />
      </div>
      <div className="absolute bottom-5 left-5 rounded-full border border-white/50 bg-background/80 px-3 py-2 text-[10px] font-medium text-foreground/70 backdrop-blur-sm">
        Warmth · balance · function
      </div>
    </div>
  );
}

function AiIllustration() {
  const nodes = [
    { x: 45, y: 40 },
    { x: 155, y: 28 },
    { x: 280, y: 42 },
    { x: 85, y: 120 },
    { x: 230, y: 120 },
    { x: 45, y: 210 },
    { x: 155, y: 218 },
    { x: 280, y: 205 },
  ];

  return (
    <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl bg-muted/50 p-6">
      <svg
        aria-hidden="true"
        viewBox="0 0 325 250"
        className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
      >
        <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5">
          {nodes.map((node, index) => (
            <line
              key={index}
              x1={node.x}
              y1={node.y}
              x2="162"
              y2="125"
            />
          ))}
          <line x1="45" y1="40" x2="155" y2="28" />
          <line x1="155" y1="28" x2="280" y2="42" />
          <line x1="45" y1="210" x2="155" y2="218" />
          <line x1="155" y1="218" x2="280" y2="205" />
        </g>
        {nodes.map((node, index) => (
          <circle
            key={index}
            cx={node.x}
            cy={node.y}
            r="5"
            fill="currentColor"
            fillOpacity="0.38"
          />
        ))}
      </svg>
      <div className="relative flex size-28 flex-col items-center justify-center rounded-3xl border border-border bg-background shadow-soft">
        <Sparkles className="size-7" />
        <span className="mt-2 text-[10px] font-medium">Useful AI</span>
      </div>
      <div className="absolute left-5 top-6 rounded-lg border border-border bg-background px-3 py-2 text-[10px] text-muted-foreground">
        Your data
      </div>
      <div className="absolute right-5 top-8 rounded-lg border border-border bg-background px-3 py-2 text-[10px] text-muted-foreground">
        Clear goals
      </div>
      <div className="absolute bottom-7 left-7 rounded-lg border border-border bg-background px-3 py-2 text-[10px] text-muted-foreground">
        Human review
      </div>
      <div className="absolute bottom-6 right-6 rounded-lg border border-border bg-background px-3 py-2 text-[10px] text-muted-foreground">
        Real workflow
      </div>
    </div>
  );
}

function SearchIllustration() {
  return (
    <div className="min-h-[340px] rounded-2xl border border-border bg-background p-5 sm:p-7">
      <div className="flex h-11 items-center gap-3 rounded-full border border-border px-4">
        <Search className="size-4 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          useful answers for your audience
        </span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_0.8fr]">
        <div className="space-y-3">
          {[0, 1, 2].map((result) => (
            <div key={result} className="rounded-xl border border-border p-3.5">
              <span className="block h-1.5 w-20 rounded-full bg-muted-foreground/25" />
              <span className="mt-2 block h-2 w-4/5 rounded-full bg-foreground/50" />
              <span className="mt-2 block h-1.5 w-full rounded-full bg-muted-foreground/15" />
              <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-muted-foreground/15" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-muted/50 p-4">
          <div>
            <span className="block h-2 w-20 rounded-full bg-foreground/45" />
            <span className="mt-2 block h-1.5 w-28 max-w-full rounded-full bg-muted-foreground/20" />
          </div>
          <div className="mt-6 flex h-32 items-end justify-around gap-2 border-b border-l border-foreground/15 px-2">
            {[35, 48, 42, 66, 58, 78, 70, 96].map((height, index) => (
              <span
                key={index}
                className={`w-3 rounded-t-sm ${
                  index > 4 ? "bg-foreground/55" : "bg-foreground/20"
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <span className="mt-3 text-[10px] text-muted-foreground">
            Measure · learn · refine
          </span>
        </div>
      </div>
    </div>
  );
}
