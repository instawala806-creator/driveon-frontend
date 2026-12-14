"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, MapPinned, CalendarDays, Search, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { LOCATIONS } from "@/lib/constants";
import { STORAGE_KEYS, readStore, writeStore } from "@/lib/storage";
import { addDays, rentalDays, toDateInputValue, durationLabel } from "@/lib/utils";
import { useToday } from "@/lib/useToday";
import { cn } from "@/lib/utils";

/* Pickup and return times are not asked for here — the hero bar stays to four
   fields, and the booking page collects the exact times later. */
const EMPTY = {
  pickupLocation: LOCATIONS[0],
  dropLocation: LOCATIONS[0],
  pickupDate: "",
  pickupTime: "10:00",
  returnDate: "",
  returnTime: "10:00",
};

/** One cell of the search bar: icon, label, and the control beneath it. */
function Cell({ icon: Icon, label, error, children, className }) {
  return (
    <div className={cn("flex items-center gap-3 px-4 py-3 sm:px-5", className)}>
      <Icon className="size-[18px] shrink-0 text-ink" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] leading-none font-bold text-ink">{label}</p>
        <div className="mt-1.5">{children}</div>
        {error ? (
          <p className="mt-1 text-[11.5px] font-medium text-danger">{error}</p>
        ) : null}
      </div>
    </div>
  );
}

const controlClass =
  "w-full cursor-pointer appearance-none truncate bg-transparent text-[13.5px] font-medium text-muted outline-none focus-visible:text-ink";

export default function BookingSearchForm({ className }) {
  const router = useRouter();
  const { toast } = useToast();
  const today = useToday();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  /* Restore the last search, or seed sensible defaults, after mount. */
  useEffect(() => {
    const saved = readStore(STORAGE_KEYS.search, null);
    const now = new Date();
    const defaults = {
      ...EMPTY,
      pickupDate: toDateInputValue(addDays(now, 1)),
      returnDate: toDateInputValue(addDays(now, 4)),
    };
    setForm(saved ? { ...defaults, ...saved } : defaults);
  }, []);

  const set = (key) => (event) => {
    const value = event?.target ? event.target.value : event;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const days = rentalDays(form.pickupDate, form.returnDate);

  const validate = () => {
    const next = {};
    if (!form.pickupLocation) next.pickupLocation = "Choose a pickup location";
    if (!form.dropLocation) next.dropLocation = "Choose a drop-off location";
    if (!form.pickupDate) next.pickupDate = "Pickup date is required";
    if (!form.returnDate) next.returnDate = "Return date is required";
    if (form.pickupDate && form.returnDate && form.returnDate < form.pickupDate) {
      next.returnDate = "Return must be on or after pickup";
    }
    if (today && form.pickupDate && form.pickupDate < today) {
      next.pickupDate = "Pickup cannot be in the past";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      toast({
        title: "Check your search details",
        description: "A couple of fields need attention before we can continue.",
        variant: "warning",
      });
      return;
    }
    writeStore(STORAGE_KEYS.search, form);
    toast({
      title: "Searching available cars",
      description: `${durationLabel(days)} from ${form.pickupLocation.split(" — ")[0]}.`,
    });
    const params = new URLSearchParams({
      pickup: form.pickupLocation,
      drop: form.dropLocation,
      from: form.pickupDate,
      to: form.returnDate,
    });
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Search available cars"
      className={cn(
        "rounded-[22px] border border-line bg-surface p-2 shadow-lift",
        className
      )}
    >
      {/* Four cells abreast need about 1280px before the labels start
          wrapping, so below xl the bar stacks instead of cramping. */}
      <div className="grid divide-y divide-line xl:grid-cols-[repeat(4,minmax(0,1fr))_auto] xl:divide-x xl:divide-y-0">
        <Cell icon={MapPin} label="Pickup Location" error={errors.pickupLocation}>
          <div className="flex items-center gap-1">
            <select
              value={form.pickupLocation}
              onChange={set("pickupLocation")}
              aria-label="Pickup location"
              className={controlClass}
            >
              {LOCATIONS.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
            <ChevronDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </div>
        </Cell>

        <Cell icon={MapPinned} label="Drop-off Location" error={errors.dropLocation}>
          <div className="flex items-center gap-1">
            <select
              value={form.dropLocation}
              onChange={set("dropLocation")}
              aria-label="Drop-off location"
              className={controlClass}
            >
              {LOCATIONS.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
            <ChevronDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </div>
        </Cell>

        <Cell icon={CalendarDays} label="Pickup Date" error={errors.pickupDate}>
          <input
            type="date"
            value={form.pickupDate}
            min={today || undefined}
            onChange={set("pickupDate")}
            aria-label="Pickup date"
            className={controlClass}
          />
        </Cell>

        <Cell icon={CalendarDays} label="Return Date" error={errors.returnDate}>
          <input
            type="date"
            value={form.returnDate}
            min={form.pickupDate || today || undefined}
            onChange={set("returnDate")}
            aria-label="Return date"
            className={controlClass}
          />
        </Cell>

        <div className="flex items-center p-2 lg:pr-1 lg:pl-3">
          <Button
            type="submit"
            variant="accent"
            size="lg"
            icon={Search}
            className="w-full lg:w-auto lg:px-7"
          >
            Search Available Cars
          </Button>
        </div>
      </div>
    </form>
  );
}
