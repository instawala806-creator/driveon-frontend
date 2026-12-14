import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EmptyState({
  icon: Icon = SearchX,
  title = "Nothing to show yet",
  description,
  action,
  className,
  compact = false,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed border-line-strong bg-cream/40 text-center",
        compact ? "px-6 py-10" : "px-6 py-16",
        className
      )}
    >
      <span className="grid size-14 place-items-center rounded-full bg-accent-soft">
        <Icon className="size-6 text-ink" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
      {description ? (
        <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
