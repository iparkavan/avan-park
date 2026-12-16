"use client";

import { useState, type FormEvent } from "react";

import { ArrowRight, CircleAlert, Send } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type FormStatus = "idle" | "not-configured";

const timelineOptions = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "flexible", label: "Flexible" },
];

export function ContactForm({
  idPrefix = "",
  layout = "default",
}: {
  idPrefix?: string;
  layout?: "default" | "modal";
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const fieldId = (id: string) => (idPrefix ? `${idPrefix}-${id}` : id);
  const isModal = layout === "modal";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("not-configured");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        isModal
          ? "flex min-h-0 flex-1 flex-col justify-between gap-y-1 sm:gap-y-3"
          : "space-y-5 sm:space-y-7"
      }
      aria-describedby={fieldId("form-connection-note")}
    >
      {/* Name and Email */}

      <div
        className={
          isModal
            ? "grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3"
            : "grid grid-cols-1 gap-4 sm:grid-cols-2"
        }
      >
        <div
          className={
            isModal ? "min-w-0 space-y-0.5 sm:space-y-1" : "min-w-0 space-y-2"
          }
        >
          <Label
            className={isModal ? "text-xs" : undefined}
            htmlFor={fieldId("full-name")}
          >
            {isModal ? "Your name" : "Full name"}
            {isModal && <span className="ml-1 text-destructive">*</span>}
          </Label>

          <Input
            id={fieldId("full-name")}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            minLength={2}
            className={isModal ? "h-8 text-xs sm:h-9 sm:text-sm" : undefined}
          />
        </div>

        <div
          className={
            isModal ? "min-w-0 space-y-0.5 sm:space-y-1" : "min-w-0 space-y-2"
          }
        >
          <Label
            className={isModal ? "text-xs" : undefined}
            htmlFor={fieldId("work-email")}
          >
            Work email
            {isModal && <span className="ml-1 text-destructive">*</span>}
          </Label>

          <Input
            id={fieldId("work-email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            className={isModal ? "h-8 text-xs sm:h-9 sm:text-sm" : undefined}
          />
        </div>
      </div>

      {/* Company */}

      <div
        className={
          isModal ? "space-y-0.5 sm:space-y-1" : "space-y-2"
        }
      >
        <Label
          className={isModal ? "text-xs" : undefined}
          htmlFor={fieldId("company")}
        >
          {isModal ? "Company or website" : "Company / organisation"}
          {!isModal && (
            <span className="font-normal text-muted-foreground">
              {" "}
              (optional)
            </span>
          )}
        </Label>

        <Input
          id={fieldId("company")}
          name="company"
          autoComplete="organization"
          placeholder={isModal ? "Company name or website" : "Where you work"}
          className={isModal ? "h-8 text-xs sm:h-9 sm:text-sm" : undefined}
        />
      </div>

      {/* Topic */}

      <div
        className={
          isModal
            ? "grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3"
            : "grid grid-cols-1 gap-4 sm:grid-cols-2"
        }
      >
        <div
          className={
            isModal ? "min-w-0 space-y-0.5 sm:space-y-1" : "min-w-0 space-y-2"
          }
        >
          <Label
            className={isModal ? "text-xs" : undefined}
            htmlFor={fieldId("topic")}
          >
            {isModal
              ? "What are you looking for?"
              : "What would you like to discuss?"}
            {isModal && <span className="ml-1 text-destructive">*</span>}
          </Label>

          <Select name="topic" required defaultValue={null}>
            <SelectTrigger
              id={fieldId("topic")}
              className={
                isModal
                  ? "h-8 w-full min-w-0 text-xs sm:h-9"
                  : "w-full"
              }
            >
              <SelectValue
                placeholder={isModal ? "Select a service" : "Select a topic"}
              />
            </SelectTrigger>
            <SelectContent>
              {isModal ? (
                <>
                  <SelectItem value="Website Design & Development">
                    Website Design &amp; Development
                  </SelectItem>
                  <SelectItem value="Mobile App Design">
                    Mobile App Design
                  </SelectItem>
                  <SelectItem value="SaaS & Web App Design">
                    SaaS &amp; Web App Design
                  </SelectItem>
                  <SelectItem value="eCommerce & Shopify Websites">
                    eCommerce &amp; Shopify Websites
                  </SelectItem>
                  <SelectItem value="Interior Design">
                    Interior Design
                  </SelectItem>
                  <SelectItem value="AI & Machine Learning Solutions">
                    AI &amp; Machine Learning Solutions
                  </SelectItem>
                  <SelectItem value="SEO & AI Search Optimisation">
                    SEO &amp; AI Search Optimisation
                  </SelectItem>
                  <SelectItem value="Something else">Something else</SelectItem>
                </>
              ) : (
                <>
                  <SelectItem value="Product development">
                    Product development
                  </SelectItem>
                  <SelectItem value="AI and intelligent systems">
                    AI and intelligent systems
                  </SelectItem>
                  <SelectItem value="Digital experience">
                    Digital experience
                  </SelectItem>
                  <SelectItem value="Partnership">Partnership</SelectItem>
                  <SelectItem value="Something else">Something else</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
        </div>

        {isModal && (
          <div className="min-w-0 space-y-0.5 sm:space-y-1">
            <Label className="text-xs" htmlFor={fieldId("timeline")}>
              Timeline
            </Label>
            <Select name="timeline" defaultValue="not-sure">
              <SelectTrigger
                id={fieldId("timeline")}
                className="h-8 w-full min-w-0 text-xs sm:h-9"
              >
                <SelectValue>
                  {(value: unknown) =>
                    timelineOptions.find((option) => option.value === value)
                      ?.label ?? ""
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {timelineOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Message */}

      <div
        className={
          isModal ? "space-y-0.5 sm:space-y-1" : "space-y-2"
        }
      >
        <Label
          className={isModal ? "text-xs" : undefined}
          htmlFor={fieldId("message")}
        >
          {isModal ? "What are you working on?" : "Project details / message"}
          {isModal && <span className="ml-1 text-destructive">*</span>}
        </Label>

        <Textarea
          id={fieldId("message")}
          name="message"
          placeholder={
            isModal
              ? "A little context about the challenge, project, or idea"
              : "A little context about what you have in mind…"
          }
          required
          minLength={20}
          rows={isModal ? 2 : 6}
          className={
            isModal
              ? "h-12 min-h-12 py-1.5 text-xs sm:h-16 sm:min-h-16 sm:text-sm"
              : undefined
          }
        />
      </div>

      {/* Submission status */}

      {status === "not-configured" && (
        <Alert
          variant={isModal ? "destructive" : "default"}
          className={isModal ? "p-2 text-xs" : undefined}
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" />

          <AlertDescription className={isModal ? "text-xs" : undefined}>
            This form isn&apos;t connected to a message service yet. No message
            was sent. Please configure a submission endpoint and contact details
            before accepting enquiries.
          </AlertDescription>
        </Alert>
      )}

      {/* Submit button */}

      <div
        className={
          isModal
            ? "flex flex-col gap-1 pt-0 sm:flex-row sm:items-center sm:gap-2 sm:pt-1"
            : "space-y-5 sm:space-y-7"
        }
      >
        <Button
          type="submit"
          variant="default"
          size={isModal ? "default" : "lg"}
          className={
            isModal
              ? "h-8 px-3 text-xs"
              : "w-full flex-row flex-nowrap gap-2 rounded-full px-5 sm:w-auto"
          }
        >
          <span className="whitespace-nowrap">
            {isModal ? "Submit" : "Send message"}
          </span>
          {isModal ? (
            <ArrowRight className="size-4 shrink-0" />
          ) : (
            <Send className="size-4 shrink-0" />
          )}
        </Button>

        <p
          id={fieldId("form-connection-note")}
          className={
            isModal
              ? "text-[10px] leading-3 text-muted-foreground sm:text-[11px] sm:leading-4"
              : "text-xs leading-5 text-muted-foreground"
          }
        >
          {isModal
            ? "Submissions are not connected yet; no message will be sent."
            : "Your details stay in this page; submission is not connected yet."}
        </p>
      </div>
    </form>
  );
}
