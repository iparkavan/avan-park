"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/animation";
import { projects, type Project } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Selected work
            </p>

            <h2 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
              Ideas taking shape.
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              A collection of ideas, experiments, and products we&apos;re bringing
              to life.
            </p>
          </div>

          <Link
            href="/projects"
            className={buttonVariants({
              variant: "outline",
              className: "flex-row flex-nowrap gap-2 rounded-full px-5",
            })}
          >
            <span className="whitespace-nowrap">View all projects</span>
            <ArrowUpRight className="size-4 shrink-0" />
          </Link>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      className="group overflow-hidden rounded-3xl border border-border bg-card transition-shadow duration-300 hover:shadow-soft"
    >
      <div className="relative aspect-[5/3] overflow-hidden bg-muted">
        <Image
          src={project.preview}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-obsidian/90 px-3.5 py-2 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm">
          {project.status}
        </span>

        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-background text-foreground shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="min-h-40 bg-card p-6 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">
            {project.title}
          </h3>
          <span className="pt-1 text-sm text-muted-foreground">
            {project.number}
          </span>
        </div>

        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {project.category}
        </p>

        <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
          View project
          <ArrowUpRight className="size-4" />
        </p>
      </div>
    </motion.article>
  );
}
