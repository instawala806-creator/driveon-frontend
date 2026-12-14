import { cn, statusClass } from "@/lib/utils";

export default function Badge({
  children,
  status,
  variant,
  className,
  dot = false,
  ...props
}) {
  const palette = status
    ? statusClass(status)
    : {
        accent: "bg-accent-soft text-ink border-accent",
        neutral: "bg-cream-deep text-muted border-line-strong",
        ink: "bg-ink text-white border-ink",
        outline: "bg-surface text-ink border-line-strong",
        success: "bg-success-soft text-success border-success/25",
        danger: "bg-danger-soft text-danger border-danger/25",
      }[variant] || "bg-cream-deep text-muted border-line-strong";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-[11px] font-semibold tracking-wide whitespace-nowrap",
        palette,
        className
      )}
      {...props}
    >
      {dot ? (
        <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      ) : null}
      {children ?? status}
    </span>
  );
}
