"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MoreVertical,
  Eye,
  Check,
  X,
  BadgeCheck,
  ArrowRight,
  ClipboardList,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Field";
import Dropdown, { DropdownItem, DropdownSeparator } from "@/components/ui/Dropdown";
import { TableShell, Th, Td, Tr } from "./DataTable";
import { BOOKING_STATUSES, formatDate, formatINR, paginate } from "@/lib/utils";

export default function RecentBookingsTable({
  bookings,
  onStatusChange,
  onView,
  perPage = 6,
  title = "Recent bookings",
  description = "The latest requests across every channel.",
  showToolbar = true,
  compact = false,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return bookings.filter((booking) => {
      if (status !== "All" && booking.status !== status) return false;
      if (!needle) return true;
      return `${booking.id} ${booking.customerName} ${booking.carName} ${booking.pickupLocation}`
        .toLowerCase()
        .includes(needle);
    });
  }, [bookings, query, status]);

  const { rows, pages, total, from, to } = paginate(filtered, page, perPage);

  const reset = (updater) => {
    updater();
    setPage(1);
  };

  return (
    <section className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0">
          <h2 className="text-[17px] font-bold text-ink">{title}</h2>
          <p className="mt-1 text-[12.5px] text-muted">{description}</p>
        </div>

        {showToolbar ? (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <SearchInput
              value={query}
              onChange={(value) => reset(() => setQuery(value))}
              placeholder="Search bookings…"
              className="sm:w-60"
              aria-label="Search bookings"
            />
            <Select
              value={status}
              onChange={(event) => reset(() => setStatus(event.target.value))}
              options={["All", ...BOOKING_STATUSES]}
              aria-label="Filter by status"
              className="h-11"
              wrapperClassName="w-full sm:w-[160px]"
            />
            {!compact ? (
              <Button
                variant="outline"
                size="md"
                iconRight={ArrowRight}
                onClick={() => router.push("/admin/bookings")}
                className="shrink-0"
              >
                View all
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      {rows.length === 0 ? (
        <EmptyState
          compact
          className="m-5 border-0 bg-transparent"
          icon={ClipboardList}
          title="No bookings match"
          description="Try a different search term or clear the status filter."
        />
      ) : (
        <TableShell>
          <thead>
            <tr>
              <Th>Booking ID</Th>
              <Th>Customer</Th>
              <Th hide="md">Vehicle</Th>
              <Th hide="lg">Pickup</Th>
              <Th hide="xl">Return</Th>
              <Th hide="xl">Pickup location</Th>
              <Th align="right">Amount</Th>
              <Th hide="sm">Status</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((booking) => (
              <Tr key={booking.id}>
                <Td>
                  <span className="font-bold tracking-wide text-ink">
                    {booking.id}
                  </span>
                </Td>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      name={booking.customerName}
                      size="xs"
                      className="hidden sm:grid"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-ink">
                        {booking.customerName}
                      </p>
                      <p className="truncate text-[11.5px] text-muted">
                        {booking.customerPhone}
                      </p>
                    </div>
                  </div>
                </Td>
                <Td hide="md">
                  <p className="truncate font-semibold text-ink">{booking.carName}</p>
                  <p className="truncate text-[11.5px] text-muted">
                    {booking.carCategory} · {booking.days}d
                  </p>
                </Td>
                <Td hide="lg" className="whitespace-nowrap text-muted">
                  {formatDate(booking.pickupDate)}
                </Td>
                <Td hide="xl" className="whitespace-nowrap text-muted">
                  {formatDate(booking.returnDate)}
                </Td>
                <Td hide="xl">
                  <span className="block max-w-[200px] truncate text-muted">
                    {booking.pickupLocation}
                  </span>
                </Td>
                <Td align="right">
                  <span className="font-bold text-ink">
                    {formatINR(booking.amount)}
                  </span>
                </Td>
                <Td hide="sm">
                  <Badge status={booking.status} dot>
                    {booking.status}
                  </Badge>
                </Td>
                <Td align="right">
                  <div className="flex justify-end">
                    <Dropdown
                      width="w-52"
                      trigger={({ toggle, open }) => (
                        <button
                          type="button"
                          onClick={toggle}
                          aria-expanded={open}
                          aria-label={`Actions for ${booking.id}`}
                          className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                        >
                          <MoreVertical className="size-4" />
                        </button>
                      )}
                    >
                      <DropdownItem icon={Eye} onClick={() => onView?.(booking)}>
                        View details
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem
                        icon={Check}
                        onClick={() => onStatusChange?.(booking, "Confirmed")}
                      >
                        Approve booking
                      </DropdownItem>
                      <DropdownItem
                        icon={BadgeCheck}
                        onClick={() => onStatusChange?.(booking, "Completed")}
                      >
                        Mark completed
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem
                        icon={X}
                        danger
                        onClick={() => onStatusChange?.(booking, "Cancelled")}
                      >
                        Cancel booking
                      </DropdownItem>
                    </Dropdown>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      )}

      {rows.length > 0 ? (
        <Pagination
          page={page}
          pages={pages}
          total={total}
          from={from}
          to={to}
          onChange={setPage}
          label="bookings"
        />
      ) : null}
    </section>
  );
}
