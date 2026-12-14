"use client";

import { useMemo, useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp } from "lucide-react";
import Tabs from "@/components/ui/Tabs";
import {
  CHART,
  ChartTooltip,
  axisProps,
  gridProps,
  compactCurrency,
} from "./chartTheme";
import { DATE_RANGES, seriesForRange, rangeKey } from "@/data/analytics";
import { formatINRCompact } from "@/lib/utils";

/**
 * Booking statistics — Economy vs Luxury volume with revenue overlaid.
 * Daily ranges only carry volume + revenue, so the split bars collapse to one.
 */
export default function BookingsChart() {
  const [range, setRange] = useState("12m");

  const data = useMemo(() => seriesForRange(range), [range]);
  const key = rangeKey(range);
  const isDaily = key === "day";

  const totals = useMemo(
    () =>
      data.reduce(
        (acc, row) => ({
          bookings: acc.bookings + (row.bookings || 0),
          revenue: acc.revenue + (row.revenue || 0),
        }),
        { bookings: 0, revenue: 0 }
      ),
    [data]
  );

  return (
    <div className="rounded-card border border-line bg-surface">
      <div className="flex flex-col gap-4 border-b border-line px-5 py-5 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-[17px] font-bold text-ink">Booking statistics</h2>
          <p className="mt-1 text-[12.5px] text-muted">
            {isDaily
              ? "Daily booking volume against revenue."
              : "Economy and luxury volume against monthly revenue."}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <div>
              <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                Bookings
              </p>
              <p className="mt-1 text-[22px] leading-none font-extrabold text-ink">
                {totals.bookings}
              </p>
            </div>
            <div className="h-9 w-px bg-line" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                Revenue
              </p>
              <p className="mt-1 text-[22px] leading-none font-extrabold text-ink">
                {formatINRCompact(totals.revenue)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-success-soft px-2.5 py-1.5 text-[12px] font-bold text-success">
              <TrendingUp className="size-3.5" aria-hidden="true" />
              +18.2%
            </span>
          </div>
        </div>

        <Tabs
          tabs={DATE_RANGES.map((r) => ({ id: r.id, label: r.label }))}
          value={range}
          onChange={setRange}
          layoutId="bookings-range"
          className="shrink-0"
        />
      </div>

      <div className="px-2 py-5 sm:px-4">
        <div className="h-[300px] w-full sm:h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey={key} {...axisProps} interval="preserveStartEnd" />
              <YAxis yAxisId="left" {...axisProps} width={38} />
              <YAxis
                yAxisId="right"
                orientation="right"
                {...axisProps}
                width={52}
                tickFormatter={compactCurrency}
              />
              <Tooltip
                content={<ChartTooltip currencyKeys={["revenue"]} />}
                cursor={{ fill: CHART.cream }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                height={34}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, fontWeight: 600, color: CHART.muted }}
              />
              {/* Recharts only reads direct children, so each Bar is its own
                  conditional expression rather than a wrapping fragment. */}
              {isDaily ? (
                <Bar
                  yAxisId="left"
                  dataKey="bookings"
                  name="Bookings"
                  fill={CHART.accent}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={26}
                />
              ) : null}
              {!isDaily ? (
                <Bar
                  yAxisId="left"
                  dataKey="economy"
                  name="Economy cars"
                  stackId="fleet"
                  fill={CHART.accent}
                  maxBarSize={30}
                />
              ) : null}
              {!isDaily ? (
                <Bar
                  yAxisId="left"
                  dataKey="luxury"
                  name="Luxury cars"
                  stackId="fleet"
                  fill={CHART.ink}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={30}
                />
              ) : null}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke={CHART.success}
                strokeWidth={2.5}
                dot={{ r: 3, fill: CHART.success, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
