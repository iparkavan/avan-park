"use client";

import { fadeUp, stagger } from "@/lib/animation";
import { capabilities } from "@/lib/home";
import { motion } from "framer-motion";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"
    >
      {/* Section heading */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mb-12 grid gap-7 md:mb-14 md:grid-cols-[1.25fr_0.75fr] md:items-end"
      >
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
            What we build
          </p>

          <h2 className="text-display max-w-2xl text-4xl font-semibold sm:text-5xl md:text-6xl">
            Engineering ideas into reality.
          </h2>
        </div>

        <p className="max-w-md leading-7 text-muted-foreground md:justify-self-end">
          We combine thoughtful design and modern engineering to turn ambitious
          ideas into reliable digital products.
        </p>
      </motion.div>

      {/* Capability cards */}

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-5 md:grid-cols-3"
      >
        {capabilities.map(({ number, icon: Icon, title, text }) => (
          <motion.article
            key={number}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group relative min-h-72 overflow-hidden rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-titanium/40 md:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-500 group-hover:scale-x-100"
            />

            <div className="mb-16 flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                {number}
              </span>

              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background text-titanium transition-colors duration-300 group-hover:border-foreground/20 group-hover:text-foreground">
                <Icon className="size-5" />
              </span>
            </div>

            <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {text}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
