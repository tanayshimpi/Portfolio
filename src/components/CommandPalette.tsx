"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { resume } from "@/content/resume";
import { NAV_SECTIONS, NEXUS_ENGINES } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/store/useScrollProgress";

interface PaletteCommand {
  id: string;
  group: "Sections" | "NEXUS Engines" | "Projects" | "Actions";
  label: string;
  hint: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const setActiveEngine = useScrollProgress((state) => state.setActiveEngine);
  const reducedMotion = useScrollProgress((state) => state.reducedMotion);
  const setReducedMotion = useScrollProgress((state) => state.setReducedMotion);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const commands = useMemo<PaletteCommand[]>(() => {
    const sectionItems: PaletteCommand[] = [
      ...NAV_SECTIONS.map((s) => ({
        id: `sec-${s.id}`,
        group: "Sections" as const,
        label: s.label,
        hint: `#${s.id}`,
        run: () => {
          setOpen(false);
          scrollToId(s.id);
        },
      })),
      {
        id: "sec-contact",
        group: "Sections",
        label: "Contact & Links",
        hint: "#contact",
        run: () => {
          setOpen(false);
          scrollToId("contact");
        },
      },
    ];

    const engineItems: PaletteCommand[] = NEXUS_ENGINES.map((engine) => ({
      id: `eng-${engine.id}`,
      group: "NEXUS Engines",
      label: `${engine.engineName} — ${engine.domainTitle}`,
      hint: "Switch 3D Core",
      run: () => {
        setActiveEngine(engine.id);
        setOpen(false);
        scrollToId("dna");
      },
    }));

    const projectItems: PaletteCommand[] = resume.projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: `${project.number} · ${project.shortTitle}`,
      hint: project.tags.slice(0, 2).join(" / "),
      run: () => {
        setActiveEngine(project.engine);
        setOpen(false);
        scrollToId("projects");
      },
    }));

    const actionItems: PaletteCommand[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Printable Resume (PDF)",
        hint: "/resume",
        run: () => {
          setOpen(false);
          router.push("/resume");
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: `Copy Email (${resume.profile.email})`,
        hint: "Clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(resume.profile.email);
            setFeedback("Email copied to clipboard");
            window.setTimeout(() => {
              setFeedback(null);
              setOpen(false);
            }, 900);
          } catch {
            setOpen(false);
          }
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "github.com/tanayshimpi",
        run: () => {
          setOpen(false);
          window.open(
            resume.profile.links.github,
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "act-motion",
        group: "Actions",
        label: reducedMotion
          ? "Enable Full 3D Motion"
          : "Enable Reduced Motion (Low FX)",
        hint: reducedMotion ? "Currently Low FX" : "Currently Full FX",
        run: () => {
          setReducedMotion(!reducedMotion);
          setOpen(false);
        },
      },
    ];

    return [...actionItems, ...engineItems, ...projectItems, ...sectionItems];
  }, [reducedMotion, router, setActiveEngine, setReducedMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("nexus:open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("nexus:open-command-palette", onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setFeedback(null);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0
          ? (prev - 1 + filtered.length) % filtered.length
          : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="NEXUS Command Palette"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-background/75 px-4 pt-[12vh] backdrop-blur-md"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-cyan/30 bg-surface/95 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
          <span className="font-mono text-xs text-cyan">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to section, switch 3D engine, open resume..."
            aria-label="Filter NEXUS commands"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded border border-hairline px-2 py-0.5 font-mono text-[10px] text-subtle hover:border-cyan/50 hover:text-foreground"
          >
            ESC
          </button>
        </div>

        {feedback ? (
          <div className="px-4 py-6 text-center font-mono text-xs text-cyan">
            {feedback}
          </div>
        ) : (
          <ul
            role="listbox"
            className="max-h-[52vh] overflow-y-auto p-2"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center font-mono text-xs text-subtle">
                No matching commands.
              </li>
            ) : (
              filtered.map((cmd, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={cmd.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={cmd.run}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors",
                        isSelected
                          ? "bg-cyan/12 text-foreground"
                          : "text-muted hover:bg-background/40"
                      )}
                    >
                      <div className="min-w-0">
                        <span className="mr-2 font-mono text-[10px] tracking-[0.14em] uppercase text-subtle">
                          {cmd.group}
                        </span>
                        <span className="text-sm">{cmd.label}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-cyan/80">
                        {cmd.hint}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-hairline px-4 py-2 font-mono text-[10px] tracking-[0.12em] uppercase text-subtle">
          <span>↑↓ Navigate · Enter Select</span>
          <span>NEXUS Command Palette</span>
        </div>
      </div>
    </div>
  );
}
