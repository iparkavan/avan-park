"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  ExternalLink,
  Eye,
  GitBranch,
  Layers3,
  Sparkles,
  Star,
} from "lucide-react";

import { PageTitleText } from "@/components/site/page-title-text";
import { SiteFooter } from "@/components/site/site-footer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { thikshayaAIWork, thikshayaMahendran } from "@/lib/ai-experience";
import { ease, fadeUp, stagger } from "@/lib/animation";
import { projects } from "@/lib/projects";

type ServiceSlug =
  | "all"
  | "saas-web-app-design"
  | "ai-machine-learning-solutions";

type WorkItem = {
  id: string;
  number: string;
  service: Exclude<ServiceSlug, "all">;
  serviceLabel: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: readonly string[];
  status?: string;
  author?: {
    name: string;
    role: string;
    avatar: string;
  };
  live?: string;
  github?: string;
  stats?: {
    stars: number;
    forks: number;
    views: number;
  };
};

const serviceTabs: Array<{
  value: ServiceSlug;
  label: string;
  href?: string;
  description: string;
  icon: typeof Sparkles;
}> = [
  {
    value: "all",
    label: "All",
    description:
      "Every featured AI initiative, software workflow, and SaaS product across our studio.",
    icon: Sparkles,
  },
  {
    value: "saas-web-app-design",
    label: "SaaS & Web App Design",
    href: "/saas-web-app-design",
    description:
      "Full-stack web applications, fintech concepts, learning management platforms, and real-time AI messaging products.",
    icon: Layers3,
  },
  {
    value: "ai-machine-learning-solutions",
    label: "AI & Machine Learning",
    href: "/ai-machine-learning-solutions",
    description:
      "Applied computer vision, synthetic data, RAG assistants, predictive healthcare models, and enterprise AI workflows by Thikshaya Mahendran.",
    icon: BrainCircuit,
  },
];

const aiWorkItems: WorkItem[] = thikshayaAIWork.map((work) => ({
  id: `ai-${work.number}`,
  number: work.number,
  service: "ai-machine-learning-solutions",
  serviceLabel: "AI & Machine Learning",
  category: work.category,
  title: work.title,
  description: work.description,
  image: work.image,
  imageAlt: work.imageAlt,
  tags: work.methods,
  author: {
    name: thikshayaMahendran.name,
    role: "AI & ML Team",
    avatar: "/images/Thikshaya Mahendren.webp",
  },
}));

const saasProjectItems: WorkItem[] = projects.map((project, index) => ({
  id: `project-${project.slug}`,
  number: String(index + 1).padStart(2, "0"),
  service: "saas-web-app-design",
  serviceLabel: "SaaS & Web App Design",
  category: project.category,
  title: project.title,
  description: project.description,
  image: project.preview,
  imageAlt: project.imageAlt,
  tags: project.technologies ?? ["Product Design", "UI/UX", "FinTech"],
  status: project.status,
  live: project.live,
  github: project.github,
  stats: project.stats,
}));

const allWorkItems: WorkItem[] = [...aiWorkItems, ...saasProjectItems];

function getItemsForTab(tab: ServiceSlug): WorkItem[] {
  if (tab === "all") return allWorkItems;
  return allWorkItems.filter((item) => item.service === tab);
}

