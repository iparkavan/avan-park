import type { Metadata } from "next";

import { ArrowRight, MapPin } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { PageIntro } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Contact — AvanPark",

  description:
    "Have a product idea or collaboration in mind? Start a conversation with AvanPark.",

  openGraph: {
    title: "Contact AvanPark",

    description:
      "Whether you have a product idea, a collaboration opportunity, or simply want to connect, we'd love to hear from you.",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function ContactPage() {
  return (
    <>
      <main className="bg-background text-foreground">
        <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl gap-14 px-5 pb-20 pt-16 md:min-h-[calc(100svh-5rem)] md:px-10 md:pb-24 md:pt-20 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="lg:sticky lg:top-32 lg:self-start">
            <PageIntro
              eyebrow="Get in touch"
              title={"Have an idea?\nLet's build something meaningful."}
              description="Whether you have a product idea, a collaboration opportunity, or simply want to connect, we'd love to hear from you."
            />

            <div className="mt-12 border-t border-border pt-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 size-4 text-muted-foreground" />

                <div>
                  <p className="text-sm font-medium">Location</p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Not configured
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </p>

                  <p className="mt-2 text-sm text-foreground/80">
                    Not configured
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Social
                  </p>

                  <p className="mt-2 text-sm text-foreground/80">
                    LinkedIn · not configured
                  </p>

                  <p className="mt-1 text-sm text-foreground/80">
                    GitHub · not configured
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-border pt-8 lg:border-t-0 lg:pt-0">
            <ContactForm />
          </section>
        </div>

        <div className="border-t border-border">
          <p className="mx-auto max-w-7xl px-5 py-8 text-sm text-muted-foreground md:px-10">
            Good things start with a conversation.
            <ArrowRight className="ml-2 inline size-4" />
          </p>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
