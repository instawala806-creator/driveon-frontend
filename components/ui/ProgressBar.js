import { cn } from "@/lib/utils";

export default function ProgressBar({
  value = 0,
  className,
  barClassName,
  tone = "ink",
}) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  const tones = {
    ink: "bg-ink",
    accent: "bg-accent",
    success: "bg-success",
    danger: "bg-danger",
  };

  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-pill bg-cream-deep", className)}
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-pill transition-[width] duration-700 ease-out",
          tones[tone] || tones.ink,
          barClassName
        )}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}
