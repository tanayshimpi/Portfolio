"use client";

import { resume } from "@/content/resume";
import { NAV_SECTIONS } from "@/lib/constants";
import { useScrollProgress } from "@/store/useScrollProgress";

export function Navbar() {
  const progress = useScrollProgress((state) => state.progress);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-background/80 backdrop-blur-md">
      {/* Hairline cyan/violet scroll telemetry bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-cyan via-violet to-amber transition-[width] duration-150 ease-out"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14"
      >
        <a
          href="#hero"
          className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-foreground transition-colors hover:text-cyan"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan/50 bg-surface font-mono text-[11px] font-medium tracking-normal text-cyan">
            {resume.profile.monogram}
          </span>
          <span className="font-medium">{resume.profile.brandName}</span>
          <span className="hidden text-[10px] tracking-[0.14em] text-subtle lg:inline">
            // INTELLIGENCE IN MOTION
          </span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_SECTIONS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted transition-colors hover:text-cyan"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-cyan transition-colors hover:bg-cyan hover:text-background"
        >
          Connect
        </a>
      </nav>
    </header>
  );
}
