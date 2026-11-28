"use client";

import { useState, type FormEvent } from "react";

import { CircleAlert, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormStatus = "idle" | "not-configured";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("not-configured");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7"
      aria-describedby="form-connection-note"
    >
      {/* Name and Email */}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full-name" className="text-foreground/80">
            Full name
          </Label>

          <Input
            id="full-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            minLength={2}
            className="h-12 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="work-email" className="text-foreground/80">
            Work email
          </Label>

          <Input
            id="work-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            className="h-12 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50"
          />
        </div>
      </div>

      {/* Company */}

      <div className="space-y-2">
        <Label htmlFor="company" className="text-foreground/80">
          Company / organisation{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>

        <Input
          id="company"
          name="company"
          autoComplete="organization"
          placeholder="Where you work"
          className="h-12 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50"
        />
      </div>

      {/* Topic */}

      <div className="space-y-2">
        <Label htmlFor="topic" className="text-foreground/80">
          What would you like to discuss?
        </Label>

        <select
          id="topic"
          name="topic"
          required
          defaultValue=""
          className="h-12 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <option value="" disabled>
            Select a topic
          </option>

          <option>Product development</option>
          <option>AI and intelligent systems</option>
          <option>Digital experience</option>
          <option>Partnership</option>
          <option>Something else</option>
        </select>
      </div>

      {/* Message */}

      <div className="space-y-2">
        <Label htmlFor="message" className="text-foreground/80">
          Project details / message
        </Label>

        <Textarea
          id="message"
          name="message"
          placeholder="A little context about what you have in mind…"
          required
          minLength={20}
          rows={6}
          className="min-h-32 resize-y rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50"
        />
      </div>

      {/* Submission status */}

      {status === "not-configured" && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-border bg-muted/50 p-4 text-sm leading-6 text-foreground/80"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" />

          <p>
            This form isn&apos;t connected to a message service yet. No message was
            sent. Please configure a submission endpoint and contact details
            before accepting enquiries.
          </p>
        </div>
      )}

      {/* Submit button */}

      <Button
        type="submit"
        variant="hero"
        size="lg"
        className="flex-row flex-nowrap gap-2 rounded-full px-5"
      >
        <span className="whitespace-nowrap">Send message</span>
        <Send className="size-4 shrink-0" />
      </Button>

      <p
        id="form-connection-note"
        className="text-xs leading-5 text-muted-foreground"
      >
        Your details stay in this page; submission is not connected yet.
      </p>
    </form>
  );
}
