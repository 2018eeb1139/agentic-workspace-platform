import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Columns3,
  FileText,
  Workflow,
} from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { landingCopy, type LandingFeatureId } from "./_data/landing";

const featureIcons = {
  canvas: Workflow,
  docs: FileText,
  "team-board": Columns3,
};

export default function Home() {
  const { hero, audience, features, howItWorks, pricing, closing, footer } =
    landingCopy;

  return (
    <>
      <main>
      <section className="topo-bg flex min-h-[calc(100svh-4.5rem)] items-center">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center">
          <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-primary uppercase">
            <span aria-hidden className="size-1.5 rotate-45 bg-primary" />
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
            {hero.title.before}{" "}
            <span className="text-primary">{hero.title.emphasis}</span>{" "}
            {hero.title.after}
          </h1>
          <p className="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            {hero.description}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="h-11 px-5">
              <Link href="/signup">{hero.primaryAction}</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 px-5">
              <Link href="#how-it-works">{hero.secondaryAction}</Link>
            </Button>
          </div>
          <div className="survey-frame scroll-tilt mt-16 w-full max-w-5xl">
            <div className="overflow-hidden rounded-xl border border-border/70 bg-card/60 shadow-2xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={hero.videoLabel}
                className="block aspect-video w-full object-cover"
                src="/videos/hero.webm"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label={audience.label}
        className="border-y border-border/70 bg-card/30 px-6 py-6"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-center text-sm text-muted-foreground">
            {audience.label}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {audience.groups.map((group) => (
              <li
                className="flex items-center gap-2 text-sm font-medium"
                key={group}
              >
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-primary/80"
                />
                {group}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32" id="product">
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              {features.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance sm:text-5xl">
              {features.title}
            </h2>
          </header>

          <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28">
            {features.items.map((feature, index) => {
              const Icon = featureIcons[feature.id];

              return (
                <article
                  className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
                  key={feature.id}
                >
                  <div className={index % 2 === 1 ? "md:order-2" : undefined}>
                    <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon aria-hidden className="size-5" />
                    </div>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight sm:text-3xl">
                      {feature.title}
                    </h3>
                    <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                      {feature.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {feature.bullets.map((bullet) => (
                        <li
                          className="flex items-start gap-3 text-sm leading-6 text-foreground/90"
                          key={bullet}
                        >
                          <Check
                            aria-hidden
                            className="mt-1 size-4 shrink-0 text-primary"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={index % 2 === 1 ? "md:order-1" : undefined}>
                    <SurfaceMockup surface={feature.id} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-it-works-title"
        className="border-y border-border/70 bg-card/25 px-6 py-24 sm:py-32"
        id="how-it-works"
      >
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              {howItWorks.eyebrow}
            </p>
            <h2
              className="mt-4 text-3xl font-medium tracking-tight sm:text-5xl"
              id="how-it-works-title"
            >
              {howItWorks.title}
            </h2>
            <p className="mt-4 leading-7 text-pretty text-muted-foreground">
              {howItWorks.description}
            </p>
          </header>

          <div className="relative mt-14 md:mt-20">
            <div
              aria-hidden="true"
              className="absolute top-8 right-[16%] left-[16%] hidden border-t border-dashed border-primary/40 md:block"
            />
            <div
              aria-hidden="true"
              className="absolute top-12 bottom-12 left-12 border-l border-dashed border-primary/40 sm:left-14 md:hidden"
            />
            <ol className="relative grid gap-8 md:grid-cols-3 md:gap-10">
              {howItWorks.steps.map((step, index) => (
                <li
                  className="relative flex gap-5 rounded-2xl border border-border/70 bg-background/70 p-5 text-left sm:p-7 md:flex-col md:items-center md:border-0 md:bg-transparent md:p-0 md:text-center"
                  key={step.title}
                >
                  <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-sm text-primary shadow-[0_0_0_8px_var(--background)] md:size-16">
                    0{index + 1}
                  </span>
                  <div className="pt-1 md:pt-0">
                    <h3 className="text-lg font-medium sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="pricing-title"
        className="px-6 py-24 sm:py-32"
        id="pricing"
      >
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-card/40 px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
            {pricing.eyebrow}
          </p>
          <h2
            className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl"
            id="pricing-title"
          >
            {pricing.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-muted-foreground">
            {pricing.description}
          </p>
          <div className="mx-auto mt-8 inline-flex rounded-full border border-border bg-background px-4 py-2 font-mono text-xs text-muted-foreground">
            {pricing.placeholder}
          </div>
        </div>
      </section>

      <section className="topo-bg relative isolate overflow-hidden px-6 py-20 sm:py-28">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          <Image
            alt={closing.mascotAlt}
            className="mb-6 size-24 object-contain sm:size-32"
            height={160}
            src="/brand/mascot-dark.png"
            width={160}
          />
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
            {closing.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight text-balance sm:text-5xl">
            {closing.title}
          </h2>
          <p className="mt-4 max-w-xl text-pretty leading-7 text-muted-foreground">
            {closing.description}
          </p>
          <Button asChild className="mt-8 h-11 px-5">
            <Link href="/signup">{closing.action}</Link>
          </Button>
        </div>
      </section>
      </main>
      <footer className="border-t border-border/70 px-6 py-6">
        <p className="text-center text-sm text-muted-foreground">
          {footer.credit}
        </p>
      </footer>
    </>
  );
}

function SurfaceMockup({ surface }: { surface: LandingFeatureId }) {
  switch (surface) {
    case "canvas":
      return <CanvasMockup />;
    case "docs":
      return <DocsMockup />;
    case "team-board":
      return <TeamBoardMockup />;
  }
}

function MockWindow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#18181c] shadow-2xl"
    >
      <div className="flex h-11 items-center gap-3 border-b border-white/10 px-4">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
        </div>
        <p className="min-w-0 flex-1 truncate text-left font-mono text-[10px] text-white/55">
          {title}
        </p>
        <span className="size-1.5 rounded-full bg-primary" />
      </div>
      {children}
    </div>
  );
}

function CanvasMockup() {
  const mockup = landingCopy.mockups.canvas;

  return (
    <MockWindow title={mockup.windowTitle}>
      <div className="min-h-64 bg-[#141417] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="size-5 rounded bg-white/5" />
            <span className="size-5 rounded bg-white/5" />
            <span className="size-5 rounded bg-white/5" />
          </div>
          <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] text-white/45">
            {mockup.zoom}
          </span>
        </div>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 sm:gap-2">
          {mockup.nodes.map((node, index) => (
            <Fragment key={node.title}>
              <div className="min-w-0 rounded-lg border border-white/10 bg-[#222226] p-2.5 text-left sm:p-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="truncate text-[10px] font-medium text-white sm:text-xs">
                    {node.title}
                  </p>
                </div>
                <p className="mt-1 truncate font-mono text-[8px] text-white/45 sm:text-[9px]">
                  {node.detail}
                </p>
              </div>
              {index < mockup.nodes.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="size-3 text-primary/80 sm:size-4"
                />
              )}
            </Fragment>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <span className="rounded-full bg-primary px-3 py-1.5 text-[9px] font-medium text-primary-foreground">
            {mockup.activity}
          </span>
        </div>
      </div>
    </MockWindow>
  );
}

function DocsMockup() {
  const mockup = landingCopy.mockups.docs;

  return (
    <MockWindow title={mockup.windowTitle}>
      <div className="min-h-64 bg-[#141417] p-5 sm:p-7">
        <div className="flex gap-2 border-b border-white/10 pb-3">
          {mockup.tabs.map((tab, index) => (
            <span
              className={
                index === 0
                  ? "rounded bg-white/10 px-2 py-1 font-mono text-[9px] text-white/60"
                  : "rounded px-2 py-1 font-mono text-[9px] text-white/35"
              }
              key={tab}
            >
              {tab}
            </span>
          ))}
        </div>
        <div className="mx-auto mt-5 max-w-sm text-left">
          <p className="font-mono text-[9px] tracking-wide text-primary uppercase">
            {mockup.documentTitle}
          </p>
          <h4 className="mt-2 text-base font-medium text-white sm:text-lg">
            {mockup.sectionTitle}
          </h4>
          <p className="mt-2 text-[10px] leading-5 text-white/55 sm:text-xs">
            {mockup.paragraph}
          </p>
          <h5 className="mt-4 text-[10px] font-medium text-white/85">
            {mockup.subheading}
          </h5>
          <ul className="mt-2 space-y-1.5">
            {mockup.criteria.map((criterion) => (
              <li
                className="flex items-center gap-2 text-[9px] text-white/50"
                key={criterion}
              >
                <span className="size-1 rounded-full bg-primary/80" />
                {criterion}
              </li>
            ))}
          </ul>
          <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1.5 font-mono text-[9px] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            {mockup.action}
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

function TeamBoardMockup() {
  const mockup = landingCopy.mockups.board;

  return (
    <MockWindow title={mockup.windowTitle}>
      <div className="min-h-64 bg-[#141417] p-4 sm:p-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {mockup.columns.map((column, index) => (
            <div className="min-w-0 text-left" key={column.title}>
              <div className="mb-2 flex items-center gap-1.5 px-0.5">
                <span
                  className={`size-1.5 rounded-full ${
                    index === 1
                      ? "bg-primary"
                      : index === 2
                        ? "bg-emerald-400"
                        : "bg-white/35"
                  }`}
                />
                <p className="truncate text-[9px] font-medium text-white/75 sm:text-[10px]">
                  {column.title}
                </p>
                <span className="ml-auto font-mono text-[8px] text-white/35">
                  0{column.cards.length}
                </span>
              </div>
              <div className="space-y-2">
                {column.cards.map((card) => (
                  <div
                    className="rounded-md border border-white/10 bg-[#222226] p-2.5"
                    key={card}
                  >
                    <p className="text-[9px] leading-4 text-white/75 sm:text-[10px]">
                      {card}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="h-1 w-8 rounded-full bg-white/10" />
                      <span className="flex size-4 items-center justify-center rounded-full bg-primary/80 text-[7px] font-medium text-[#18181c]">
                        {mockup.assigneeInitial}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[8px] text-primary">
            {mockup.cursor}
          </span>
        </div>
      </div>
    </MockWindow>
  );
}
