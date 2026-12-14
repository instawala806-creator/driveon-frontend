"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Clock,
  CarFront,
  ShieldCheck,
  Check,
  Sparkles,
} from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import CarImage from "@/components/ui/CarImage";
import { Input, Select, Textarea, Checkbox } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import PriceBreakdown from "./PriceBreakdown";
import BookingSuccess from "./BookingSuccess";
import { cars as seedCars, getCarById } from "@/data/cars";
import { bookings as seedBookings, createBookingRecord } from "@/data/bookings";
import { LOCATIONS, TIME_SLOTS } from "@/lib/constants";
import { STORAGE_KEYS, readStore, writeStore } from "@/lib/storage";
import {
  addDays,
  calculateQuote,
  durationLabel,
  formatINR,
  isEmail,
  isPhone,
  makeId,
  rentalDays,
  toDateInputValue,
} from "@/lib/utils";
import { useToday } from "@/lib/useToday";

const STEPS = [
  { id: 1, label: "Your details" },
  { id: 2, label: "Trip & vehicle" },
  { id: 3, label: "Review & confirm" },
];

export default function BookingFlow() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const today = useToday();

  const [fleet, setFleet] = useState(seedCars);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    carId: "",
    pickupLocation: LOCATIONS[0],
    dropLocation: LOCATIONS[0],
    pickupDate: "",
    pickupTime: "10:00",
    returnDate: "",
    returnTime: "10:00",
    notes: "",
    insurance: true,
    driver: false,
    delivery: false,
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const carParam = searchParams.get("car");

  /* Hydrate fleet + any saved search once mounted. */
  useEffect(() => {
    const storedCars = readStore(STORAGE_KEYS.cars, null);
    const list = Array.isArray(storedCars) && storedCars.length ? storedCars : seedCars;
    setFleet(list);

    const search = readStore(STORAGE_KEYS.search, null);
    const draft = readStore(STORAGE_KEYS.draft, null);
    const now = new Date();

    setForm((prev) => ({
      ...prev,
      ...(draft || {}),
      carId: carParam || draft?.carId || list[0]?.id || "",
      pickupLocation: search?.pickupLocation || draft?.pickupLocation || prev.pickupLocation,
      dropLocation: search?.dropLocation || draft?.dropLocation || prev.dropLocation,
      pickupDate:
        search?.pickupDate || draft?.pickupDate || toDateInputValue(addDays(now, 1)),
      returnDate:
        search?.returnDate || draft?.returnDate || toDateInputValue(addDays(now, 4)),
      pickupTime: search?.pickupTime || draft?.pickupTime || prev.pickupTime,
      returnTime: search?.returnTime || draft?.returnTime || prev.returnTime,
      terms: false,
    }));
  }, [carParam]);

  /* Keep a draft so a refresh does not lose the form. */
  useEffect(() => {
    if (confirmed || !form.carId) return;
    writeStore(STORAGE_KEYS.draft, form);
  }, [form, confirmed]);

  const car = useMemo(() => getCarById(form.carId, fleet), [form.carId, fleet]);
  const days = rentalDays(form.pickupDate, form.returnDate);
  const extras = {
    insurance: form.insurance,
    driver: form.driver,
    delivery: form.delivery,
  };
  const quote = useMemo(
    () => (car ? calculateQuote(car, days, extras) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [car, days, form.insurance, form.driver, form.delivery]
  );

  const set = (key) => (event) => {
    const value = event?.target
      ? event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value
      : event;
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please tell us your name";
    else if (form.name.trim().length < 3) next.name = "Enter your full name";
    if (!form.email.trim()) next.email = "An email address is required";
    else if (!isEmail(form.email)) next.email = "That email does not look right";
    if (!form.phone.trim()) next.phone = "A phone number is required";
    else if (!isPhone(form.phone))
      next.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.carId) next.carId = "Choose a vehicle";
    if (!form.pickupLocation) next.pickupLocation = "Choose a pickup location";
    if (!form.dropLocation) next.dropLocation = "Choose a drop-off location";
    if (!form.pickupDate) next.pickupDate = "Pickup date is required";
    else if (today && form.pickupDate < today)
      next.pickupDate = "Pickup cannot be in the past";
    if (!form.returnDate) next.returnDate = "Return date is required";
    else if (form.returnDate < form.pickupDate)
      next.returnDate = "Return must be on or after pickup";
    if (
      form.pickupDate &&
      form.pickupDate === form.returnDate &&
      form.returnTime <= form.pickupTime
    )
      next.returnTime = "Return time must be later than pickup";
    if (!form.terms) next.terms = "Please accept the rental terms to continue";

    setErrors(next);
    return next;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    const keys = Object.keys(found);

    if (keys.length) {
      toast({
        title: `${keys.length} ${keys.length === 1 ? "field needs" : "fields need"} attention`,
        description: "Scroll up to review the highlighted fields.",
        variant: "error",
      });
      const el = document.querySelector(`[data-field="${keys[0]}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);

    // Frontend demo: persist locally instead of calling an API.
    window.setTimeout(() => {
      const record = createBookingRecord(
        {
          id: makeId("DO"),
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          carId: form.carId,
          pickupLocation: form.pickupLocation,
          dropLocation: form.dropLocation,
          pickupDate: form.pickupDate,
          pickupTime: form.pickupTime,
          returnDate: form.returnDate,
          returnTime: form.returnTime,
          amount: quote.total,
          createdAt: toDateInputValue(new Date()),
        },
        car
      );

      const existing = readStore(STORAGE_KEYS.bookings, null);
      const list = Array.isArray(existing) && existing.length ? existing : seedBookings;
      writeStore(STORAGE_KEYS.bookings, [record, ...list]);
      writeStore(STORAGE_KEYS.draft, null);

      setConfirmed(record);
      setSubmitting(false);
      toast({
        title: "Booking request submitted",
        description: `Reference ${record.id} · we will confirm shortly.`,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 850);
  };

  if (confirmed) {
    return (
      <BookingSuccess
        booking={confirmed}
        car={getCarById(confirmed.carId, fleet)}
        onNewBooking={() => {
          setConfirmed(null);
          setForm((prev) => ({ ...prev, terms: false, notes: "" }));
        }}
      />
    );
  }

  return (
    <>
      {/* Header ------------------------------------------------------ */}
      <section className="border-b border-line bg-surface py-10 sm:py-12">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Booking
          </span>
          <h1 className="mt-4 text-[32px] leading-[1.1] font-extrabold text-ink sm:text-[42px]">
            Reserve your car
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Fill in your details and we will hold the car for you. No payment is
            taken online — you settle at pickup.
          </p>

          {/* Stepper */}
          <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            {STEPS.map((step, index) => (
              <li key={step.id} className="flex items-center gap-3">
                <span className="flex items-center gap-2.5">
                  <span className="grid size-7 place-items-center rounded-full bg-ink text-[12px] font-bold text-accent">
                    {step.id}
                  </span>
                  <span className="text-[13px] font-semibold text-ink">
                    {step.label}
                  </span>
                </span>
                {index < STEPS.length - 1 ? (
                  <span className="hidden h-px w-10 bg-line-strong sm:block" aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Form -------------------------------------------------------- */}
      <Container className="py-10 sm:py-12">
        <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 lg:col-span-7 xl:col-span-8">
            {/* 1. Customer details ------------------------------------ */}
            <fieldset className="rounded-card border border-line bg-surface">
              <legend className="sr-only">Your details</legend>
              <div className="border-b border-line px-5 py-4 sm:px-6">
                <h2 className="text-[16px] font-bold text-ink">
                  1 · Your details
                </h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  We use these only to confirm this booking.
                </p>
              </div>
              <div className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-6">
                <div data-field="name" className="sm:col-span-2">
                  <Input
                    label="Full name"
                    icon={User}
                    placeholder="e.g. Aarav Mehta"
                    value={form.name}
                    onChange={set("name")}
                    error={errors.name}
                    required
                    autoComplete="name"
                  />
                </div>
                <div data-field="email">
                  <Input
                    type="email"
                    label="Email address"
                    icon={Mail}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                    required
                    autoComplete="email"
                  />
                </div>
                <div data-field="phone">
                  <Input
                    type="tel"
                    label="Phone number"
                    icon={Phone}
                    placeholder="98200 00000"
                    value={form.phone}
                    onChange={set("phone")}
                    error={errors.phone}
                    hint={!errors.phone ? "Indian mobile number" : undefined}
                    required
                    autoComplete="tel"
                  />
                </div>
              </div>
            </fieldset>

            {/* 2. Trip details ------------------------------------------ */}
            <fieldset className="rounded-card border border-line bg-surface">
              <legend className="sr-only">Trip and vehicle</legend>
              <div className="border-b border-line px-5 py-4 sm:px-6">
                <h2 className="text-[16px] font-bold text-ink">
                  2 · Trip &amp; vehicle
                </h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  Where you are collecting from, and when.
                </p>
              </div>
              <div className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-6">
                <div data-field="carId" className="sm:col-span-2">
                  <Select
                    label="Selected vehicle"
                    icon={CarFront}
                    value={form.carId}
                    onChange={set("carId")}
                    error={errors.carId}
                    required
                    options={fleet.map((item) => ({
                      value: item.id,
                      label: `${item.name} — ${item.category} · ${formatINR(item.pricePerDay)}/day${
                        item.availability !== "Available"
                          ? ` (${item.availability})`
                          : ""
                      }`,
                    }))}
                  />
                </div>

                <div data-field="pickupLocation">
                  <Select
                    label="Pickup location"
                    icon={MapPin}
                    value={form.pickupLocation}
                    onChange={set("pickupLocation")}
                    options={LOCATIONS}
                    error={errors.pickupLocation}
                    required
                  />
                </div>
                <div data-field="dropLocation">
                  <Select
                    label="Drop-off location"
                    icon={MapPin}
                    value={form.dropLocation}
                    onChange={set("dropLocation")}
                    options={LOCATIONS}
                    error={errors.dropLocation}
                    required
                  />
                </div>

                <div data-field="pickupDate">
                  <Input
                    type="date"
                    label="Pickup date"
                    icon={CalendarDays}
                    value={form.pickupDate}
                    min={today || undefined}
                    onChange={set("pickupDate")}
                    error={errors.pickupDate}
                    required
                  />
                </div>
                <div data-field="pickupTime">
                  <Select
                    label="Pickup time"
                    icon={Clock}
                    value={form.pickupTime}
                    onChange={set("pickupTime")}
                    options={TIME_SLOTS}
                    error={errors.pickupTime}
                    required
                  />
                </div>
                <div data-field="returnDate">
                  <Input
                    type="date"
                    label="Return date"
                    icon={CalendarDays}
                    value={form.returnDate}
                    min={form.pickupDate || today || undefined}
                    onChange={set("returnDate")}
                    error={errors.returnDate}
                    required
                  />
                </div>
                <div data-field="returnTime">
                  <Select
                    label="Return time"
                    icon={Clock}
                    value={form.returnTime}
                    onChange={set("returnTime")}
                    options={TIME_SLOTS}
                    error={errors.returnTime}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <Textarea
                    label="Anything we should know? (optional)"
                    placeholder="Flight number, preferred delivery window, child seat required…"
                    value={form.notes}
                    onChange={set("notes")}
                    rows={3}
                  />
                </div>
              </div>
            </fieldset>

            {/* 3. Extras + terms ----------------------------------------- */}
            <fieldset className="rounded-card border border-line bg-surface">
              <legend className="sr-only">Add-ons and terms</legend>
              <div className="border-b border-line px-5 py-4 sm:px-6">
                <h2 className="text-[16px] font-bold text-ink">
                  3 · Add-ons &amp; confirmation
                </h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  Optional extras, priced per day where applicable.
                </p>
              </div>
              <div className="space-y-4 px-5 py-5 sm:px-6">
                <Checkbox
                  label="Damage waiver — ₹199 per day"
                  description="Reduces the ₹10,000 damage excess to zero. Recommended for highway trips."
                  checked={form.insurance}
                  onChange={set("insurance")}
                />
                <Checkbox
                  label="Chauffeur service — ₹899 per day"
                  description="A professional driver for up to ten hours of duty each day."
                  checked={form.driver}
                  onChange={set("driver")}
                />
                <Checkbox
                  label="Doorstep delivery & collection — ₹499 one-off"
                  description="We bring the car to you and collect it when you are done."
                  checked={form.delivery}
                  onChange={set("delivery")}
                />

                <div data-field="terms" className="border-t border-line pt-4">
                  <Checkbox
                    label="I accept the DriveOn rental terms"
                    description="Valid licence held for 1+ year, 250 km per day included, refundable deposit collected at pickup."
                    checked={form.terms}
                    onChange={set("terms")}
                  />
                  {errors.terms ? (
                    <p className="mt-2 text-[12px] font-medium text-danger">
                      {errors.terms}
                    </p>
                  ) : null}
                </div>
              </div>
            </fieldset>
          </div>

          {/* Summary sidebar -------------------------------------------- */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-24 space-y-4">
              <motion.div
                layout
                className="overflow-hidden rounded-panel border border-line bg-surface shadow-card"
              >
                {car ? (
                  <>
                    <div className="flex gap-4 border-b border-line p-4">
                      <CarImage
                        src={car.images?.[0]}
                        alt={car.name}
                        width={400}
                        height={300}
                        rounded="rounded-[14px]"
                        className="aspect-4/3 w-28 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10.5px] font-bold tracking-[0.1em] text-muted uppercase">
                          {car.category}
                        </p>
                        <h3 className="mt-1 truncate text-[15px] font-bold text-ink">
                          {car.name}
                        </h3>
                        <p className="mt-1 text-[12px] text-muted">
                          {car.transmission} · {car.fuel} · {car.seats} seats
                        </p>
                        <div className="mt-2">
                          <Badge status={car.availability} dot>
                            {car.availability}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-b border-line bg-cream px-5 py-3.5">
                      <span className="text-[12px] font-semibold text-muted">
                        Rental duration
                      </span>
                      <span className="text-[13px] font-bold text-ink">
                        {days > 0 ? durationLabel(days) : "—"}
                      </span>
                    </div>

                    <PriceBreakdown car={car} quote={quote} extras={extras} />
                  </>
                ) : (
                  <div className="p-6 text-center text-[13px] text-muted">
                    Select a vehicle to see the price breakdown.
                  </div>
                )}
              </motion.div>

              <Button
                type="submit"
                variant="primary"
                size="xl"
                fullWidth
                loading={submitting}
                icon={submitting ? undefined : Check}
              >
                {submitting ? "Submitting request…" : "Submit booking request"}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[12px] text-muted">
                <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
                No card required · Free cancellation up to 24 hours before pickup
              </p>
            </div>
          </div>
        </form>
      </Container>
    </>
  );
}
