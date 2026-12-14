"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { CHART } from "./chartTheme";
import { formatINRCompact, formatNumber } from "@/lib/utils";

function DonutTooltip({ active, payload, valueKey, currency }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-field border border-line bg-surface px-3.5 py-2.5 shadow-lift">
      <p className="text-[12.5px] font-bold text-ink">
        {item.category || item.source}
      </p>
      <p className="mt-1 text-[12px] text-muted">
        {currency
          ? formatINRCompact(item[valueKey])
          : `${formatNumber(item[valueKey])}${item.share !== undefined ? ` · ${item.share}%` : "%"}`}
      </p>
    </div>
  );
}

export default function CategoryDonut({
  data,
  valueKey = "bookings",
  nameKey = "category",
  centerLabel = "Total",
  centerValue,
  currency = false,
  height = 240,
  innerRadius = 58,
  outerRadius = 86,
}) {
  return (
    <div className="relative w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<DonutTooltip valueKey={valueKey} currency={currency} />} />
          <Pie
            data={data}
            dataKey={valueKey}
            nameKey={nameKey}
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2.5}
            stroke="#ffffff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry[nameKey] ?? index}
                fill={entry.color || CHART.accent}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {centerValue !== undefined ? (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="text-[10.5px] font-bold tracking-[0.12em] text-muted uppercase">
              {centerLabel}
            </p>
            <p className="mt-1 text-[22px] leading-none font-extrabold text-ink">
              {centerValue}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
