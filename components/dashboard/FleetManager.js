"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  MoreVertical,
  Eye,
  CarFront,
  RotateCcw,
  LayoutGrid,
  List,
  Star,
} from "lucide-react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import CarFormModal from "./CarFormModal";
import { TableShell, Th, Td, Tr } from "./DataTable";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import CarImage from "@/components/ui/CarImage";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Select } from "@/components/ui/Field";
import Dropdown, { DropdownItem, DropdownSeparator } from "@/components/ui/Dropdown";
import { useToast } from "@/components/ui/Toast";
import { useCollection, STORAGE_KEYS } from "@/lib/useCollection";
import { cars as seedCars } from "@/data/cars";
import { CATEGORIES, AVAILABILITY } from "@/lib/constants";
import { cn, formatINR, formatINRCompact, paginate } from "@/lib/utils";

const PER_PAGE = 8;

export default function FleetManager() {
  const { toast } = useToast();
  const { items: cars, setItems: setCars, reset } = useCollection(
    STORAGE_KEYS.cars,
    seedCars
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [view, setView] = useState("table");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return cars.filter((car) => {
      if (category !== "All" && car.category !== category) return false;
      if (availability !== "All" && car.availability !== availability) return false;
      if (!needle) return true;
      return `${car.name} ${car.registration} ${car.fuel} ${car.transmission}`
        .toLowerCase()
        .includes(needle);
    });
  }, [cars, query, category, availability]);

  const { rows, pages, total, from, to } = paginate(filtered, page, PER_PAGE);

  const stats = useMemo(
    () => ({
      total: cars.length,
      available: cars.filter((c) => c.availability === "Available").length,
      rented: cars.filter((c) => c.availability === "Rented").length,
      value: cars.reduce((sum, c) => sum + c.pricePerDay, 0),
    }),
    [cars]
  );

  const saveCar = (record, isEdit) => {
    if (isEdit) {
      setCars(cars.map((c) => (c.id === record.id ? record : c)));
      toast({
        title: `${record.name} updated`,
        description: "Changes are live on the customer site.",
      });
    } else {
      const exists = cars.some((c) => c.id === record.id);
      const finalRecord = exists
        ? { ...record, id: `${record.id}-${cars.length + 1}` }
        : record;
      setCars([finalRecord, ...cars]);
      toast({
        title: `${record.name} added to the fleet`,
        description: `Listed at ${formatINR(record.pricePerDay)} per day.`,
      });
    }
  };

  const removeCar = () => {
    if (!deleting) return;
    setCars(cars.filter((c) => c.id !== deleting.id));
    toast({
      title: `${deleting.name} removed`,
      description: "The listing no longer appears on the website.",
      variant: "info",
    });
    setDeleting(null);
    setPage(1);
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (car) => {
    setEditing(car);
    setFormOpen(true);
  };

  const onFilter = (fn) => {
    fn();
    setPage(1);
  };

  return (
    <div>
      <PageHeader
        title="Fleet management"
        description="Every vehicle DriveOn owns, with its rate, availability and listing copy. Changes persist in this browser."
        actions={
          <>
            <Button variant="outline" size="md" icon={RotateCcw} onClick={reset}>
              Reset demo
            </Button>
            <Button variant="primary" size="md" icon={Plus} onClick={openAdd}>
              Add vehicle
            </Button>
          </>
        }
      />

      {/* Stats --------------------------------------------------- */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={CarFront} label="Fleet size" value={stats.total} tone="ink" />
        <StatCard
          icon={Star}
          label="Available now"
          value={stats.available}
          tone="soft"
        />
        <StatCard icon={List} label="Out on rent" value={stats.rented} tone="cream" />
        <StatCard
          icon={LayoutGrid}
          label="Combined daily rate"
          value={formatINRCompact(stats.value)}
          tone="accent"
        />
      </div>

      {/* Toolbar -------------------------------------------------- */}
      <section className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
          <SearchInput
            value={query}
            onChange={(value) => onFilter(() => setQuery(value))}
            placeholder="Search by name, registration or fuel…"
            className="xl:w-72"
            aria-label="Search vehicles"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              value={category}
              onChange={(event) => onFilter(() => setCategory(event.target.value))}
              options={["All", ...CATEGORIES]}
              aria-label="Filter by category"
              className="h-11"
              wrapperClassName="w-full sm:w-[160px]"
            />
            <Select
              value={availability}
              onChange={(event) => onFilter(() => setAvailability(event.target.value))}
              options={["All", ...AVAILABILITY]}
              aria-label="Filter by availability"
              className="h-11"
              wrapperClassName="w-full sm:w-[160px]"
            />
            <div
              className="hidden items-center gap-1 rounded-field border border-line p-1 sm:flex"
              role="group"
              aria-label="Change layout"
            >
              {[
                { id: "table", icon: List, label: "Table view" },
                { id: "grid", icon: LayoutGrid, label: "Grid view" },
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  aria-label={label}
                  aria-pressed={view === id}
                  className={cn(
                    "grid size-9 place-items-center rounded-[10px] transition",
                    view === id
                      ? "bg-ink text-white"
                      : "text-muted hover:bg-cream hover:text-ink"
                  )}
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            compact
            className="m-5 border-0 bg-transparent"
            icon={CarFront}
            title="No vehicles match"
            description="Adjust the filters, or add a new vehicle to the fleet."
            action={
              <Button variant="primary" icon={Plus} onClick={openAdd}>
                Add vehicle
              </Button>
            }
          />
        ) : view === "table" ? (
          <TableShell>
            <thead>
              <tr>
                <Th>Vehicle</Th>
                <Th hide="sm">Category</Th>
                <Th hide="lg">Registration</Th>
                <Th hide="md">Fuel / gearbox</Th>
                <Th align="center" hide="xl">Seats</Th>
                <Th align="right">Per day</Th>
                <Th align="right" hide="xl">Deposit</Th>
                <Th hide="md">Status</Th>
                <Th align="right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((car) => (
                <Tr key={car.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <CarImage
                        src={car.images?.[0]}
                        alt={car.name}
                        width={160}
                        height={120}
                        rounded="rounded-[10px]"
                        className="aspect-4/3 w-14 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-bold text-ink">
                          {car.name}
                        </p>
                        <p className="truncate text-[11.5px] text-muted">
                          {car.brand} · {car.year}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td hide="sm">
                    <Badge variant="neutral">{car.category}</Badge>
                  </Td>
                  <Td hide="lg" className="whitespace-nowrap text-muted">{car.registration}</Td>
                  <Td hide="md" className="whitespace-nowrap text-muted">
                    {car.fuel} · {car.transmission}
                  </Td>
                  <Td hide="xl" align="center" className="text-muted">
                    {car.seats}
                  </Td>
                  <Td align="right">
                    <span className="font-bold text-ink">
                      {formatINR(car.pricePerDay)}
                    </span>
                  </Td>
                  <Td hide="xl" align="right" className="text-muted">
                    {formatINR(car.securityDeposit)}
                  </Td>
                  <Td hide="md">
                    <Badge status={car.availability} dot>
                      {car.availability}
                    </Badge>
                  </Td>
                  <Td align="right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(car)}
                        aria-label={`Edit ${car.name}`}
                        className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <Dropdown
                        width="w-48"
                        trigger={({ toggle, open }) => (
                          <button
                            type="button"
                            onClick={toggle}
                            aria-expanded={open}
                            aria-label={`More actions for ${car.name}`}
                            className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                          >
                            <MoreVertical className="size-4" />
                          </button>
                        )}
                      >
                        <DropdownItem
                          icon={Eye}
                          onClick={() => window.open(`/cars/${car.id}`, "_blank")}
                        >
                          View listing
                        </DropdownItem>
                        <DropdownItem icon={Pencil} onClick={() => openEdit(car)}>
                          Edit vehicle
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem
                          icon={Trash2}
                          danger
                          onClick={() => setDeleting(car)}
                        >
                          Delete vehicle
                        </DropdownItem>
                      </Dropdown>
                    </div>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        ) : (
          <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {rows.map((car) => (
              <article
                key={car.id}
                className="overflow-hidden rounded-card border border-line bg-surface p-3"
              >
                <div className="relative">
                  <CarImage
                    src={car.images?.[0]}
                    alt={car.name}
                    width={600}
                    height={420}
                    rounded="rounded-[14px]"
                    className="aspect-16/11 w-full"
                  />
                  <Badge
                    status={car.availability}
                    dot
                    className="absolute top-2.5 left-2.5 bg-surface/95 backdrop-blur-sm"
                  >
                    {car.availability}
                  </Badge>
                </div>
                <div className="px-1 pt-3.5">
                  <p className="text-[10.5px] font-bold tracking-[0.1em] text-muted uppercase">
                    {car.category} · {car.registration}
                  </p>
                  <h3 className="mt-1 truncate text-[15px] font-bold text-ink">
                    {car.name}
                  </h3>
                  <p className="mt-1 text-[12px] text-muted">
                    {car.fuel} · {car.transmission} · {car.seats} seats
                  </p>
                  <div className="mt-3.5 flex items-center justify-between border-t border-line pt-3.5">
                    <p className="text-[17px] font-extrabold text-ink">
                      {formatINR(car.pricePerDay)}
                      <span className="ml-1 text-[11px] font-semibold text-muted">
                        /day
                      </span>
                    </p>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(car)}
                        aria-label={`Edit ${car.name}`}
                        className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-ink hover:text-ink"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(car)}
                        aria-label={`Delete ${car.name}`}
                        className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition hover:border-danger hover:text-danger"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {rows.length > 0 ? (
          <Pagination
            page={page}
            pages={pages}
            total={total}
            from={from}
            to={to}
            onChange={setPage}
            label="vehicles"
          />
        ) : null}
      </section>

      <CarFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={saveCar}
        car={editing}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={removeCar}
        title={`Delete ${deleting?.name ?? "this vehicle"}?`}
        description="The vehicle will be removed from the fleet and will no longer appear on the customer website. You can restore the demo data at any time."
        confirmLabel="Delete vehicle"
      />
    </div>
  );
}
