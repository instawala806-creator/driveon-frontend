"use client";

import { formatINR, formatINRCompact } from "@/lib/utils";

export const CHART = {
  ink: "#171717",
  accent: "#e9d96b",
  accentStrong: "#ddc945",
  accentSoft: "#f5efcb",
  success: "#39a66a",
  danger: "#e35d5d",
  muted: "#777777",
  line: "#eceae2",
  lineStrong: "#ded9c9",
  cream: "#f7f6f1",
};

export const axisProps = {
  stroke: CHART.lineStrong,
  tickLine: false,
  axisLine: false,
  tick: { fill: CHART.muted, fontSize: 12, fontWeight: 600 },
};

export const gridProps = {
  stroke: CHART.line,
  strokeDasharray: "4 6",
  vertical: false,
};

/** Shared tooltip card so every chart reads the same. */
export function ChartTooltip({
  active,
  payload,
  label,
  currencyKeys = [],
  suffixes = {},
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-field border border-line bg-surface px-3.5 py-3 shadow-lift">
      <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
        {label}
      </p>
      <ul className="mt-2 space-y-1.5">
        {payload.map((entry) => {
          const key = entry.dataKey;
          const value = currencyKeys.includes(key)
            ? formatINR(entry.value)
            : `${new Intl.NumberFormat("en-IN").format(entry.value)}${suffixes[key] || ""}`;
          return (
            <li key={key} className="flex items-center gap-2.5 text-[12.5px]">
              <span
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ background: entry.color || entry.fill }}
                aria-hidden="true"
              />
              <span className="text-muted capitalize">{entry.name}</span>
              <span className="ml-auto font-bold text-ink">{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export const compactCurrency = (value) => formatINRCompact(value);
