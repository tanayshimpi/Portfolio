"use client";

import { resume } from "@/content/resume";
import { ACTS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

export function Navbar() {
  const stage = useScrollProgress((state) => state.stage);
  const progress = useScrollProgress((state) => state.progress);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-background/75 backdrop-blur-md">
      {/* Subtle hairline lavender progress bar along the bottom edge */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px bg-accent transition-[width] duration-150 ease-out"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14"
      >
        <a
          href="#hero"
          className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-foreground transition-colors hover:text-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 font-serif text-sm tracking-normal text-accent">
            {resume.profile.monogram}
          </span>
          <span className="hidden sm:inline">{resume.profile.displayName}</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {ACTS.map((act) => {
            const isActive = stage === act.id;
            return (
              <li key={act.id}>
                <a
                  href={`#${act.id}`}
                  className={cn(
                    "font-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {act.label}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href="#track-record"
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted transition-colors hover:text-foreground"
            >
              Track Record
            </a>
          </li>
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-hairline px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-foreground transition-colors hover:border-accent/60 hover:text-accent"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
