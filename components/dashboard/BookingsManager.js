"use client";

import { useMemo, useState } from "react";
import {
  ClipboardList,
  Clock,
  BadgeCheck,
  CircleX,
  RotateCcw,
  IndianRupee,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import RecentBookingsTable from "./RecentBookingsTable";
import BookingDetailModal from "./BookingDetailModal";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { bookings as seedBookings } from "@/data/bookings";
import { BOOKING_STATUSES, formatINRCompact } from "@/lib/utils";

export default function BookingsManager() {
  const { toast } = useToast();
  const { items: bookings, setItems: setBookings, reset } = useCollection(
    STORAGE_KEYS.bookings,
    seedBookings
  );
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => {
    const map = { all: bookings.length };
    BOOKING_STATUSES.forEach((status) => {
      map[status] = bookings.filter((b) => b.status === status).length;
    });
    return map;
  }, [bookings]);

  const revenue = useMemo(
    () =>
      bookings
        .filter((b) => b.status !== "Cancelled")
        .reduce((sum, b) => sum + b.amount, 0),
    [bookings]
  );

  const visible = useMemo(
    () => (tab === "all" ? bookings : bookings.filter((b) => b.status === tab)),
    [bookings, tab]
  );

  const changeStatus = (booking, status) => {
    if (booking.status === status) {
      toast({
        title: `${booking.id} is already ${status.toLowerCase()}`,
        variant: "info",
      });
      return;
    }
    setBookings(
      bookings.map((b) =>
        b.id === booking.id
          ? {
              ...b,
              status,
              rentalStage:
                status === "Completed"
                  ? "Completed"
                  : status === "Cancelled"
                    ? "Completed"
                    : b.rentalStage,
            }
          : b
      )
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

  return (
    <div>
      <PageHeader
        title="Booking management"
        description="Approve, reject, complete and cancel booking requests. Every change is stored in this browser for the demo."
        actions={
          <Button variant="outline" size="md" icon={RotateCcw} onClick={reset}>
            Reset demo
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={ClipboardList}
          label="All bookings"
          value={counts.all}
          tone="ink"
        />
        <StatCard
          icon={Clock}
          label="Awaiting approval"
          value={counts.Pending}
          tone="accent"
        />
        <StatCard
          icon={BadgeCheck}
          label="Completed"
          value={counts.Completed}
          tone="soft"
        />
        <StatCard
          icon={IndianRupee}
          label="Booked value"
          value={formatINRCompact(revenue)}
          tone="cream"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: counts.all },
            ...BOOKING_STATUSES.map((status) => ({
              id: status,
              label: status,
              count: counts[status],
            })),
          ]}
          value={tab}
          onChange={setTab}
          layoutId="bookings-manager-tab"
        />
        {counts.Pending > 0 ? (
          <p className="flex items-center gap-2 text-[13px] text-muted">
            <CircleX className="size-4 text-accent-strong" aria-hidden="true" />
            {counts.Pending} request{counts.Pending === 1 ? "" : "s"} need a
            decision
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <RecentBookingsTable
          bookings={visible}
          onStatusChange={changeStatus}
          onView={setSelected}
          perPage={10}
          title={tab === "all" ? "All bookings" : `${tab} bookings`}
          description="Search, filter and action every request from one table."
          compact
        />
      </div>

      <BookingDetailModal
        booking={selected}
        onClose={() => setSelected(null)}
        onStatusChange={changeStatus}
      />
    </div>
  );
}
