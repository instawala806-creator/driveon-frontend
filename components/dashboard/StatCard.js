import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  accent: "bg-accent text-ink",
  ink: "bg-ink text-accent",
  soft: "bg-accent-soft text-ink",
  cream: "bg-cream-deep text-ink",
};

export default function StatCard({
  icon: Icon,
  label,
  value,
  change,
  comparison,
  tone = "soft",
  absolute = false,
  footer,
  className,
}) {
  const positive = Number(change) >= 0;
  const TrendIcon = positive ? TrendingUp : TrendingDown;

  return (
    <div
      className={cn(
        "group flex flex-col rounded-card border border-line bg-surface p-5 transition-shadow duration-300 hover:shadow-card",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-[14px]",
            TONES[tone] || TONES.soft
          )}
        >
          {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
        </span>

        {change !== undefined ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-[11.5px] font-bold",
              positive
                ? "bg-success-soft text-success"
                : "bg-danger-soft text-danger"
            )}
          >
            <TrendIcon className="size-3.5" aria-hidden="true" />
            {positive ? "+" : ""}
            {absolute ? change : `${change}%`}
          </span>
        ) : null}
      </div>

      <p className="mt-5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {label}
      </p>
      <p className="mt-1.5 text-[28px] leading-none font-extrabold text-ink sm:text-[32px]">
        {value}
      </p>
      {comparison ? (
        <p className="mt-2.5 text-[12px] text-muted">{comparison}</p>
      ) : null}
      {footer ? <div className="mt-4 border-t border-line pt-3.5">{footer}</div> : null}
    </div>
  );
}
