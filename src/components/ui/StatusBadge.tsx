import { type FeatureStatus, STATUS_META } from "@/data/site";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<FeatureStatus, string> = {
  available:
    "text-[var(--status-available-fg)] bg-[var(--status-available-bg)] border-[var(--status-available-border)]",
  experimental:
    "text-[var(--status-experimental-fg)] bg-[var(--status-experimental-bg)] border-[var(--status-experimental-border)]",
  "in-development":
    "text-[var(--status-dev-fg)] bg-[var(--status-dev-bg)] border-[var(--status-dev-border)]",
  planned:
    "text-[var(--status-planned-fg)] bg-[var(--status-planned-bg)] border-[var(--status-planned-border)]",
};

export function StatusBadge({
  status,
  className,
}: {
  status: FeatureStatus;
  className?: string;
}) {
  const meta = STATUS_META[status];
  return (
    <span
      title={meta.summary}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current spark-pulse-dot" />
      {meta.label}
    </span>
  );
}
