import type { Metadata } from "next";

import "./globals.css";

import { Geist, Geist_Mono, IBM_Plex_Sans, Source_Sans_3 } from "next/font/google";
import { ContactModalProvider } from "@/components/contact/contact-modal";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/site/theme-provider";
import { cn } from "@/lib/utils";

const sourceSans3Heading = Source_Sans_3({subsets:['latin'],variable:'--font-heading'});

const ibmPlexSans = IBM_Plex_Sans({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.avan-park.com"),
  title: "AvanPark — Technology, thoughtfully built",

  description:
    "AvanPark builds thoughtful software products and digital experiences that simplify complexity and move ideas forward.",

  openGraph: {
    title: "AvanPark — Technology, thoughtfully built",

    description:
      "Thoughtful engineering, purposeful innovation, exceptional digital experiences.",

    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1280,
        height: 1280,
        alt: "AvanPark logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(geistSans.variable, geistMono.variable, "font-sans", ibmPlexSans.variable, sourceSans3Heading.variable)}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="icon"
          href="/favicon-light.ico"
          media="(prefers-color-scheme: light)"
        />

        <link
          rel="icon"
          href="/favicon-dark.ico"
          media="(prefers-color-scheme: dark)"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ContactModalProvider>
            <SiteHeader />
            {children}
          </ContactModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
