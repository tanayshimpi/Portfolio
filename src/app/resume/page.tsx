import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { resume } from "@/content/resume";

export const metadata: Metadata = {
  title: `Resume — ${resume.profile.fullName}`,
  description: `Executive resume for ${resume.profile.fullName} (${resume.profile.program}, ${resume.profile.shortInstitution}).`,
};

export default function ResumePage() {
  return (
    <main
      id="main-content"
      className="resume-sheet relative z-20 mx-auto min-h-screen max-w-4xl bg-background px-6 py-10 text-foreground sm:px-10"
    >
      {/* Top action bar (hidden when printing) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.16em] uppercase text-muted transition-colors hover:text-cyan"
        >
          ← Back to {resume.profile.brandName}
        </Link>
        <div className="flex items-center gap-3">
          <a
            href={resume.profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-hairline px-4 py-2 font-mono text-xs tracking-[0.12em] uppercase text-muted transition-colors hover:border-cyan/60 hover:text-cyan"
          >
            GitHub
          </a>
          <PrintResumeButton />
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className="resume-paper space-y-7 rounded-2xl border border-hairline bg-surface/90 p-7 sm:p-10">
        {/* Header */}
        <header className="border-b border-hairline pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              {resume.profile.fullName}
            </h1>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-cyan">
              {resume.profile.placementCycle}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-muted">
            {resume.profile.program} · {resume.profile.institution}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-subtle">
            <span>{resume.profile.email}</span>
            <span>{resume.profile.links.github}</span>
            <span>{resume.profile.tracks.join(" · ")}</span>
          </div>
        </header>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs tracking-[0.18em] uppercase text-cyan">
            Education
          </h2>
          <div className="space-y-2.5">
            {resume.education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
              >
                <div>
                  <span className="font-medium text-foreground">
                    {edu.degree}
                  </span>
                  <span className="text-muted"> — {edu.institution}</span>
                </div>
                <div className="font-mono text-xs text-muted">
                  {edu.period ?? edu.year} · {edu.scoreLabel}:{" "}
                  <span className="text-foreground">{edu.scoreValue}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Internship */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs tracking-[0.18em] uppercase text-cyan">
            Experience
          </h2>
          {[...resume.experience, ...resume.internship].map((exp) => (
            <div key={exp.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium text-foreground">
                  {exp.role} ·{" "}
                  <span className="text-muted">{exp.organization}</span>
                </h3>
                <span className="font-mono text-xs text-subtle">
                  {exp.period} ({exp.durationMonths} mos)
                </span>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Selected Projects */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs tracking-[0.18em] uppercase text-cyan">
            Key Projects
          </h2>
          <div className="space-y-4">
            {resume.projects.map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-medium text-foreground">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] text-subtle">
                    {project.tags.slice(0, 4).join(" · ")}
                  </span>
                </div>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                  {project.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs tracking-[0.18em] uppercase text-cyan">
            Technical &amp; Domain Skills
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {resume.skills.map((group) => (
              <div key={group.id} className="text-sm">
                <span className="font-medium text-foreground">
                  {group.category}:{" "}
                </span>
                <span className="text-muted">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Patent */}
        <section className="space-y-2.5">
          <h2 className="font-mono text-xs tracking-[0.18em] uppercase text-cyan">
            Achievements &amp; Intellectual Property
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
            {resume.achievements.map((item) => (
              <li key={item.id}>
                <span className="font-medium text-foreground">
                  {item.title}
                </span>{" "}
                ({item.issuer} · {item.period}) — {item.detail}
                {item.referenceNumber ? ` Ref: ${item.referenceNumber}.` : ""}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
