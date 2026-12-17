import { resume } from "@/content/resume";
import { STATIONS } from "@/lib/constants";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col justify-between bg-background px-6 py-12 text-foreground sm:px-12 lg:px-20"
    >
      <header className="flex items-center justify-between border-b border-hairline pb-6">
        <span className="font-mono text-xs tracking-[0.2em] text-foreground">
          {resume.profile.monogram}
        </span>
        <span className="mono-label">{resume.profile.conceptName}</span>
      </header>

      <section className="mx-auto my-auto flex max-w-3xl flex-col gap-6 py-20">
        <p className="mono-label text-accent">
          PHASE 00 · FOUNDATION VERIFIED
        </p>

        <h1 className="font-serif text-5xl leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {resume.profile.heroHeadlinePrefix}
          <em className="italic text-accent">
            {resume.profile.heroHeadlineEmphasis}
          </em>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {resume.profile.fullName} — {resume.profile.heroSubheading}
        </p>

        <p className="font-mono text-xs tracking-wider text-subtle">
          {resume.profile.positioningStatement}
        </p>

        <div className="glass-window mt-6 grid grid-cols-2 gap-4 rounded-xl p-6 sm:grid-cols-3">
          {STATIONS.map((station) => (
            <div key={station.id} className="flex flex-col gap-1">
              <span className="font-mono text-[11px] tracking-[0.16em] text-accent">
                {station.index}
              </span>
              <span className="font-sans text-sm text-foreground">
                {station.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-subtle">
        <span className="font-mono">{resume.profile.tagline}</span>
        <span className="font-mono">
          {resume.projects.length} Projects · {resume.skills.length} Skill Groups
          · {resume.achievements.length} Recognition Items
        </span>
      </footer>
    </main>
  );
}
