import { BlurReveal } from "@/components/BlurReveal";

interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleEmphasis: string;
  titleSuffix?: string;
  subtitle?: string;
}

export function SectionHeader({
  eyebrow,
  titlePrefix,
  titleEmphasis,
  titleSuffix = "",
  subtitle,
}: SectionHeaderProps) {
  return (
    <BlurReveal className="max-w-2xl space-y-4">
      <p className="mono-label text-accent">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {titlePrefix}
        <span className="italic text-accent">{titleEmphasis}</span>
        {titleSuffix}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </BlurReveal>
  );
}
