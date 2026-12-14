"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Receipt,
  CarFront,
  ArrowRight,
  Ticket,
  Trash2,
  RotateCcw,
} from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Tabs from "@/components/ui/Tabs";
import CarImage from "@/components/ui/CarImage";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import {
  bookings as seedBookings,
  MY_BOOKINGS_CUSTOMER_ID,
} from "@/data/bookings";
import { STORAGE_KEYS, readStore, writeStore } from "@/lib/storage";
import {
  durationLabel,
  formatDate,
  formatINR,
  formatTime,
} from "@/lib/utils";

const TABS = [
  { id: "all", label: "All" },
  { id: "Pending", label: "Pending" },
  { id: "Confirmed", label: "Confirmed" },
  { id: "Completed", label: "Completed" },
  { id: "Cancelled", label: "Cancelled" },
];

/** Bookings belonging to the signed-in demo customer, plus anything booked here. */
function mine(list) {
  return list.filter(
    (b) => b.customerId === MY_BOOKINGS_CUSTOMER_ID || b.customerId === "CUS-GUEST"
  );
}

export default function MyBookings() {
  const { toast } = useToast();
  const [all, setAll] = useState([]);
  const [tab, setTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);

  useEffect(() => {
    const stored = readStore(STORAGE_KEYS.bookings, null);
    const list = Array.isArray(stored) && stored.length ? stored : seedBookings;
    setAll(list);
    const timer = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(timer);
  }, []);

  const rows = useMemo(() => mine(all), [all]);

  const counts = useMemo(() => {
    const map = { all: rows.length };
    TABS.slice(1).forEach(({ id }) => {
      map[id] = rows.filter((b) => b.status === id).length;
    });
    return map;
  }, [rows]);

  const visible = useMemo(
    () => (tab === "all" ? rows : rows.filter((b) => b.status === tab)),
    [rows, tab]
  );

  const persist = (next) => {
    setAll(next);
    writeStore(STORAGE_KEYS.bookings, next);
  };

  const cancelBooking = () => {
    if (!cancelTarget) return;
    persist(
      all.map((b) =>
        b.id === cancelTarget.id ? { ...b, status: "Cancelled" } : b
      )
    );
    toast({
      title: `Booking ${cancelTarget.id} cancelled`,
      description: "Any deposit paid is refunded within 7 working days.",
      variant: "info",
    });
    setCancelTarget(null);
  };

  const resetDemo = () => {
    writeStore(STORAGE_KEYS.bookings, seedBookings);
    setAll(seedBookings);
    toast({ title: "Demo bookings restored" });
  };

  return (
    <>
      {/* Header ------------------------------------------------------ */}
      <section className="border-b border-line bg-surface py-10 sm:py-12">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                <Ticket className="size-3.5" aria-hidden="true" />
                My bookings
              </span>
              <h1 className="mt-4 text-[32px] leading-[1.1] font-extrabold text-ink sm:text-[40px]">
                Your rental history
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                Every booking you have made with DriveOn, including anything you
                submit in this demo. Stored in your browser only.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="outline" size="md" icon={RotateCcw} onClick={resetDemo}>
                Reset demo data
              </Button>
              <Button href="/cars" variant="primary" size="md" iconRight={ArrowRight}>
                Book another car
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* List ---------------------------------------------------------- */}
      <Container className="py-8 sm:py-10">
        <Tabs
          tabs={TABS.map((t) => ({ ...t, count: counts[t.id] }))}
          value={tab}
          onChange={setTab}
          layoutId="my-bookings-tab"
        />

        {loading ? (
          <div className="mt-6 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-44 w-full rounded-card" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            className="mt-6"
            icon={CarFront}
            title={
              tab === "all"
                ? "No bookings yet"
                : `No ${tab.toLowerCase()} bookings`
            }
            description="Once you book a car it will appear here with its reference, dates and amount."
            action={
              <Button href="/cars" variant="primary">
                Browse the fleet
              </Button>
            }
          />
        ) : (
          <div className="mt-6 space-y-4">
            {visible.map((booking, index) => (
              <motion.article
                key={booking.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                className="overflow-hidden rounded-card border border-line bg-surface shadow-soft"
              >
                {/* Top strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-cream px-5 py-3.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                      Booking ID
                    </span>
                    <span className="text-[14px] font-extrabold tracking-wide text-ink">
                      {booking.id}
                    </span>
                    <Badge status={booking.status} dot>
                      {booking.status}
                    </Badge>
                  </div>
                  <p className="text-[12px] text-muted">
                    Booked on {formatDate(booking.createdAt)}
                  </p>
                </div>

                <div className="grid gap-5 p-5 sm:grid-cols-[150px_1fr] lg:grid-cols-[180px_1fr_200px]">
                  <CarImage
                    src={booking.carImage}
                    alt={booking.carName}
                    width={500}
                    height={360}
                    rounded="rounded-[14px]"
                    className="aspect-16/11 w-full"
                  />

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                      {booking.carCategory} · {booking.carRegistration}
                    </p>
                    <h2 className="mt-1.5 text-[19px] leading-tight font-bold text-ink">
                      {booking.carName}
                    </h2>

                    <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="flex gap-2.5">
                        <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-semibold tracking-wide text-muted uppercase">
                            Pickup
                          </dt>
                          <dd className="mt-0.5 text-[13.5px] font-semibold text-ink">
                            {formatDate(booking.pickupDate)} ·{" "}
                            {formatTime(booking.pickupTime)}
                          </dd>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-semibold tracking-wide text-muted uppercase">
                            Return
                          </dt>
                          <dd className="mt-0.5 text-[13.5px] font-semibold text-ink">
                            {formatDate(booking.returnDate)} ·{" "}
                            {formatTime(booking.returnTime)}
                          </dd>
                        </div>
                      </div>
                      <div className="flex gap-2.5 sm:col-span-2">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                        <div className="min-w-0">
                          <dt className="text-[11px] font-semibold tracking-wide text-muted uppercase">
                            Route
                          </dt>
                          <dd className="mt-0.5 text-[13px] text-ink">
                            {booking.pickupLocation}
                            <span className="mx-1.5 text-muted">→</span>
                            {booking.dropLocation}
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-line pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                    <div>
                      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
                        <Receipt className="size-3.5" aria-hidden="true" />
                        Booking amount
                      </p>
                      <p className="mt-1.5 text-[24px] leading-none font-extrabold text-ink">
                        {formatINR(booking.amount)}
                      </p>
                      <p className="mt-2 text-[12px] text-muted">
                        {durationLabel(booking.days)} · {booking.paymentMode}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        href={`/cars/${booking.carId}`}
                        variant="outline"
                        size="sm"
                      >
                        View car
                      </Button>
                      {["Pending", "Confirmed"].includes(booking.status) ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={Trash2}
                          className="text-danger hover:bg-danger-soft"
                          onClick={() => setCancelTarget(booking)}
                        >
                          Cancel
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </Container>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={cancelBooking}
        title={`Cancel booking ${cancelTarget?.id ?? ""}?`}
        description={
          cancelTarget
            ? `This will cancel your ${cancelTarget.carName} rental starting ${formatDate(cancelTarget.pickupDate)}. Cancellations made more than 24 hours before pickup are refunded in full.`
            : undefined
        }
        confirmLabel="Yes, cancel it"
        cancelLabel="Keep booking"
      />
    </>
  );
}
