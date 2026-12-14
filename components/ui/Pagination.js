"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function pageWindow(page, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "…", pages];
  if (page >= pages - 3)
    return [1, "…", pages - 4, pages - 3, pages - 2, pages - 1, pages];
  return [1, "…", page - 1, page, page + 1, "…", pages];
}

export default function Pagination({
  page,
  pages,
  total,
  from,
  to,
  onChange,
  label = "results",
  className,
}) {
  if (pages <= 1 && total === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-col-reverse items-center justify-between gap-3 border-t border-line px-5 py-3.5 sm:flex-row sm:px-6",
        className
      )}
    >
      <p className="text-[12px] text-muted">
        Showing <span className="font-semibold text-ink">{from}</span>–
        <span className="font-semibold text-ink">{to}</span> of{" "}
        <span className="font-semibold text-ink">{total}</span> {label}
      </p>

      <nav className="flex items-center gap-1" aria-label="Pagination">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pageWindow(page, pages).map((item, index) =>
          item === "…" ? (
            <span
              key={`gap-${index}`}
              className="px-1.5 text-[12px] text-muted-light"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                "grid size-8 place-items-center rounded-[10px] text-[13px] font-semibold transition",
                item === page
                  ? "bg-ink text-white"
                  : "border border-line text-muted hover:border-ink hover:text-ink"
              )}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={page >= pages}
          aria-label="Next page"
          className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronRight className="size-4" />
        </button>
      </nav>
    </div>
  );
}
