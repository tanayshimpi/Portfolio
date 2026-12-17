import type { ProjectMetric } from "@/content/resume";
import { cn } from "@/lib/cn";

interface MetricGridProps {
  metrics: readonly ProjectMetric[];
  className?: string;
}

export function MetricGrid({ metrics, className }: MetricGridProps) {
  if (metrics.length === 0) return null;

  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",
        className
      )}
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="border-t border-hairline pt-3">
          <dt className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
            {metric.label}
          </dt>
          <dd
            className={cn(
              "mt-1.5 font-mono text-lg font-medium tabular-nums sm:text-xl",
              metric.isAlert ? "text-coral" : "text-foreground"
            )}
          >
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
