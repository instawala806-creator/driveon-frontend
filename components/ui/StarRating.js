import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({
  value = 0,
  max = 5,
  size = "sm",
  showValue = false,
  count,
  className,
}) {
  const dimension = { xs: "size-3", sm: "size-3.5", md: "size-4", lg: "size-5" }[
    size
  ];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`${value} out of ${max} stars`}
      >
        {Array.from({ length: max }).map((_, index) => {
          const filled = index + 1 <= Math.round(value);
          return (
            <Star
              key={index}
              className={cn(
                dimension,
                filled ? "fill-accent text-accent" : "fill-line text-line"
              )}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {showValue ? (
        <span className="text-[13px] font-semibold text-ink">
          {Number(value).toFixed(1)}
        </span>
      ) : null}
      {count !== undefined ? (
        <span className="text-[12px] text-muted">({count})</span>
      ) : null}
    </div>
  );
}
