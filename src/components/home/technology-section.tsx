"use client";

import { fadeUp } from "@/lib/animation";
import { technologyGroups } from "@/lib/home";
import { motion } from "framer-motion";

export function TechnologySection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr]">
        {/* Heading */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Our toolkit
          </p>

          <h2 className="text-display text-4xl font-semibold sm:text-5xl">
            Built with modern technology.
          </h2>

          <p className="mt-5 leading-7 text-muted-foreground">
            We use reliable, modern technologies to build scalable,
            maintainable, and high-performance digital products.
          </p>
        </motion.div>

        {/* Technology groups */}

        <div className="grid gap-4 sm:grid-cols-3">
          {technologyGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {group.title}
              </p>

              <ul className="space-y-3">
                {group.items.map((technology) => (
                  <li
                    key={technology}
                    className="border-t border-border pt-3 text-base font-medium"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        Technologies shown are part of our toolkit; individual projects use the
        stack suited to their needs.
      </p>
    </section>
  );
}
