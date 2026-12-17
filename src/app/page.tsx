import { resume } from "@/content/resume";
import { ACTS } from "@/lib/constants";

/**
 * Phase 1 Scaffold Entry — No sections built yet.
 * Confirms font variables, color tokens, glass surface primitive,
 * and typed data flow from `src/content/resume.ts`.
 */
export default function HomePage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:px-10"
    >
      <header className="flex items-center justify-between border-b border-hairline pb-6">
        <span className="font-mono text-xs tracking-[0.2em] text-accent">
          {resume.profile.monogram}
        </span>
        <span className="mono-label">{resume.profile.placementCycle}</span>
      </header>

      <section className="my-20 space-y-6">
        <p className="mono-label text-accent">
          PHASE 01 // SCAFFOLD READY · SIGNAL TO DECISION
        </p>
        <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-foreground sm:text-7xl">
          {resume.profile.displayName} —{" "}
          <span className="italic text-accent">Signal</span> to Decision
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          {resume.profile.program} · {resume.profile.shortInstitution}.{" "}
          {resume.profile.tagline}
        </p>

        <div className="glass-window mt-10 rounded-lg p-6">
          <p className="mono-label mb-4">Narrative Acts Configured</p>
          <ol className="grid gap-3 sm:grid-cols-5">
            {ACTS.map((act) => (
              <li
                key={act.id}
                className="border-t border-hairline pt-3 font-mono text-xs"
              >
                <span className="block text-accent">{act.indexLabel}</span>
                <span className="mt-1 block text-foreground">{act.label}</span>
                <span className="mt-0.5 block text-[11px] text-muted">
                  {act.domain}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="hairline-divider flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-xs text-muted">
        <span>{resume.profile.tracks.join(" · ")}</span>
        <span>
          {resume.projects.length} projects · {resume.skills.length} skill groups
          loaded
        </span>
      </footer>
    </main>
  );
}
