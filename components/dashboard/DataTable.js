"use client";

import { cn } from "@/lib/utils";

/** Horizontally scrollable table shell with a sticky header row. */
export function TableShell({ children, className }) {
  return (
    <div
      className={cn(
        "thin-scrollbar -mx-px overflow-x-auto overscroll-x-contain",
        className
      )}
    >
      <table className="w-full min-w-[920px] border-collapse text-left">
        {children}
      </table>
    </div>
  );
}

export function Th({ children, className, align = "left", ...props }) {
  return (
    <th
      scope="col"
      className={cn(
        "border-b border-line bg-cream/70 px-4 py-3 text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-muted uppercase first:pl-5 last:pr-5",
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

export function Td({ children, className, align = "left", ...props }) {
  return (
    <td
      className={cn(
        "border-b border-line px-4 py-3.5 align-middle text-[13px] text-ink first:pl-5 last:pr-5",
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
