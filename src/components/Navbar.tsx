"use client";

import { useEffect, useState } from "react";
import { resume } from "@/content/resume";
import { NAV_SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

export function Navbar() {
  const progress = useScrollProgress((state) => state.progress);
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = [...NAV_SECTIONS.map((s) => s.id), "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-background/80 backdrop-blur-md">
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
          {NAV_SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "font-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                    isActive
                      ? "text-cyan"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("nexus:open-command-palette")
              )
            }
            aria-label="Open command palette"
            title="Command Palette (Cmd+K)"
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] text-muted transition-colors hover:border-cyan/50 hover:text-cyan sm:inline-flex"
          >
            <span>⌘K</span>
          </button>

          <a
            href="#contact"
            className="rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-cyan transition-colors hover:bg-cyan hover:text-background"
          >
            Connect
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-foreground transition-colors hover:border-cyan/60 hover:text-cyan md:hidden"
          >
            <span className="font-mono text-xs">{menuOpen ? "×" : "≡"}</span>
          </button>
        </div>
      </nav>

      {/* Accessible mobile dropdown drawer */}
      {menuOpen && (
        <div className="border-t border-hairline bg-background/95 px-6 py-4 backdrop-blur-lg md:hidden">
          <ul className="space-y-2.5">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors",
                      isActive
                        ? "bg-surface text-cyan"
                        : "text-muted hover:bg-surface/60 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
