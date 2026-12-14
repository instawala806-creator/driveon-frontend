"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  Wallet,
  Award,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Eye,
  IdCard,
  TrendingUp,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import { TableShell, Th, Td, Tr } from "./DataTable";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import ProgressBar from "@/components/ui/ProgressBar";
import { Select } from "@/components/ui/Field";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { customers } from "@/data/customers";
import { bookings as seedBookings } from "@/data/bookings";
import {
  formatDate,
  formatINR,
  formatINRCompact,
  formatNumber,
  paginate,
} from "@/lib/utils";

const PER_PAGE = 8;
const TIERS = ["All", "Platinum", "Gold", "Silver", "Bronze"];
const STATUSES = ["All", "Verified", "Pending KYC", "Blocked"];

const TIER_TONE = {
  Platinum: "ink",
  Gold: "accent",
  Silver: "neutral",
  Bronze: "outline",
};

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-cream">
        <Icon className="size-3.5 text-ink" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[10.5px] font-bold tracking-[0.1em] text-muted uppercase">
          {label}
        </p>
        <p className="mt-0.5 text-[13.5px] leading-snug font-semibold break-words text-ink">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function CustomersManager() {
  const { items: bookings } = useCollection(STORAGE_KEYS.bookings, seedBookings);
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return customers.filter((customer) => {
      if (tier !== "All" && customer.tier !== tier) return false;
      if (status !== "All" && customer.status !== status) return false;
      if (!needle) return true;
      return `${customer.name} ${customer.email} ${customer.phone} ${customer.id} ${customer.city}`
        .toLowerCase()
        .includes(needle);
    });
  }, [query, tier, status]);

  const { rows, pages, total, from, to } = paginate(filtered, page, PER_PAGE);

  const stats = useMemo(() => {
    const spend = customers.reduce((sum, c) => sum + c.totalSpend, 0);
    return {
      total: customers.length,
      verified: customers.filter((c) => c.status === "Verified").length,
      spend,
      average: Math.round(spend / Math.max(1, customers.length)),
    };
  }, []);

  const historyFor = (customerId) =>
    bookings.filter((b) => b.customerId === customerId);

  const maxSpend = Math.max(...customers.map((c) => c.totalSpend));

  const onFilter = (fn) => {
    fn();
    setPage(1);
  };

  return (
    <div>
      <PageHeader
        title="Customer management"
        description="Profiles, contact details, lifetime spend and the full booking history for every DriveOn customer."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total customers" value={stats.total} tone="ink" />
        <StatCard
          icon={UserCheck}
          label="KYC verified"
          value={stats.verified}
          tone="soft"
        />
        <StatCard
          icon={Wallet}
          label="Lifetime spend"
          value={formatINRCompact(stats.spend)}
          tone="accent"
        />
        <StatCard
          icon={TrendingUp}
          label="Average per customer"
          value={formatINRCompact(stats.average)}
          tone="cream"
        />
      </div>

      <section className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
          <SearchInput
            value={query}
            onChange={(value) => onFilter(() => setQuery(value))}
            placeholder="Search by name, email, phone or ID…"
            className="xl:w-80"
            aria-label="Search customers"
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              value={tier}
              onChange={(event) => onFilter(() => setTier(event.target.value))}
              options={TIERS}
              aria-label="Filter by tier"
              className="h-11"
              wrapperClassName="w-full sm:w-[150px]"
            />
            <Select
              value={status}
              onChange={(event) => onFilter(() => setStatus(event.target.value))}
              options={STATUSES}
              aria-label="Filter by KYC status"
              className="h-11"
              wrapperClassName="w-full sm:w-[160px]"
            />
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            compact
            className="m-5 border-0 bg-transparent"
            icon={Users}
            title="No customers match"
            description="Try a different search term or clear the filters."
          />
        ) : (
          <TableShell>
            <thead>
              <tr>
                <Th>Customer</Th>
                <Th hide="lg">Contact</Th>
                <Th hide="xl">City</Th>
                <Th hide="sm">Tier</Th>
                <Th align="center" hide="md">Bookings</Th>
                <Th align="right">Total spend</Th>
                <Th hide="xl">Last booking</Th>
                <Th hide="lg">Status</Th>
                <Th align="right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((customer) => (
                <Tr key={customer.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <Avatar name={customer.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-bold text-ink">
                          {customer.name}
                        </p>
                        <p className="truncate text-[11.5px] text-muted">
                          {customer.id} · joined {formatDate(customer.joined)}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td hide="lg">
                    <p className="truncate text-[12.5px] text-ink">{customer.email}</p>
                    <p className="truncate text-[11.5px] text-muted">
                      {customer.phone}
                    </p>
                  </Td>
                  <Td hide="xl" className="text-muted">{customer.city}</Td>
                  <Td hide="sm">
                    <Badge variant={TIER_TONE[customer.tier] || "neutral"}>
                      {customer.tier}
                    </Badge>
                  </Td>
                  <Td hide="md" align="center" className="font-semibold">
                    {customer.totalBookings}
                  </Td>
                  <Td align="right">
                    <span className="font-bold text-ink">
                      {formatINR(customer.totalSpend)}
                    </span>
                  </Td>
                  <Td hide="xl" className="whitespace-nowrap text-muted">
                    {formatDate(customer.lastBooking)}
                  </Td>
                  <Td hide="lg">
                    <Badge
                      status={
                        customer.status === "Verified"
                          ? "Completed"
                          : customer.status === "Blocked"
                            ? "Cancelled"
                            : "Pending"
                      }
                      dot
                    >
                      {customer.status}
                    </Badge>
                  </Td>
                  <Td align="right">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setSelected(customer)}
                        aria-label={`View ${customer.name}'s profile`}
                        className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                      >
                        <Eye className="size-3.5" />
                      </button>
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
            label="customers"
          />
        ) : null}
      </section>

      {/* Profile modal -------------------------------------------- */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        size="lg"
        title={selected?.name}
        description={selected ? `${selected.id} · ${selected.tier} tier` : undefined}
        footer={
          <Button variant="outline" onClick={() => setSelected(null)}>
            Close
          </Button>
        }
      >
        {selected ? (
          <div className="space-y-5">
            {/* Summary ---------------------------------------- */}
            <div className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-cream/60 p-4">
              <Avatar name={selected.name} size="xl" />
              <div className="min-w-0 flex-1">
                <p className="text-[17px] font-extrabold text-ink">
                  {selected.name}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">
                  Customer since {formatDate(selected.joined)}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Badge variant={TIER_TONE[selected.tier] || "neutral"}>
                    {selected.tier}
                  </Badge>
                  <Badge
                    status={
                      selected.status === "Verified"
                        ? "Completed"
                        : selected.status === "Blocked"
                          ? "Cancelled"
                          : "Pending"
                    }
                    dot
                  >
                    {selected.status}
                  </Badge>
                  <Badge variant="outline">
                    Prefers {selected.preferredCategory}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
                  Lifetime spend
                </p>
                <p className="mt-1 text-[24px] leading-none font-extrabold text-ink">
                  {formatINR(selected.totalSpend)}
                </p>
                <ProgressBar
                  value={(selected.totalSpend / maxSpend) * 100}
                  tone="accent"
                  className="mt-2.5 w-32"
                />
              </div>
            </div>

            {/* Contact ---------------------------------------- */}
            <section className="rounded-card border border-line bg-surface p-4">
              <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                Contact information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Detail icon={Mail} label="Email" value={selected.email} />
                <Detail icon={Phone} label="Phone" value={selected.phone} />
                <Detail icon={MapPin} label="City" value={selected.city} />
                <Detail icon={IdCard} label="Licence" value={selected.licence} />
              </div>
            </section>

            {/* Metrics ----------------------------------------- */}
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Award, label: "Total bookings", value: selected.totalBookings },
                {
                  icon: Wallet,
                  label: "Average booking",
                  value: formatINR(
                    Math.round(selected.totalSpend / Math.max(1, selected.totalBookings))
                  ),
                },
                {
                  icon: CalendarDays,
                  label: "Last booking",
                  value: formatDate(selected.lastBooking),
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-card border border-line bg-cream/60 p-4">
                  <Icon className="size-4 text-muted" aria-hidden="true" />
                  <p className="mt-3 text-[11px] font-bold tracking-wide text-muted uppercase">
                    {label}
                  </p>
                  <p className="mt-1 text-[17px] leading-tight font-extrabold text-ink">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Booking history --------------------------------- */}
            <section className="overflow-hidden rounded-card border border-line">
              <div className="border-b border-line bg-cream/60 px-4 py-3">
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                  Booking history
                </h3>
              </div>
              {historyFor(selected.id).length ? (
                <ul className="divide-y divide-line">
                  {historyFor(selected.id).map((booking) => (
                    <li
                      key={booking.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-ink">
                          {booking.id} · {booking.carName}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-muted">
                          {formatDate(booking.pickupDate)} →{" "}
                          {formatDate(booking.returnDate)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-[13px] font-bold text-ink">
                          {formatINR(booking.amount)}
                        </span>
                        <Badge status={booking.status}>{booking.status}</Badge>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-6 text-center text-[13px] text-muted">
                  No bookings recorded for this customer yet.
                </p>
              )}
            </section>

            {selected.notes ? (
              <p className="rounded-field border border-line bg-cream/60 px-4 py-3.5 text-[13px] leading-relaxed text-muted">
                <span className="font-bold text-ink">Internal note: </span>
                {selected.notes}
              </p>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
