import { cn } from "@/lib/utils";

export default function PageHeader({
  title,
  description,
  actions,
  className,
  stats,
}) {
  return (
    <div className={cn("mb-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[22px] leading-tight font-extrabold text-ink sm:text-[26px]">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
        ) : null}
      </div>
      {stats ? <div className="mt-5">{stats}</div> : null}
    </div>
  );
}
