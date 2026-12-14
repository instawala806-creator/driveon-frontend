"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import { CATEGORIES, FUEL_TYPES, TRANSMISSIONS } from "@/lib/constants";
import { cn, formatINR } from "@/lib/utils";

function Group({ title, children }) {
  return (
    <div className="border-b border-line px-5 py-5 last:border-b-0">
      <h3 className="mb-3.5 text-[12px] font-bold tracking-[0.1em] text-muted uppercase">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function CarFilters({
  filters,
  onChange,
  onReset,
  bounds,
  resultCount,
  className,
}) {
  const toggleIn = (key) => (value) => {
    const current = filters[key];
    onChange({
      ...filters,
      [key]: current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value],
    });
  };

  const activeCount =
    filters.categories.length +
    filters.fuels.length +
    filters.transmissions.length +
    filters.seats.length +
    (filters.availableOnly ? 1 : 0) +
    (filters.maxPrice < bounds.max ? 1 : 0);

  return (
    <aside
      className={cn(
        "overflow-hidden rounded-card border border-line bg-surface",
        className
      )}
      aria-label="Filter vehicles"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-muted" aria-hidden="true" />
          <h2 className="text-[15px] font-bold text-ink">Filters</h2>
          {activeCount > 0 ? (
            <span className="rounded-pill bg-ink px-2 py-0.5 text-[10.5px] font-bold text-white">
              {activeCount}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-muted transition hover:text-ink"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Price --------------------------------------------------------- */}
      <Group title="Price per day">
        <div className="flex items-baseline justify-between">
          <span className="text-[19px] font-extrabold text-ink">
            {formatINR(filters.maxPrice)}
          </span>
          <span className="text-[12px] text-muted">max per day</span>
        </div>
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={100}
          value={filters.maxPrice}
          onChange={(event) =>
            onChange({ ...filters, maxPrice: Number(event.target.value) })
          }
          aria-label="Maximum price per day"
          className="do-range mt-3.5 w-full"
        />
        <div className="mt-2 flex justify-between text-[11.5px] text-muted">
          <span>{formatINR(bounds.min)}</span>
          <span>{formatINR(bounds.max)}</span>
        </div>
      </Group>

      {/* Category ------------------------------------------------------- */}
      <Group title="Category">
        <div className="space-y-3">
          {CATEGORIES.map((category) => (
            <Checkbox
              key={category}
              label={category}
              checked={filters.categories.includes(category)}
              onChange={() => toggleIn("categories")(category)}
            />
          ))}
        </div>
      </Group>

      {/* Fuel ------------------------------------------------------------ */}
      <Group title="Fuel type">
        <div className="flex flex-wrap gap-2">
          {FUEL_TYPES.map((fuel) => {
            const active = filters.fuels.includes(fuel);
            return (
              <button
                key={fuel}
                type="button"
                aria-pressed={active}
                onClick={() => toggleIn("fuels")(fuel)}
                className={cn(
                  "rounded-pill border px-3 py-1.5 text-[12.5px] font-semibold transition",
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-line text-muted hover:border-ink hover:text-ink"
                )}
              >
                {fuel}
              </button>
            );
          })}
        </div>
      </Group>

      {/* Transmission ------------------------------------------------------ */}
      <Group title="Transmission">
        <div className="flex flex-wrap gap-2">
          {TRANSMISSIONS.map((item) => {
            const active = filters.transmissions.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => toggleIn("transmissions")(item)}
                className={cn(
                  "rounded-pill border px-3 py-1.5 text-[12.5px] font-semibold transition",
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-line text-muted hover:border-ink hover:text-ink"
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      </Group>

      {/* Seats --------------------------------------------------------------- */}
      <Group title="Seating capacity">
        <div className="flex flex-wrap gap-2">
          {[5, 7].map((count) => {
            const active = filters.seats.includes(count);
            return (
              <button
                key={count}
                type="button"
                aria-pressed={active}
                onClick={() => toggleIn("seats")(count)}
                className={cn(
                  "rounded-pill border px-3 py-1.5 text-[12.5px] font-semibold transition",
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-line text-muted hover:border-ink hover:text-ink"
                )}
              >
                {count} seats
              </button>
            );
          })}
        </div>
      </Group>

      {/* Availability ---------------------------------------------------------- */}
      <Group title="Availability">
        <Checkbox
          label="Available right now"
          description="Hide cars that are out on rent or in service"
          checked={filters.availableOnly}
          onChange={(event) =>
            onChange({ ...filters, availableOnly: event.target.checked })
          }
        />
      </Group>

      <div className="border-t border-line bg-cream/60 px-5 py-4">
        <p className="text-[13px] text-muted">
          <span className="font-bold text-ink">{resultCount}</span> of 12 cars
          match
        </p>
        {activeCount > 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            fullWidth
            className="mt-3"
          >
            Clear all filters
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
