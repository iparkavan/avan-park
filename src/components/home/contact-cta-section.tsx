import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ContactCTASection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 pb-24 md:px-10 md:pb-32"
    >
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-primary px-7 py-12 text-primary-foreground md:flex-row md:items-end md:px-14 md:py-16">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-primary-foreground/55">
            Have something in mind?
          </p>

          <h2 className="text-display max-w-3xl text-5xl font-semibold md:text-6xl">
            Good things start with a conversation.
          </h2>
        </div>

        <Button
          variant="hero"
          size="lg"
          className="flex-row flex-nowrap gap-2 px-5"
          render={<Link href="/contact" />}
        >
          <span className="whitespace-nowrap">Let&apos;s talk</span>
          <ArrowRight className="size-4 shrink-0" />
        </Button>
      </div>
    </section>
  );
}