function MagneticWorkCard({
  item,
  index,
  reducedMotion,
  onSelect,
}: {
  item: WorkItem;
  index: number;
  reducedMotion: boolean | null;
  onSelect: (item: WorkItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const spotlightX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${spotlightX} ${spotlightY}, oklch(0.56 0.15 184 / 0.14), transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      layout
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 24, scale: 0.96, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={
        reducedMotion
          ? undefined
          : { opacity: 0, y: -12, scale: 0.96, filter: "blur(4px)" }
      }
      transition={{
        duration: 0.4,
        delay: reducedMotion ? 0 : Math.min(index * 0.04, 0.3),
        ease,
        layout: { type: "spring", stiffness: 300, damping: 28 },
      }}
      style={reducedMotion ? undefined : { perspective: 1100 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        whileHover={reducedMotion ? undefined : { y: -5 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="group/work relative h-full"
      >
        <Card
          size="sm"
          className="relative h-full justify-between gap-0 overflow-hidden bg-card/90 py-0 shadow-soft backdrop-blur-md transition-shadow duration-500 group-hover/work:ring-primary/45 group-hover/work:shadow-[0_20px_50px_-24px_oklch(0.56_0.15_184_/_0.35)]"
        >
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBackground }}
              className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/work:opacity-100"
            />
          )}

          <button
            type="button"
            onClick={() => onSelect(item)}
            className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover/work:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-70 transition-opacity duration-300 group-hover/work:opacity-85"
              />
              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover/work:translate-x-full"
                />
              )}

              <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                <Badge
                  variant="secondary"
                  className="rounded-md border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-md"
                >
                  {item.number}
                </Badge>
                {item.status && (
                  <Badge
                    variant="secondary"
                    className="rounded-md border-white/15 bg-black/65 px-2 py-0.5 text-[10px] text-white backdrop-blur-md"
                  >
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    {item.status}
                  </Badge>
                )}
              </div>

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-white/85">
                  {item.serviceLabel}
                </span>
                <span className="inline-flex shrink-0 translate-y-1 items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/work:translate-y-0 group-hover/work:opacity-100">
                  Inspect
                  <ArrowUpRight className="size-3" />
                </span>
              </div>
            </div>

            <CardHeader className="px-4 pb-2 pt-3.5">
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                {item.category}
              </p>
              <CardTitle className="mt-1 line-clamp-1 text-base font-semibold tracking-tight transition-colors group-hover/work:text-primary">
                {item.title}
              </CardTitle>
              <CardDescription className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                {item.description}
              </CardDescription>
            </CardHeader>
          </button>

          <CardContent className="px-4 pb-3 pt-0">
            <div className="flex flex-wrap gap-1">
              {item.tags.slice(0, 3).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="rounded-md bg-muted/80 px-2 py-0.5 text-[10px] font-normal text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
              {item.tags.length > 3 && (
                <Badge
                  variant="outline"
                  className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  +{item.tags.length - 3}
                </Badge>
              )}
            </div>
          </CardContent>

          <CardFooter className="mt-auto flex items-center justify-between gap-2 border-t border-border/80 px-4 py-2.5">
            {item.author ? (
              <div className="flex min-w-0 items-center gap-2">
                <span className="relative size-6 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                  <Image
                    src={item.author.avatar}
                    alt={item.author.name}
                    fill
                    sizes="24px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="truncate text-xs font-medium text-foreground">
                  {item.author.name}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-muted-foreground">
                {item.stats ? (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-primary" />
                      {item.stats.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitBranch className="size-3" />
                      {item.stats.forks}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="size-3" />
                      {item.stats.views}
                    </span>
                  </>
                ) : (
                  <span className="text-xs">AvanPark Studio</span>
                )}
              </div>
            )}

            <div className="flex shrink-0 items-center gap-1.5">
              {item.live && (
                <a
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "default",
                    size: "xs",
                  })}
                >
                  Live
                  <ExternalLink className="size-3" />
                </a>
              )}
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "outline",
                    size: "xs",
                  })}
                >
                  Code
                  <Code2 className="size-3" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelect(item)}
                className={buttonVariants({
                  variant: "ghost",
                  size: "xs",
                  className: "cursor-pointer text-primary",
                })}
              >
                Details
                <ArrowUpRight className="size-3" />
              </button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function WorkPage() {
  const [activeTab, setActiveTab] = useState<ServiceSlug>("all");
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const activeService =
    serviceTabs.find((tab) => tab.value === activeTab) ?? serviceTabs[0];
  const visibleItems = getItemsForTab(activeTab);

  return (
    <>
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-brand-gradient"
        />
      )}

      <main className="relative overflow-hidden bg-background text-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[linear-gradient(to_right,oklch(0.56_0.15_184_/_0.05)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.56_0.15_184_/_0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
        />

        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0.12, 0.22, 0.12],
              scale: [1, 1.08, 1],
              x: [0, 18, 0],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full bg-brand-gradient opacity-15 blur-3xl"
          />
        )}

        <section className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 md:px-10 md:pb-12 md:pt-28">
          <motion.div
            variants={stagger}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="show"
            className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
          >
            <motion.div variants={fadeUp} className="max-w-3xl">
              <Badge
                variant="outline"
                className="mb-4 rounded-md border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary"
              >
                <Sparkles className="size-3" />
                AvanPark Work Index
              </Badge>
              <h1 className="text-display text-4xl font-semibold sm:text-5xl md:text-6xl">
                <PageTitleText text="Explore Our Work" accent="Work" />
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Browse intelligent systems, applied research, and full-stack
                digital products—filtered across our studio capabilities.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-3 sm:gap-4"
            >
              {[
                { value: `${allWorkItems.length}`, label: "Published Works" },
                { value: `${aiWorkItems.length}`, label: "AI & ML Systems" },
                { value: `${saasProjectItems.length}`, label: "SaaS & Web Apps" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="rounded-xl border border-border bg-card/85 px-4 py-3 shadow-soft backdrop-blur-sm"
                >
                  <span className="block font-mono text-xl font-semibold text-brand-gradient sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground sm:text-xs">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section className="relative mx-auto max-w-7xl px-5 pb-24 md:px-10 md:pb-32">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as ServiceSlug)}
            className="gap-6"
          >
            <div className="flex flex-col gap-3">
              <div className="overflow-x-auto pb-1">
                <TabsList className="inline-flex h-9 w-max items-center rounded-lg border border-border/80 bg-muted p-[3px]">
                  {serviceTabs.map((tab) => {
                    const Icon = tab.icon;
                    const count = getItemsForTab(tab.value).length;
                    const isActive = activeTab === tab.value;

                    return (
                      <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="relative h-full flex-none cursor-pointer gap-2 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors data-active:bg-transparent data-active:shadow-none dark:data-active:bg-transparent sm:text-sm"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="work-service-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-border/80"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          <Icon
                            className={`size-3.5 ${
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                          <span>{tab.label}</span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                              isActive
                                ? "bg-primary/12 text-primary"
                                : "bg-background/80 text-muted-foreground"
                            }`}
                          >
                            {count}
                          </span>
                        </span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.value}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease }}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border/80 bg-card/60 px-4 py-2.5 text-xs text-muted-foreground sm:text-sm"
                >
                  <p className="max-w-3xl">{activeService.description}</p>
                  {activeService.href && (
                    <Link
                      href={activeService.href}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-primary/75"
                    >
                      View service overview
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <TabsContent value={activeTab} className="mt-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  <AnimatePresence mode="popLayout">
                    {visibleItems.map((item, index) => (
                      <MagneticWorkCard
                        key={item.id}
                        item={item}
                        index={index}
                        reducedMotion={shouldReduceMotion}
                        onSelect={setSelectedWork}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Dialog
        open={Boolean(selectedWork)}
        onOpenChange={(open) => {
          if (!open) setSelectedWork(null);
        }}
      >
        <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-1.5rem)] max-w-2xl gap-0 overflow-y-auto rounded-xl border border-border/80 bg-background/95 p-0 shadow-2xl backdrop-blur-2xl sm:max-w-2xl">
          {selectedWork && (
            <motion.div
              key={selectedWork.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 14, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.32, ease }}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <Image
                  src={selectedWork.image}
                  alt={selectedWork.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"
                />
                <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2 pr-12">
                  <Badge
                    variant="secondary"
                    className="rounded-md border-white/15 bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-md"
                  >
                    {selectedWork.number}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-md border-white/15 bg-black/65 px-2.5 py-0.5 text-[11px] text-white backdrop-blur-md"
                  >
                    {selectedWork.serviceLabel}
                  </Badge>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {selectedWork.category}
                  </p>
                  <DialogTitle className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
                    {selectedWork.title}
                  </DialogTitle>
                  <DialogDescription className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {selectedWork.description}
                  </DialogDescription>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Methods &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedWork.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md px-2.5 py-0.5 text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedWork.live && (
                      <a
                        href={selectedWork.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "default",
                          size: "sm",
                        })}
                      >
                        Live Demo
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    {selectedWork.github && (
                      <a
                        href={selectedWork.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        View Code
                        <Code2 className="size-3.5" />
                      </a>
                    )}
                    <Link
                      href={`/${selectedWork.service}`}
                      onClick={() => setSelectedWork(null)}
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      Explore {selectedWork.serviceLabel}
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>

                  <DialogClose
                    render={
                      <button
                        type="button"
                        className={buttonVariants({
                          variant: "ghost",
                          size: "sm",
                          className: "cursor-pointer",
                        })}
                      />
                    }
                  >
                    Close
                  </DialogClose>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>

      <SiteFooter />
    </>
  );
}
