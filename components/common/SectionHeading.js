import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
  as: Tag = "h2",
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        centered && "sm:flex-col sm:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", centered && "text-center")}>
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {eyebrow}
          </span>
        ) : null}
        <Tag className="mt-4 text-[26px] leading-[1.15] font-extrabold text-ink sm:text-[34px] lg:text-[40px]">
          {title}
        </Tag>
        {description ? (
          <p
            className={cn(
              "mt-3.5 text-[15px] leading-relaxed text-muted",
              centered && "mx-auto"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
