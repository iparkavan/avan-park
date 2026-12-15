"use client";

import {
  createContext,
  useContext,
  useState,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import type { VariantProps } from "class-variance-authority";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/common/logo";
import AvanParkNameLogo from "@/common/avanpark-name";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ContactForm } from "@/components/contact/contact-form";
import Link from "next/link";

const ContactModalContext = createContext(false);

type ContactModalTriggerProps = {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
};

export function ContactModalTrigger({
  children,
  className,
  onClick,
  variant,
  size,
}: ContactModalTriggerProps) {
  const context = useContext(ContactModalContext);

  if (!context) {
    throw new Error(
      "ContactModalTrigger must be used within ContactModalProvider",
    );
  }

  return (
    <DialogTrigger
      render={
        <button
          type="button"
          aria-haspopup="dialog"
          className={buttonVariants({
            variant: variant ?? "ghost",
            size: size ?? "default",
            className: cn(
              "cursor-pointer",
              !(variant || size) && "h-auto justify-start rounded-none px-0",
              className,
            ),
          })}
          onClick={onClick}
        />
      }
    >
      {children}
    </DialogTrigger>
  );
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <ContactModalContext.Provider value={true}>
        {children}

        <DialogContent
          className="
            w-[calc(100vw-2rem)]
            max-w-[974px]
            h-[min(566px,calc(100dvh-2rem))]
            max-h-[calc(100dvh-2rem)]
            gap-0
            overflow-hidden
            border-0
            bg-background
            p-0
            shadow-2xl
            sm:max-w-[974px]
          "
        >
          <div className="grid h-full min-h-0 grid-cols-1 md:grid-cols-[48%_52%]">
            {/* LEFT PANEL */}
            <aside
              className="
                relative
                hidden
                h-full
                flex-col
                justify-between
                overflow-hidden
                bg-[#171717]
                px-7
                py-7
                text-white
                md:flex
                lg:px-10
              "
            >
              {/* Background decoration */}
              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

              {/* Top content */}
              <div className="relative z-10">
                <h2 className="max-w-sm text-[30px] font-medium leading-[1.15] tracking-tight lg:text-[34px]">
                  Let's Discuss Your Project
                </h2>
              </div>

              {/* Project process */}
              <div className="relative z-10 my-auto w-full space-y-0">
                <div className="flex items-center gap-3 border-b border-white/15 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-blue-600 text-sm font-semibold">
                    1
                  </span>

                  <p className="text-[13px] font-medium leading-5 lg:text-sm">
                    Share Your Brief Or Current Website
                  </p>
                </div>

                <div className="flex items-center gap-3 border-b border-white/15 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-blue-600 text-sm font-semibold">
                    2
                  </span>

                  <p className="text-[13px] font-medium leading-5 lg:text-sm">
                    Discuss The Scope With Our Team
                  </p>
                </div>

                <div className="flex items-center gap-3 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-blue-600 text-sm font-semibold">
                    3
                  </span>

                  <p className="text-[13px] font-medium leading-5 lg:text-sm">
                    Agree Deliverables And Next Steps
                  </p>
                </div>
              </div>

              {/* Bottom branding */}
              <div className="relative z-10 mt-auto border-t border-white/15 pt-5">
                <p className="text-xs font-medium tracking-wide text-neutral-400">
                  Technology, thoughtfully built.
                </p>

                {/* <p className="mt-3 text-xl font-semibold tracking-tight">
                  AVANPARK<span className="text-blue-500">.</span>
                </p> */}
                <Link
                  href="/#home"
                  aria-label="AvanPark home"
                  className="flex min-w-0 items-center gap-2 sm:gap-3"
                >
                  <motion.span
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { rotate: -8, scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  >
                    <Logo
                      width={10}
                      height={12}
                      className="h-8 w-auto sm:h-9 md:h-12"
                    />
                  </motion.span>
                  <motion.span
                    whileHover={shouldReduceMotion ? undefined : { x: 2 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  >
                    <AvanParkNameLogo
                      width={180}
                      className="text-white w-24 sm:w-32 md:w-[180px]"
                    />
                  </motion.span>
                </Link>
              </div>
            </aside>

            {/* RIGHT PANEL */}
            <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden px-5 py-5 sm:px-8 sm:py-6">
              {/* Form heading */}
              <DialogHeader className="mb-4 space-y-1.5 text-left">
                <DialogTitle className="text-xl font-medium tracking-tight sm:text-2xl">
                  Tell us about your project
                </DialogTitle>

                <DialogDescription className="text-xs leading-5">
                  Share a little about what you&apos;re working on and
                  we&apos;ll be in touch to discuss next steps.
                </DialogDescription>
              </DialogHeader>

              <ContactForm idPrefix="contact-modal" layout="modal" />
            </div>
          </div>
        </DialogContent>
      </ContactModalContext.Provider>
    </Dialog>
  );
}
