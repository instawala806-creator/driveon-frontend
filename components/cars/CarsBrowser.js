"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  CarFront,
  ArrowUpDown,
  CalendarDays,
  MapPin,
} from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import SearchInput from "@/components/ui/SearchInput";
import EmptyState from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Field";
import { CarCardSkeleton } from "@/components/ui/Skeleton";
import CarCard from "./CarCard";
import CarListItem from "./CarListItem";
import CarFilters from "./CarFilters";
import { cars as seedCars, priceBounds } from "@/data/cars";
import { STORAGE_KEYS, readStore } from "@/lib/storage";
import { cn, formatDate } from "@/lib/utils";

const SORTS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Newest first" },
];

const bounds = priceBounds(seedCars);

const baseFilters = {
  categories: [],
  fuels: [],
  transmissions: [],
  seats: [],
  availableOnly: false,
  maxPrice: bounds.max,
};

export default function CarsBrowser() {
  const searchParams = useSearchParams();
  const [cars, setCars] = useState(seedCars);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recommended");
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState(baseFilters);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const pickup = searchParams.get("pickup");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const categoryParam = searchParams.get("category");

  /* Pull admin edits out of localStorage once mounted. */
  useEffect(() => {
    const stored = readStore(STORAGE_KEYS.cars, null);
    if (Array.isArray(stored) && stored.length) setCars(stored);
    const timer = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(timer);
  }, []);

  /* Honour ?category= coming from the footer or hero shortcuts. */
  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, categories: [categoryParam] }));
    }
  }, [categoryParam]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    let list = cars.filter((car) => {
      if (needle) {
        const haystack =
          `${car.name} ${car.brand} ${car.model} ${car.category} ${car.fuel} ${car.transmission}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      if (filters.categories.length && !filters.categories.includes(car.category))
        return false;
      if (filters.fuels.length && !filters.fuels.includes(car.fuel)) return false;
      if (
        filters.transmissions.length &&
        !filters.transmissions.includes(car.transmission)
      )
        return false;
      if (filters.seats.length && !filters.seats.includes(car.seats)) return false;
      if (filters.availableOnly && car.availability !== "Available") return false;
      if (car.pricePerDay > filters.maxPrice) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.pricePerDay - b.pricePerDay;
        case "price-desc":
          return b.pricePerDay - a.pricePerDay;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.year - a.year;
        default: {
          const availability =
            (a.availability === "Available" ? 0 : 1) -
            (b.availability === "Available" ? 0 : 1);
          return availability !== 0 ? availability : b.rating - a.rating;
        }
      }
    });

    return list;
  }, [cars, query, filters, sort]);

  const reset = () => {
    setFilters(baseFilters);
    setQuery("");
  };

  const hasSearchContext = Boolean(pickup || from);

  return (
    <>
      {/* Page header ------------------------------------------------ */}
      <section className="border-b border-line bg-surface py-10 sm:py-12">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                <CarFront className="size-3.5" aria-hidden="true" />
                Our fleet
              </span>
              <h1 className="mt-4 text-[32px] leading-[1.1] font-extrabold text-ink sm:text-[42px]">
                Twelve cars. One standard.
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                Filter by what actually matters — budget, body style, fuel and
                gearbox. Every listing shows the exact car you will be handed.
              </p>
            </div>

            {hasSearchContext ? (
              <div className="rounded-card border border-line bg-cream px-5 py-4">
                <p className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                  Your search
                </p>
                {pickup ? (
                  <p className="mt-2.5 flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <MapPin className="size-3.5 text-muted" aria-hidden="true" />
                    {pickup}
                  </p>
                ) : null}
                {from && to ? (
                  <p className="mt-1.5 flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <CalendarDays className="size-3.5 text-muted" aria-hidden="true" />
                    {formatDate(from)} → {formatDate(to)}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Body --------------------------------------------------------- */}
      <section className="py-8 sm:py-10">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
            {/* Desktop filters */}
            <CarFilters
              filters={filters}
              onChange={setFilters}
              onReset={reset}
              bounds={bounds}
              resultCount={results.length}
              className="sticky top-24 hidden h-fit lg:block"
            />

            <div className="min-w-0">
              {/* Toolbar -------------------------------------------- */}
              <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-3.5 sm:flex-row sm:items-center">
                <SearchInput
                  value={query}
                  onChange={setQuery}
                  placeholder="Search by brand, model or category…"
                  className="flex-1"
                  aria-label="Search cars"
                />

                <div className="flex items-center gap-2.5">
                  <Button
                    variant="outline"
                    size="md"
                    icon={SlidersHorizontal}
                    onClick={() => setSheetOpen(true)}
                    className="lg:hidden"
                  >
                    Filters
                  </Button>

                  <Select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    options={SORTS}
                    icon={ArrowUpDown}
                    aria-label="Sort cars"
                    className="h-11"
                    wrapperClassName="w-full sm:w-[180px]"
                  />

                  <div
                    className="hidden items-center gap-1 rounded-field border border-line p-1 sm:flex"
                    role="group"
                    aria-label="Change layout"
                  >
                    {[
                      { id: "grid", icon: LayoutGrid, label: "Grid view" },
                      { id: "list", icon: List, label: "List view" },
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

              {/* Result count ---------------------------------------- */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-[13px] text-muted">
                  Showing{" "}
                  <span className="font-bold text-ink">{results.length}</span>{" "}
                  {results.length === 1 ? "car" : "cars"}
                  {query ? (
                    <>
                      {" "}
                      for “<span className="font-semibold text-ink">{query}</span>”
                    </>
                  ) : null}
                </p>
              </div>

              {/* Results ---------------------------------------------- */}
              {loading ? (
                <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <CarCardSkeleton key={i} />
                  ))}
                </div>
              ) : results.length === 0 ? (
                <EmptyState
                  className="mt-5"
                  title="No cars match those filters"
                  description="Try widening your price range or clearing a filter or two — the fleet is only twelve cars deep."
                  action={
                    <Button variant="primary" onClick={reset}>
                      Clear all filters
                    </Button>
                  }
                />
              ) : (
                <motion.div
                  layout
                  className={cn(
                    "mt-5 grid gap-5",
                    view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
                  )}
                >
                  <AnimatePresence mode="popLayout">
                    {results.map((car, index) =>
                      view === "grid" ? (
                        <motion.div
                          key={car.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
                        >
                          <CarCard car={car} priority={index < 3} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key={car.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
                        >
                          <CarListItem car={car} />
                        </motion.div>
                      )
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Mobile filter sheet ------------------------------------------ */}
      <AnimatePresence>
        {sheetOpen ? (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="thin-scrollbar absolute inset-y-0 left-0 w-[88%] max-w-sm overflow-y-auto bg-cream p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-[17px] font-bold text-ink">Filters</h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close filters"
                  className="grid size-9 place-items-center rounded-full border border-line bg-surface text-ink"
                >
                  <X className="size-4" />
                </button>
              </div>
              <CarFilters
                filters={filters}
                onChange={setFilters}
                onReset={reset}
                bounds={bounds}
                resultCount={results.length}
              />
              <Button
                variant="primary"
                size="lg"
                fullWidth
                className="mt-4"
                onClick={() => setSheetOpen(false)}
              >
                Show {results.length} {results.length === 1 ? "car" : "cars"}
              </Button>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
