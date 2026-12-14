"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Segmented control. `tabs` = [{ id, label, count }]
 */
export default function Tabs({ tabs, value, onChange, className, layoutId = "tab-pill" }) {
  return (
    <div
      role="tablist"
      className={cn(
        "no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-pill border border-line bg-surface p-1 sm:w-auto",
        className
      )}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative shrink-0 rounded-pill px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200",
              active ? "text-white" : "text-muted hover:text-ink"
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="absolute inset-0 rounded-pill bg-ink"
              />
            ) : null}
            <span className="relative flex items-center gap-1.5">
              {tab.label}
              {tab.count !== undefined ? (
                <span
                  className={cn(
                    "rounded-pill px-1.5 py-0.5 text-[10px] font-bold",
                    active ? "bg-white/20 text-white" : "bg-cream-deep text-muted"
                  )}
                >
                  {tab.count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
