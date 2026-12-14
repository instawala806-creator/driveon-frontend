import { cn } from "@/lib/utils";

export default function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn("animate-pulse rounded-field bg-line/70", className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export function CarCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface p-3">
      <Skeleton className="aspect-[16/11] w-full rounded-[14px]" />
      <div className="space-y-3 px-1 pt-4 pb-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-16 rounded-pill" />
          <Skeleton className="h-7 w-16 rounded-pill" />
          <Skeleton className="h-7 w-16 rounded-pill" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-9 w-24 rounded-pill" />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 6, cols = 6 }) {
  return (
    <div className="space-y-3 p-5">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4">
          {Array.from({ length: cols }).map((__, c) => (
            <Skeleton
              key={c}
              className={cn("h-4", c === 0 ? "w-24" : "flex-1")}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="size-11 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-pill" />
      </div>
      <Skeleton className="mt-5 h-8 w-28" />
      <Skeleton className="mt-2.5 h-3 w-36" />
    </div>
  );
}
