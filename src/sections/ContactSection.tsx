"use client";

import { useState } from "react";
import { BlurReveal } from "@/components/BlurReveal";
import { GlassWindow } from "@/components/GlassWindow";
import { resume } from "@/content/resume";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resume.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { label: "LinkedIn", href: resume.profile.links.linkedin },
    { label: "GitHub", href: resume.profile.links.github },
    { label: "Resume PDF", href: resume.profile.links.resumePdf },
  ];

  return (
    <footer
      id="contact"
      aria-label="Section 08 — Contact"
      className="mx-auto max-w-7xl px-6 pt-20 pb-16 sm:px-10 lg:px-14"
    >
      <BlurReveal>
        <GlassWindow disableTilt className="p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-4">
              <p className="mono-label text-cyan">
                SECTION 08 // LET&apos;S CONNECT · {resume.profile.placementCycle}
              </p>
              <h2 className="font-serif text-4xl leading-[1.06] text-foreground sm:text-5xl">
                Let&apos;s build{" "}
                <span className="italic text-cyan">intelligent</span> systems
                together.
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {resume.profile.fullName} · {resume.profile.program} ·{" "}
                {resume.profile.shortInstitution}. {resume.profile.goal}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${resume.profile.email}`}
                className="rounded-full bg-cyan px-6 py-3 font-mono text-xs font-medium tracking-[0.12em] uppercase text-background transition-opacity hover:opacity-90"
              >
                {resume.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer rounded-full border border-hairline px-5 py-3 font-mono text-xs tracking-[0.12em] uppercase text-foreground transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                {copied ? "Copied" : "Copy Email"}
              </button>
            </div>
          </div>

          <div className="hairline-divider mt-10 flex flex-wrap items-center justify-between gap-4 pt-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan/45 font-mono text-xs text-cyan">
                {resume.profile.monogram}
              </span>
              <span className="font-mono text-xs text-muted">
                {resume.profile.brandName} — {resume.profile.brandTagline}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
              {links.map((item) =>
                item.href === "TODO" ? (
                  <span
                    key={item.label}
                    className="text-subtle"
                    title="Update link in src/content/resume.ts"
                  >
                    {item.label} (TODO)
                  </span>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
          </div>
        </GlassWindow>
      </BlurReveal>
    </footer>
  );
}
