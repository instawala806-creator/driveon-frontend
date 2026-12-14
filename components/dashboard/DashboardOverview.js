"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  IndianRupee,
  CarFront,
  ClipboardList,
  ArrowRight,
  Activity,
  KeyRound,
  AlertCircle,
  Star,
  Plus,
} from "lucide-react";
import StatCard from "./StatCard";
import RecentBookingsTable from "./RecentBookingsTable";
import FeaturedVehiclePanel from "./FeaturedVehiclePanel";
import BookingDetailModal from "./BookingDetailModal";
import BookingsChart from "@/components/charts/BookingsChart";
import CategoryDonut from "@/components/charts/CategoryDonut";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import ProgressBar from "@/components/ui/ProgressBar";
import { useToast } from "@/components/ui/Toast";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { cars as seedCars } from "@/data/cars";
import { bookings as seedBookings } from "@/data/bookings";
import { reviews as seedReviews } from "@/data/reviews";
import {
  dashboardStats,
  categoryPerformance,
  topVehicles,
} from "@/data/analytics";
import {
  formatDate,
  formatINR,
  formatINRCompact,
  formatNumber,
} from "@/lib/utils";

export default function DashboardOverview() {
  const { toast } = useToast();
  const { items: bookings, setItems: setBookings } = useCollection(
    STORAGE_KEYS.bookings,
    seedBookings
  );
  const { items: cars } = useCollection(STORAGE_KEYS.cars, seedCars);
  const { items: reviews } = useCollection(STORAGE_KEYS.reviews, seedReviews);
  const [selected, setSelected] = useState(null);

  const live = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "Pending").length;
    const active = bookings.filter((b) => b.rentalStage === "Active").length;
    const overdue = bookings.filter((b) => b.rentalStage === "Overdue").length;
    const available = cars.filter((c) => c.availability === "Available").length;
    const pendingReviews = reviews.filter((r) => r.status === "Pending").length;
    return { pending, active, overdue, available, pendingReviews };
  }, [bookings, cars, reviews]);

  const changeStatus = (booking, status) => {
    setBookings(
      bookings.map((b) => (b.id === booking.id ? { ...b, status } : b))
    );
    toast({
      title: `${booking.id} marked ${status.toLowerCase()}`,
      description: `${booking.customerName} · ${booking.carName}`,
      variant:
        status === "Cancelled"
          ? "error"
          : status === "Completed"
            ? "success"
            : "info",
    });
  };

  const recentCars = useMemo(() => [...cars].slice(0, 5), [cars]);

  const stats = [
    {
      icon: Users,
      label: "Total customers",
      value: formatNumber(dashboardStats.totalCustomers.value),
      change: dashboardStats.totalCustomers.change,
      comparison: dashboardStats.totalCustomers.comparison,
      tone: "soft",
    },
    {
      icon: IndianRupee,
      label: "Total revenue",
      value: formatINRCompact(dashboardStats.totalRevenue.value),
      change: dashboardStats.totalRevenue.change,
      comparison: dashboardStats.totalRevenue.comparison,
      tone: "accent",
    },
    {
      icon: CarFront,
      label: "Total cars",
      value: cars.length,
      change: dashboardStats.totalCars.change,
      comparison: dashboardStats.totalCars.comparison,
      absolute: true,
      tone: "ink",
    },
    {
      icon: ClipboardList,
      label: "Total bookings",
      value: formatNumber(bookings.length),
      change: dashboardStats.totalBookings.change,
      comparison: dashboardStats.totalBookings.comparison,
      tone: "cream",
    },
  ];

  const totalCategoryBookings = categoryPerformance.reduce(
    (sum, row) => sum + row.bookings,
    0
  );

  return (
    <div className="space-y-6">
      {/* Welcome band ---------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-card border border-line bg-ink px-6 py-7 sm:px-8"
      >
        <div
          className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-accent/20 blur-[90px]"
          aria-hidden="true"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[12px] font-bold tracking-[0.14em] text-accent uppercase">
              Welcome back, Rahul
            </p>
            <h2 className="mt-2.5 text-[24px] leading-tight font-extrabold text-white sm:text-[30px]">
              {live.pending > 0
                ? `${live.pending} booking${live.pending === 1 ? "" : "s"} waiting on you`
                : "Everything is up to date"}
            </h2>
            <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-white/60">
              {live.active} rental{live.active === 1 ? "" : "s"} are out right now
              and {live.available} of {cars.length} cars are free to book.
              {live.overdue > 0
                ? ` ${live.overdue} rental is overdue and needs a call.`
                : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button href="/admin/bookings" variant="accent" size="md" iconRight={ArrowRight}>
              Review bookings
            </Button>
            <Button
              href="/admin/cars"
              variant="ghost"
              size="md"
              icon={Plus}
              className="text-white hover:bg-white/10"
            >
              Add a car
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Stat cards ------------------------------------------------- */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Charts + side panel ---------------------------------------- */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <BookingsChart />

          {/* Operational tiles ------------------------------------ */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Activity,
                label: "Active rentals",
                value: live.active,
                tone: "bg-success-soft text-success",
                href: "/admin/rentals",
              },
              {
                icon: AlertCircle,
                label: "Overdue returns",
                value: live.overdue,
                tone: "bg-danger-soft text-danger",
                href: "/admin/rentals",
              },
              {
                icon: Star,
                label: "Reviews to moderate",
                value: live.pendingReviews,
                tone: "bg-accent-soft text-ink",
                href: "/admin/reviews",
              },
            ].map((tile) => {
              const Icon = tile.icon;
              return (
                <a
                  key={tile.label}
                  href={tile.href}
                  className="flex items-center gap-3.5 rounded-card border border-line bg-surface p-4 transition hover:border-ink hover:shadow-soft"
                >
                  <span className={`grid size-11 shrink-0 place-items-center rounded-[13px] ${tile.tone}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[22px] leading-none font-extrabold text-ink">
                      {tile.value}
                    </p>
                    <p className="mt-1.5 truncate text-[12px] font-medium text-muted">
                      {tile.label}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Category split + top vehicles ------------------------- */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-card border border-line bg-surface">
              <div className="border-b border-line px-5 py-4">
                <h2 className="text-[16px] font-bold text-ink">
                  Bookings by category
                </h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  Share of demand across the fleet.
                </p>
              </div>
              <div className="p-4">
                <CategoryDonut
                  data={categoryPerformance}
                  centerLabel="Bookings"
                  centerValue={formatNumber(totalCategoryBookings)}
                />
                <ul className="mt-3 space-y-2.5">
                  {categoryPerformance.map((row) => (
                    <li key={row.category} className="flex items-center gap-3">
                      <span
                        className="size-2.5 shrink-0 rounded-[3px]"
                        style={{ background: row.color }}
                        aria-hidden="true"
                      />
                      <span className="flex-1 text-[13px] font-semibold text-ink">
                        {row.category}
                      </span>
                      <span className="text-[12.5px] text-muted">
                        {row.bookings}
                      </span>
                      <span className="w-10 text-right text-[12.5px] font-bold text-ink">
                        {row.share}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-card border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <h2 className="text-[16px] font-bold text-ink">
                    Most rented vehicles
                  </h2>
                  <p className="mt-1 text-[12.5px] text-muted">
                    By completed trips, all time.
                  </p>
                </div>
                <Button
                  href="/admin/analytics"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Open analytics"
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <ul className="divide-y divide-line">
                {topVehicles.slice(0, 5).map((vehicle, index) => (
                  <li key={vehicle.carId} className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream text-[11.5px] font-bold text-ink">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-bold text-ink">
                          {vehicle.name}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-muted">
                          {vehicle.trips} trips · {formatINRCompact(vehicle.revenue)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[12.5px] font-bold text-ink">
                        {vehicle.utilisation}%
                      </span>
                    </div>
                    <ProgressBar
                      value={vehicle.utilisation}
                      tone={vehicle.utilisation >= 80 ? "success" : "accent"}
                      className="mt-2.5 h-1.5"
                    />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Right rail ------------------------------------------------ */}
        <div className="xl:col-span-4">
          <div className="space-y-6">
            <FeaturedVehiclePanel cars={recentCars} utilisation={topVehicles} />

            {/* Latest customers */}
            <section className="overflow-hidden rounded-card border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <h2 className="text-[15px] font-bold text-ink">
                  Latest activity
                </h2>
                <Badge variant="neutral">{bookings.length} total</Badge>
              </div>
              <ul className="divide-y divide-line">
                {bookings.slice(0, 5).map((booking) => (
                  <li key={booking.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(booking)}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-cream/60"
                    >
                      <Avatar name={booking.customerName} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-bold text-ink">
                          {booking.customerName}
                        </p>
                        <p className="mt-0.5 truncate text-[11.5px] text-muted">
                          {booking.carName} · {formatDate(booking.pickupDate)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[12.5px] font-bold text-ink">
                          {formatINR(booking.amount)}
                        </p>
                        <Badge status={booking.status} className="mt-1.5">
                          {booking.status}
                        </Badge>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Recent bookings table ---------------------------------------- */}
      <RecentBookingsTable
        bookings={bookings}
        onStatusChange={changeStatus}
        onView={setSelected}
      />

      <BookingDetailModal
        booking={selected}
        onClose={() => setSelected(null)}
        onStatusChange={changeStatus}
      />
    </div>
  );
}
