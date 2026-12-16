"use client";

import Image from "next/image";
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Eye,
  GitBranch,
  Sparkles,
  Star,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SiteFooter } from "@/components/site/site-footer";
import { PageTitleText } from "@/components/site/page-title-text";
import { buttonVariants } from "@/components/ui/button";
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
              A look at live applications and concepts in development—from
              commerce and learning experiences to connected technology and
              personal finance.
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
                  Selected projects and concepts
                </p>
                <h2 className="text-display text-3xl font-semibold sm:text-4xl">
                  From live products to new concepts.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Explore live applications alongside concepts in development.
                Each project includes its status, technology stack, and links
                where available.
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
            className="grid gap-20 md:gap-28"
          >
            {projects.map((project, index) => {
              const actions = [
                ...(project.live
                  ? [
                      {
                        href: project.live,
                        icon: ExternalLink,
                        imageLabel: "Live Demo",
                        label: "Live demo",
                        variant: "default" as const,
                      },
                    ]
                  : []),
                ...(project.github
                  ? [
                      {
                        href: project.github,
                        icon: Code2,
                        imageLabel: "Code",
                        label: "View code",
                        variant: "outline" as const,
                      },
                    ]
                  : []),
              ];

              return (
                <motion.article
                  key={project.slug}
                  variants={fadeUp}
                  className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16"
                >
                  <div
                    className={`relative ${
                      index % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <div className="group/image relative aspect-[2/1] overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-soft">
                      <div className="relative size-full overflow-hidden rounded-xl">
                        <Image
                          src={project.preview}
                          alt={project.imageAlt}
                          fill
                          unoptimized={project.preview.startsWith("http")}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover/image:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full border border-border/60 bg-background/90 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-sm">
                          {project.status}
                        </span>
                        {actions.length > 0 && (
                          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover/image:opacity-100 group-focus-within/image:opacity-100">
                            {actions.map((action) => {
                              const Icon = action.icon;

                              return (
                                <a
                                  key={action.label}
                                  href={action.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={buttonVariants({
                                    variant: action.variant,
                                    size: "sm",
                                  })}
                                >
                                  <Icon
                                    className="size-4"
                                    aria-hidden="true"
                                  />
                                  {action.imageLabel}
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                    {project.stats && (
                      <div className="mt-5 flex justify-center gap-6 text-sm text-muted-foreground">
                        <span
                          aria-label={`${project.stats.stars} stars`}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Star className="size-4" aria-hidden="true" />
                          <span aria-hidden="true">{project.stats.stars}</span>
                        </span>
                        <span
                          aria-label={`${project.stats.forks} forks`}
                          className="inline-flex items-center gap-1.5"
                        >
                          <GitBranch className="size-4" aria-hidden="true" />
                          <span aria-hidden="true">{project.stats.forks}</span>
                        </span>
                        <span
                          aria-label={`${project.stats.views} views`}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Eye className="size-4" aria-hidden="true" />
                          <span aria-hidden="true">
                            {project.stats.views.toLocaleString()}
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`space-y-5 ${
                      index % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {project.category}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 leading-7 text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.focus && (
                      <p className="border-t border-border pt-4 text-sm">
                        <span className="font-medium">Exploring: </span>
                        <span className="text-muted-foreground">
                          {project.focus}
                        </span>
                      </p>
                    )}
                    {actions.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {actions.map((action) => {
                          const Icon = action.icon;

                          return (
                            <a
                              key={action.label}
                              href={action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={buttonVariants({
                                variant: action.variant,
                                size: "default",
                              })}
                            >
                              <Icon className="size-4" aria-hidden="true" />
                              {action.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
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
