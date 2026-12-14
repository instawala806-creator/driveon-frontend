"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CHART, ChartTooltip, axisProps, gridProps } from "./chartTheme";

export default function UtilisationChart({ data, height = 360, layout = "vertical" }) {
  const horizontal = layout === "vertical";

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout={layout}
          margin={{ top: 4, right: 20, bottom: 0, left: 0 }}
          barCategoryGap={horizontal ? 10 : 18}
        >
          <CartesianGrid
            {...gridProps}
            vertical={horizontal}
            horizontal={!horizontal}
          />
          {horizontal ? (
            <>
              <XAxis
                type="number"
                domain={[0, 100]}
                {...axisProps}
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis type="category" dataKey="name" {...axisProps} width={78} />
            </>
          ) : (
            <>
              <XAxis dataKey="name" {...axisProps} />
              <YAxis
                domain={[0, 100]}
                {...axisProps}
                width={42}
                tickFormatter={(v) => `${v}%`}
              />
            </>
          )}
          <Tooltip
            content={<ChartTooltip suffixes={{ utilisation: "%" }} />}
            cursor={{ fill: CHART.cream }}
          />
          <Bar
            dataKey="utilisation"
            name="Utilisation"
            radius={horizontal ? [0, 6, 6, 0] : [6, 6, 0, 0]}
            maxBarSize={horizontal ? 18 : 34}
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={
                  entry.utilisation >= 80
                    ? CHART.success
                    : entry.utilisation >= 60
                      ? CHART.accent
                      : CHART.lineStrong
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
