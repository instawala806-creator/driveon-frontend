"use client";

import { useMemo, useState } from "react";
import {
  KeyRound,
  Activity,
  CalendarClock,
  BadgeCheck,
  AlertCircle,
  CarFront,
  MapPin,
  ArrowRight,
  PhoneCall,
  RotateCcw,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import BookingDetailModal from "./BookingDetailModal";
import { TableShell, Th, Td, Tr } from "./DataTable";
import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import CarImage from "@/components/ui/CarImage";
import SearchInput from "@/components/ui/SearchInput";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import ProgressBar from "@/components/ui/ProgressBar";
import { Select } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { bookings as seedBookings } from "@/data/bookings";
import { cars as seedCars } from "@/data/cars";
import { RENTAL_STATUSES } from "@/lib/constants";
import {
  durationLabel,
  formatDate,
  formatINR,
  formatTime,
  paginate,
} from "@/lib/utils";

const PER_PAGE = 8;

export default function RentalsManager() {
  const { toast } = useToast();
  const { items: bookings, setItems: setBookings, reset } = useCollection(
    STORAGE_KEYS.bookings,
    seedBookings
  );
  const { items: cars } = useCollection(STORAGE_KEYS.cars, seedCars);

  const [tab, setTab] = useState("Active");
  const [query, setQuery] = useState("");
  const [vehicle, setVehicle] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  /* Cancelled bookings are not rentals. */
  const rentals = useMemo(
    () => bookings.filter((b) => b.status !== "Cancelled"),
    [bookings]
  );

  const counts = useMemo(() => {
    const map = { all: rentals.length };
    RENTAL_STATUSES.forEach((stage) => {
      map[stage] = rentals.filter((r) => r.rentalStage === stage).length;
    });
    return map;
  }, [rentals]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rentals.filter((rental) => {
      if (tab !== "all" && rental.rentalStage !== tab) return false;
      if (vehicle !== "All" && rental.carId !== vehicle) return false;
      if (!needle) return true;
      return `${rental.id} ${rental.customerName} ${rental.carName} ${rental.carRegistration}`
        .toLowerCase()
        .includes(needle);
    });
  }, [rentals, tab, vehicle, query]);

  const { rows, pages, total, from, to } = paginate(filtered, page, PER_PAGE);

  const reassign = (rental, carId) => {
    const nextCar = cars.find((c) => c.id === carId);
    if (!nextCar) return;
    setBookings(
      bookings.map((b) =>
        b.id === rental.id
          ? {
              ...b,
              carId: nextCar.id,
              carName: nextCar.name,
              carCategory: nextCar.category,
              carImage: nextCar.images?.[0] ?? null,
              carRegistration: nextCar.registration,
              carFuel: nextCar.fuel,
              carTransmission: nextCar.transmission,
              carSeats: nextCar.seats,
              pricePerDay: nextCar.pricePerDay,
            }
          : b
      )
    );
    toast({
      title: `${rental.id} reassigned`,
      description: `Now allocated to the ${nextCar.name}.`,
    });
  };

  const setStage = (rental, stage) => {
    setBookings(
      bookings.map((b) =>
        b.id === rental.id
          ? {
              ...b,
              rentalStage: stage,
              status: stage === "Completed" ? "Completed" : b.status,
            }
          : b
      )
    );
    toast({
      title: `${rental.id} marked ${stage.toLowerCase()}`,
      variant: stage === "Overdue" ? "warning" : "success",
    });
  };

  const changeStatus = (booking, status) => {
    setBookings(
      bookings.map((b) => (b.id === booking.id ? { ...b, status } : b))
    );
    toast({ title: `${booking.id} marked ${status.toLowerCase()}` });
  };

  const onFilter = (fn) => {
    fn();
    setPage(1);
  };

  const utilisation = Math.round(
    (counts.Active / Math.max(1, cars.length)) * 100
  );

  return (
    <div>
      <PageHeader
        title="Rental operations"
        description="Which cars are out, which are due back and which have run past their return window. Reassign a vehicle without rewriting the booking."
        actions={
          <Button variant="outline" size="md" icon={RotateCcw} onClick={reset}>
            Reset demo
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Activity}
          label="Active rentals"
          value={counts.Active}
          tone="soft"
          footer={
            <>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted">Fleet in use</span>
                <span className="font-bold text-ink">{utilisation}%</span>
              </div>
              <ProgressBar value={utilisation} tone="success" className="mt-2 h-1.5" />
            </>
          }
        />
        <StatCard
          icon={CalendarClock}
          label="Upcoming"
          value={counts.Upcoming}
          tone="accent"
        />
        <StatCard
          icon={BadgeCheck}
          label="Completed"
          value={counts.Completed}
          tone="cream"
        />
        <StatCard
          icon={AlertCircle}
          label="Overdue returns"
          value={counts.Overdue}
          tone="ink"
        />
      </div>

      {/* Overdue alert ------------------------------------------- */}
      {counts.Overdue > 0 ? (
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-card border border-danger/25 bg-danger-soft px-5 py-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-danger/15">
            <AlertCircle className="size-5 text-danger" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-ink">
              {counts.Overdue} rental{counts.Overdue === 1 ? "" : "s"} past the
              return window
            </p>
            <p className="mt-0.5 text-[12.5px] text-muted">
              Late returns are charged at 10% of the daily rate per hour. Call the
              customer before applying the penalty.
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            icon={PhoneCall}
            onClick={() => onFilter(() => setTab("Overdue"))}
          >
            Show overdue
          </Button>
        </div>
      ) : null}

      {/* Toolbar -------------------------------------------------- */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: counts.all },
            ...RENTAL_STATUSES.map((stage) => ({
              id: stage,
              label: stage,
              count: counts[stage],
            })),
          ]}
          value={tab}
          onChange={(value) => onFilter(() => setTab(value))}
          layoutId="rentals-tab"
        />
        <div className="flex flex-wrap items-center gap-2.5">
          <SearchInput
            value={query}
            onChange={(value) => onFilter(() => setQuery(value))}
            placeholder="Search rentals…"
            className="sm:w-60"
            aria-label="Search rentals"
          />
          <Select
            value={vehicle}
            onChange={(event) => onFilter(() => setVehicle(event.target.value))}
            options={[
              { value: "All", label: "All vehicles" },
              ...cars.map((c) => ({ value: c.id, label: c.name })),
            ]}
            aria-label="Filter by vehicle"
            className="h-11"
            wrapperClassName="w-full sm:w-[190px]"
          />
        </div>
      </div>

      {/* Table ----------------------------------------------------- */}
      <section className="mt-5 overflow-hidden rounded-card border border-line bg-surface">
        {rows.length === 0 ? (
          <EmptyState
            compact
            className="m-5 border-0 bg-transparent"
            icon={KeyRound}
            title="No rentals in this view"
            description="Switch tabs or clear the filters to see other rentals."
          />
        ) : (
          <TableShell>
            <thead>
              <tr>
                <Th>Rental</Th>
                <Th hide="sm">Customer</Th>
                <Th hide="md">Vehicle assignment</Th>
                <Th hide="lg">Out</Th>
                <Th hide="lg">Due back</Th>
                <Th hide="xl">Route</Th>
                <Th align="right">Value</Th>
                <Th hide="md">Stage</Th>
                <Th align="right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((rental) => (
                <Tr key={rental.id}>
                  <Td>
                    <button
                      type="button"
                      onClick={() => setSelected(rental)}
                      className="font-bold tracking-wide text-ink underline-offset-2 hover:underline"
                    >
                      {rental.id}
                    </button>
                    <p className="mt-0.5 text-[11.5px] text-muted">
                      {durationLabel(rental.days)}
                    </p>
                  </Td>
                  <Td hide="sm">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={rental.customerName} size="xs" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-ink">
                          {rental.customerName}
                        </p>
                        <p className="truncate text-[11.5px] text-muted">
                          {rental.customerPhone}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td hide="md">
                    <div className="flex items-center gap-2.5">
                      <CarImage
                        src={rental.carImage}
                        alt={rental.carName}
                        width={120}
                        height={90}
                        rounded="rounded-[9px]"
                        className="aspect-4/3 w-11 shrink-0"
                      />
                      <div className="min-w-0">
                        <select
                          value={rental.carId}
                          onChange={(event) => reassign(rental, event.target.value)}
                          aria-label={`Reassign vehicle for ${rental.id}`}
                          className="max-w-[170px] cursor-pointer truncate rounded-[9px] border border-line bg-surface px-2 py-1 text-[12.5px] font-semibold text-ink transition outline-none hover:border-ink focus:border-ink"
                        >
                          {cars.map((car) => (
                            <option key={car.id} value={car.id}>
                              {car.name}
                            </option>
                          ))}
                        </select>
                        <p className="mt-1 truncate text-[11px] text-muted">
                          {rental.carRegistration}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td hide="lg" className="whitespace-nowrap text-muted">
                    {formatDate(rental.pickupDate)}
                    <span className="block text-[11.5px]">
                      {formatTime(rental.pickupTime)}
                    </span>
                  </Td>
                  <Td hide="lg" className="whitespace-nowrap text-muted">
                    {formatDate(rental.returnDate)}
                    <span className="block text-[11.5px]">
                      {formatTime(rental.returnTime)}
                    </span>
                  </Td>
                  <Td hide="xl">
                    <span className="flex max-w-[190px] items-center gap-1.5 text-[12px] text-muted">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {rental.pickupLocation.split(" — ")[0]} →{" "}
                        {rental.dropLocation.split(" — ")[0]}
                      </span>
                    </span>
                  </Td>
                  <Td align="right">
                    <span className="font-bold text-ink">
                      {formatINR(rental.amount)}
                    </span>
                  </Td>
                  <Td hide="md">
                    <Badge status={rental.rentalStage} dot>
                      {rental.rentalStage}
                    </Badge>
                  </Td>
                  <Td align="right">
                    <div className="flex justify-end gap-1.5">
                      {rental.rentalStage === "Active" ||
                      rental.rentalStage === "Overdue" ? (
                        <Button
                          variant="subtle"
                          size="xs"
                          onClick={() => setStage(rental, "Completed")}
                        >
                          Check in
                        </Button>
                      ) : rental.rentalStage === "Upcoming" ? (
                        <Button
                          variant="subtle"
                          size="xs"
                          onClick={() => setStage(rental, "Active")}
                        >
                          Hand over
                        </Button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelected(rental)}
                        aria-label={`Open ${rental.id}`}
                        className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                      >
                        <ArrowRight className="size-3.5" />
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
            label="rentals"
          />
        ) : null}
      </section>

      {/* Vehicle availability board -------------------------------- */}
      <section className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-[16px] font-bold text-ink">Vehicle availability</h2>
          <p className="mt-1 text-[12.5px] text-muted">
            Live status of every car in the fleet.
          </p>
        </div>
        <ul className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => {
            const active = rentals.find(
              (r) => r.carId === car.id && r.rentalStage === "Active"
            );
            return (
              <li
                key={car.id}
                className="flex items-center gap-3 rounded-field border border-line bg-cream/50 p-3"
              >
                <CarImage
                  src={car.images?.[0]}
                  alt={car.name}
                  width={140}
                  height={105}
                  rounded="rounded-[10px]"
                  className="aspect-4/3 w-14 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-ink">
                    {car.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11.5px] text-muted">
                    {active
                      ? `With ${active.customerName} until ${formatDate(active.returnDate)}`
                      : car.availability === "Maintenance"
                        ? "In for scheduled service"
                        : "Free to book"}
                  </p>
                </div>
                <Badge status={car.availability} dot className="shrink-0">
                  {car.availability}
                </Badge>
              </li>
            );
          })}
        </ul>
      </section>

      <BookingDetailModal
        booking={selected}
        onClose={() => setSelected(null)}
        onStatusChange={changeStatus}
      />
    </div>
  );
}
