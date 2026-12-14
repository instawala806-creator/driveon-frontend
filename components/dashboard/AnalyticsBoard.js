"use client";

import { useMemo, useState } from "react";
import {
  IndianRupee,
  TrendingUp,
  Users,
  CarFront,
  Download,
  Target,
  Percent,
  ArrowRight,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import RevenueChart from "@/components/charts/RevenueChart";
import GrowthChart from "@/components/charts/GrowthChart";
import UtilisationChart from "@/components/charts/UtilisationChart";
import CategoryDonut from "@/components/charts/CategoryDonut";
import BookingsChart from "@/components/charts/BookingsChart";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { TableShell, Th, Td, Tr } from "./DataTable";
import { useToast } from "@/components/ui/Toast";
import {
  monthlyPerformance,
  categoryPerformance,
  customerGrowth,
  fleetUtilisation,
  topVehicles,
  bookingSources,
} from "@/data/analytics";
import {
  formatINR,
  formatINRCompact,
  formatNumber,
  average,
} from "@/lib/utils";

const PERIODS = [
  { id: "h1", label: "H1 2026" },
  { id: "h2", label: "H2 2026" },
  { id: "fy", label: "Full year" },
];

export default function AnalyticsBoard() {
  const { toast } = useToast();
  const [period, setPeriod] = useState("fy");

  const series = useMemo(() => {
    if (period === "h1") return monthlyPerformance.slice(0, 6);
    if (period === "h2") return monthlyPerformance.slice(6);
    return monthlyPerformance;
  }, [period]);

  const totals = useMemo(() => {
    const revenue = series.reduce((sum, row) => sum + row.revenue, 0);
    const target = series.reduce((sum, row) => sum + row.target, 0);
    const bookings = series.reduce((sum, row) => sum + row.bookings, 0);
    return {
      revenue,
      target,
      bookings,
      avgBooking: Math.round(revenue / Math.max(1, bookings)),
      attainment: Math.round((revenue / Math.max(1, target)) * 100),
      monthlyAverage: Math.round(revenue / Math.max(1, series.length)),
    };
  }, [series]);

  const avgUtilisation = Math.round(
    average(fleetUtilisation.map((f) => f.utilisation))
  );

  const growth = customerGrowth[customerGrowth.length - 1];
  const totalCategoryRevenue = categoryPerformance.reduce(
    (sum, row) => sum + row.revenue,
    0
  );

  const exportCsv = () => {
    const header = "Month,Bookings,Economy,Luxury,Revenue,Target\n";
    const body = series
      .map(
        (row) =>
          `${row.month},${row.bookings},${row.economy},${row.luxury},${row.revenue},${row.target}`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `driveon-performance-${period}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({
      title: "Report downloaded",
      description: `driveon-performance-${period}.csv saved to your device.`,
    });
  };

  return (
    <div>
      <PageHeader
        title="Analytics & reports"
        description="Revenue against target, demand by category, customer growth and how hard each car in the fleet is working."
        actions={
          <>
            <Tabs
              tabs={PERIODS}
              value={period}
              onChange={setPeriod}
              layoutId="analytics-period"
            />
            <Button variant="primary" size="md" icon={Download} onClick={exportCsv}>
              Export CSV
            </Button>
          </>
        }
      />

      {/* Headline metrics ------------------------------------------ */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={IndianRupee}
          label="Total revenue"
          value={formatINRCompact(totals.revenue)}
          change={18.2}
          comparison={`${series.length}-month period`}
          tone="accent"
        />
        <StatCard
          icon={Target}
          label="Target attainment"
          value={`${totals.attainment}%`}
          change={totals.attainment - 100}
          comparison={`Target ${formatINRCompact(totals.target)}`}
          tone="ink"
          footer={
            <ProgressBar
              value={Math.min(100, totals.attainment)}
              tone={totals.attainment >= 100 ? "success" : "accent"}
              className="h-1.5"
            />
          }
        />
        <StatCard
          icon={TrendingUp}
          label="Average booking value"
          value={formatINR(totals.avgBooking)}
          change={6.4}
          comparison={`${formatNumber(totals.bookings)} bookings`}
          tone="soft"
        />
        <StatCard
          icon={Percent}
          label="Fleet utilisation"
          value={`${avgUtilisation}%`}
          change={4.8}
          comparison="Average across 12 cars"
          tone="cream"
        />
      </div>

      {/* Revenue -------------------------------------------------- */}
      <section className="mt-6 rounded-card border border-line bg-surface">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-[17px] font-bold text-ink">
              Monthly revenue vs target
            </h2>
            <p className="mt-1 text-[12.5px] text-muted">
              The dashed line is the monthly target; the grey dash is the period
              average.
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <div>
              <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                Monthly average
              </p>
              <p className="mt-1 text-[20px] leading-none font-extrabold text-ink">
                {formatINRCompact(totals.monthlyAverage)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                Best month
              </p>
              <p className="mt-1 text-[20px] leading-none font-extrabold text-ink">
                {
                  series.reduce((best, row) =>
                    row.revenue > best.revenue ? row : best
                  ).month
                }
              </p>
            </div>
          </div>
        </div>
        <div className="px-2 py-5 sm:px-4">
          <RevenueChart data={series} height={320} />
        </div>
      </section>

      {/* Booking trends ------------------------------------------- */}
      <div className="mt-6">
        <BookingsChart />
      </div>

      {/* Category + sources ----------------------------------------- */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-card border border-line bg-surface">
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-[16px] font-bold text-ink">
              Vehicle category performance
            </h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Revenue contribution by body style.
            </p>
          </div>
          <div className="p-4">
            <CategoryDonut
              data={categoryPerformance}
              valueKey="revenue"
              centerLabel="Revenue"
              centerValue={formatINRCompact(totalCategoryRevenue)}
              currency
              height={250}
            />
            <ul className="mt-4 space-y-3">
              {categoryPerformance.map((row) => (
                <li key={row.category}>
                  <div className="flex items-center gap-3">
                    <span
                      className="size-2.5 shrink-0 rounded-[3px]"
                      style={{ background: row.color }}
                      aria-hidden="true"
                    />
                    <span className="flex-1 text-[13px] font-semibold text-ink">
                      {row.category}
                    </span>
                    <span className="text-[12.5px] text-muted">
                      {row.bookings} trips
                    </span>
                    <span className="w-16 text-right text-[12.5px] font-bold text-ink">
                      {formatINRCompact(row.revenue)}
                    </span>
                  </div>
                  <ProgressBar
                    value={(row.revenue / totalCategoryRevenue) * 100}
                    tone="accent"
                    className="mt-2 h-1.5"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-card border border-line bg-surface">
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-[16px] font-bold text-ink">Booking sources</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Where the demand actually comes from.
            </p>
          </div>
          <div className="p-4">
            <CategoryDonut
              data={bookingSources}
              valueKey="value"
              nameKey="source"
              centerLabel="Channels"
              centerValue={bookingSources.length}
              height={250}
            />
            <ul className="mt-4 space-y-2.5">
              {bookingSources.map((row) => (
                <li key={row.source} className="flex items-center gap-3">
                  <span
                    className="size-2.5 shrink-0 rounded-[3px]"
                    style={{ background: row.color }}
                    aria-hidden="true"
                  />
                  <span className="flex-1 text-[13px] font-semibold text-ink">
                    {row.source}
                  </span>
                  <span className="text-[12.5px] font-bold text-ink">
                    {row.value}%
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-field bg-cream px-4 py-3.5">
              <p className="text-[12.5px] leading-relaxed text-muted">
                WhatsApp now drives nearly a quarter of bookings — worth keeping
                the number prominent on every page.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Growth + utilisation ---------------------------------------- */}
      <div className="mt-6 grid gap-6 xl:grid-cols-12">
        <section className="rounded-card border border-line bg-surface xl:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <h2 className="text-[16px] font-bold text-ink">Customer growth</h2>
              <p className="mt-1 text-[12.5px] text-muted">
                Total base, returning customers and new sign-ups.
              </p>
            </div>
            <div className="flex gap-5">
              <div>
                <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                  Total
                </p>
                <p className="mt-1 text-[19px] leading-none font-extrabold text-ink">
                  {growth.total}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                  New in Dec
                </p>
                <p className="mt-1 text-[19px] leading-none font-extrabold text-success">
                  +{growth.added}
                </p>
              </div>
            </div>
          </div>
          <div className="px-2 py-5 sm:px-4">
            <GrowthChart data={customerGrowth} height={300} />
          </div>
        </section>

        <section className="rounded-card border border-line bg-surface xl:col-span-5">
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-[16px] font-bold text-ink">Fleet utilisation</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Days on rent as a share of days available.
            </p>
          </div>
          <div className="px-2 py-5 sm:px-4">
            <UtilisationChart data={fleetUtilisation} height={360} />
          </div>
        </section>
      </div>

      {/* Most rented ------------------------------------------------- */}
      <section className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-[17px] font-bold text-ink">Most rented vehicles</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Ranked by completed trips across the life of the fleet.
            </p>
          </div>
          <Button href="/admin/cars" variant="outline" size="sm" iconRight={ArrowRight}>
            Manage fleet
          </Button>
        </div>
        <TableShell>
          <thead>
            <tr>
              <Th align="center">#</Th>
              <Th>Vehicle</Th>
              <Th align="right">Trips</Th>
              <Th align="right">Revenue</Th>
              <Th align="right">Revenue / trip</Th>
              <Th>Utilisation</Th>
              <Th align="center">Rating</Th>
            </tr>
          </thead>
          <tbody>
            {topVehicles.map((vehicle, index) => (
              <Tr key={vehicle.carId}>
                <Td align="center">
                  <span className="mx-auto grid size-7 place-items-center rounded-full bg-cream text-[11.5px] font-bold text-ink">
                    {index + 1}
                  </span>
                </Td>
                <Td>
                  <span className="font-bold text-ink">{vehicle.name}</span>
                </Td>
                <Td align="right" className="text-muted">
                  {formatNumber(vehicle.trips)}
                </Td>
                <Td align="right">
                  <span className="font-bold text-ink">
                    {formatINRCompact(vehicle.revenue)}
                  </span>
                </Td>
                <Td align="right" className="text-muted">
                  {formatINR(Math.round(vehicle.revenue / vehicle.trips))}
                </Td>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <ProgressBar
                      value={vehicle.utilisation}
                      tone={vehicle.utilisation >= 80 ? "success" : "accent"}
                      className="h-1.5 w-24"
                    />
                    <span className="text-[12.5px] font-bold text-ink">
                      {vehicle.utilisation}%
                    </span>
                  </div>
                </Td>
                <Td align="center">
                  <Badge variant={vehicle.utilisation >= 80 ? "success" : "neutral"}>
                    {vehicle.utilisation >= 80 ? "High demand" : "Steady"}
                  </Badge>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </section>

      {/* Footnote -------------------------------------------------------- */}
      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-card border border-line bg-surface px-5 py-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft">
          <CarFront className="size-5 text-ink" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-muted">
          The two luxury cars generate 7% of bookings but 21% of revenue. The
          Nexon EV and C-Class are the only vehicles below 50% utilisation —
          worth a pricing review before the next quarter.
        </p>
        <span className="flex items-center gap-2 text-[12.5px] font-semibold text-muted">
          <Users className="size-4" aria-hidden="true" />
          {growth.returning} returning customers in December
        </span>
      </div>
    </div>
  );
}
