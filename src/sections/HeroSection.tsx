"use client";

import { BlurReveal } from "@/components/BlurReveal";
import { CountUp } from "@/components/CountUp";
import { resume } from "@/content/resume";

export function HeroSection() {
  const experienceMonths = resume.experience[0]?.durationMonths ?? 0;
  const deliveryProject = resume.projects.find(
    (p) => p.id === "powerbi-delivery-analytics"
  );
  const opsProject = resume.projects.find((p) => p.id === "opspilot");
  const halProject = resume.projects.find((p) => p.id === "hal-fra");

  const ordersMetric = deliveryProject?.metrics.find(
    (m) => m.label === "Orders Analysed"
  );
  const labourMetric = opsProject?.metrics.find(
    (m) => m.label === "Daily Labour Savings"
  );
  const halMetric = halProject?.metrics.find(
    (m) => m.label === "Bloomberg Reconciled"
  );

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 pt-28 pb-12 sm:px-10 lg:px-14"
    >
      <div className="my-auto max-w-2xl space-y-7 py-12">
        <BlurReveal>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/70 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
              {resume.profile.program} · {resume.profile.placementCycle}
            </span>
          </div>
        </BlurReveal>

        <BlurReveal delay={0.08}>
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Turning raw <span className="italic text-accent">signal</span> into
            engineered decisions.
          </h1>
        </BlurReveal>

        <BlurReveal delay={0.14}>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {resume.profile.fullName} — {resume.profile.shortInstitution}.{" "}
            {resume.profile.tagline} {resume.profile.goal}
          </p>
        </BlurReveal>

        <BlurReveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#signal"
              className="rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-medium tracking-[0.12em] uppercase text-background transition-opacity hover:opacity-90"
            >
              Explore Case Studies
            </a>
            <a
              href={`mailto:${resume.profile.email}`}
              className="rounded-full border border-hairline bg-surface/60 px-6 py-2.5 font-mono text-xs tracking-[0.12em] uppercase text-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent"
            >
              Email Tanay
            </a>
          </div>
        </BlurReveal>

        <BlurReveal delay={0.26}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">
            {resume.profile.tracks.map((track, idx) => (
              <span key={track} className="flex items-center gap-4">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{track}</span>
              </span>
            ))}
          </div>
        </BlurReveal>
      </div>

      {/* Verified Proof Bar — 100% derived from src/content/resume.ts */}
      <BlurReveal delay={0.3}>
        <dl className="hairline-divider grid grid-cols-2 gap-6 pt-6 lg:grid-cols-4">
          <div>
            <dt className="mono-label text-[10px]">
              OneOpen Frontend &amp; AWS
            </dt>
            <dd className="mt-1.5 text-2xl text-foreground">
              <CountUp value={experienceMonths} suffix=" Months" />
            </dd>
          </div>
          {ordersMetric && (
            <div>
              <dt className="mono-label text-[10px]">
                Power BI · {ordersMetric.label}
              </dt>
              <dd className="mt-1.5 text-2xl text-foreground">
                <CountUp
                  value={parseInt(ordersMetric.value.replace(/,/g, ""), 10)}
                />
              </dd>
            </div>
          )}
          {labourMetric && (
            <div>
              <dt className="mono-label text-[10px]">
                OpsPilot · {labourMetric.label}
              </dt>
              <dd className="mt-1.5 text-2xl text-foreground">
                <CountUp
                  value={parseInt(
                    labourMetric.value.replace(/[^0-9]/g, ""),
                    10
                  )}
                  prefix="INR "
                />
              </dd>
            </div>
          )}
          {halMetric && (
            <div>
              <dt className="mono-label text-[10px]">
                HAL FRA · {halMetric.label}
              </dt>
              <dd className="mt-1.5 font-mono text-2xl text-accent tabular-nums">
                {halMetric.value}
              </dd>
            </div>
          )}
        </dl>
      </BlurReveal>
    </section>
  );
}
