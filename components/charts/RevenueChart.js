"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { CHART, ChartTooltip, axisProps, gridProps, compactCurrency } from "./chartTheme";

export default function RevenueChart({ data, height = 300, showTarget = true }) {
  const average =
    data.reduce((sum, row) => sum + row.revenue, 0) / Math.max(1, data.length);

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART.accent} stopOpacity={0.55} />
              <stop offset="100%" stopColor={CHART.accent} stopOpacity={0.04} />
            </linearGradient>
            <linearGradient id="targetFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART.ink} stopOpacity={0.12} />
              <stop offset="100%" stopColor={CHART.ink} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis {...axisProps} width={52} tickFormatter={compactCurrency} />
          <Tooltip
            content={<ChartTooltip currencyKeys={["revenue", "target"]} />}
            cursor={{ stroke: CHART.lineStrong, strokeWidth: 1 }}
          />
          <ReferenceLine
            y={average}
            stroke={CHART.muted}
            strokeDasharray="5 5"
            strokeWidth={1}
          />
          {showTarget ? (
            <Area
              type="monotone"
              dataKey="target"
              name="Target"
              stroke={CHART.lineStrong}
              strokeWidth={1.5}
              strokeDasharray="5 4"
              fill="url(#targetFill)"
            />
          ) : null}
          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke={CHART.accentStrong}
            strokeWidth={2.5}
            fill="url(#revenueFill)"
            activeDot={{ r: 5, fill: CHART.ink, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
