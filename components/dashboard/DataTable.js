"use client";

import { cn } from "@/lib/utils";

/*
 * Columns carry a priority: `hide="md"` keeps a column out of the table until
 * the md breakpoint. Phones then show only the few columns that matter, so the
 * table fits the screen instead of scrolling sideways; wider screens get the
 * full set and the shell scrolls if it still needs to.
 */
const HIDE_BELOW = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
};

/** Horizontally scrollable table shell. */
export function TableShell({ children, className }) {
  return (
    <div
      className={cn(
        "thin-scrollbar scroll-x-hint -mx-px overflow-x-auto overscroll-x-contain",
        className
      )}
    >
      <table className="w-full min-w-full border-collapse text-left sm:min-w-[700px] lg:min-w-[920px]">
        {children}
      </table>
    </div>
  );
}

export function Th({ children, className, align = "left", hide, ...props }) {
  return (
    <th
      scope="col"
      className={cn(
        "border-b border-line bg-cream/70 px-3 py-3 text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-muted uppercase first:pl-4 last:pr-4 sm:px-4 sm:first:pl-5 sm:last:pr-5",
        HIDE_BELOW[hide],
        align === "right" && "text-right",
        align === "center" && "text-center",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function Td({ children, className, align = "left", hide, ...props }) {
  return (
    <td
      className={cn(
        "border-b border-line px-3 py-3.5 align-middle text-[13px] text-ink first:pl-4 last:pr-4 sm:px-4 sm:first:pl-5 sm:last:pr-5",
        HIDE_BELOW[hide],
        align === "right" && "text-right",
        align === "center" && "text-center",
        className
      )}
      {...props}
    >
      {children}
    </td>
  );
}

export function Tr({ children, className, ...props }) {
  return (
    <tr
      className={cn("transition-colors hover:bg-cream/50", className)}
      {...props}
    >
      {children}
    </tr>
  );
}
