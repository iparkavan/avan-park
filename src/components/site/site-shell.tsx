"use client";

import { motion, useReducedMotion } from "framer-motion";

import { PageTitleText } from "@/components/site/page-title-text";
import { fadeUp } from "@/lib/animation";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  accent = "meaningful.",
}: PageIntroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
        {eyebrow}
      </p>

      <motion.h1
        variants={fadeUp}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="text-display whitespace-pre-line text-5xl font-semibold leading-tight md:text-6xl"
      >
        <PageTitleText text={title} accent={accent} />
      </motion.h1>

      <p className="mt-7 max-w-lg text-base leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
