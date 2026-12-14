"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Users,
  Fuel,
  Gauge,
  Briefcase,
  Snowflake,
  CalendarDays,
  Clock,
  MapPin,
  ShieldCheck,
  Check,
  Info,
  ArrowRight,
  DoorOpen,
  Route,
  Zap,
  CircleHelp,
} from "lucide-react";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import { Select, Input } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import CarGallery from "./CarGallery";
import CarCard from "./CarCard";
import { cars as seedCars, getCarById, similarCars } from "@/data/cars";
import { reviews as seedReviews } from "@/data/reviews";
import { RENTAL_TERMS, TIME_SLOTS, LOCATIONS } from "@/lib/constants";
import { STORAGE_KEYS, readStore, writeStore } from "@/lib/storage";
import {
  addDays,
  calculateQuote,
  durationLabel,
  formatDate,
  formatINR,
  rentalDays,
  toDateInputValue,
} from "@/lib/utils";
import { useToday } from "@/lib/useToday";

/* --- Small presentational helpers ------------------------------------- */

function SpecTile({ icon: Icon, label, value }) {
  return (
    <div className="rounded-field border border-line bg-cream px-4 py-3.5">
      <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-muted uppercase">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
      <p className="mt-1.5 text-[15px] font-bold text-ink">{value}</p>
    </div>
  );
}

function Panel({ title, description, children, className }) {
  return (
    <section className={className}>
      <h2 className="text-[20px] font-extrabold text-ink sm:text-[23px]">{title}</h2>
      {description ? (
        <p className="mt-2 text-[14px] leading-relaxed text-muted">{description}</p>
      ) : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/* --- Page --------------------------------------------------------------- */

export default function CarDetail({ carId }) {
  const router = useRouter();
  const { toast } = useToast();
  const today = useToday();

  const [fleet, setFleet] = useState(seedCars);
  const [resolved, setResolved] = useState(false);
  const [booking, setBooking] = useState({
    pickupLocation: LOCATIONS[0],
    dropLocation: LOCATIONS[0],
    pickupDate: "",
    pickupTime: "10:00",
    returnDate: "",
    returnTime: "10:00",
  });

  useEffect(() => {
    const stored = readStore(STORAGE_KEYS.cars, null);
    if (Array.isArray(stored) && stored.length) setFleet(stored);
    setResolved(true);
  }, []);

  useEffect(() => {
    const saved = readStore(STORAGE_KEYS.search, null);
    const now = new Date();
    setBooking((prev) => ({
      ...prev,
      pickupDate: saved?.pickupDate || toDateInputValue(addDays(now, 1)),
      returnDate: saved?.returnDate || toDateInputValue(addDays(now, 4)),
      pickupLocation: saved?.pickupLocation || prev.pickupLocation,
      dropLocation: saved?.dropLocation || prev.dropLocation,
      pickupTime: saved?.pickupTime || prev.pickupTime,
      returnTime: saved?.returnTime || prev.returnTime,
    }));
  }, []);

  const car = useMemo(() => getCarById(carId, fleet), [carId, fleet]);

  const days = rentalDays(booking.pickupDate, booking.returnDate);
  const quote = useMemo(
    () => (car ? calculateQuote(car, days) : null),
    [car, days]
  );

  const carReviews = useMemo(() => {
    const stored = readStore(STORAGE_KEYS.reviews, null);
    const list = Array.isArray(stored) && stored.length ? stored : seedReviews;
    return list.filter((r) => r.carId === carId && r.status === "Published");
  }, [carId]);

  const related = useMemo(() => similarCars(car, fleet, 3), [car, fleet]);

  /* Car not in the seed data and not in localStorage ------------------- */
  if (!car) {
    return (
      <Container className="py-24">
        <EmptyState
          icon={CircleHelp}
          title={resolved ? "We could not find that car" : "Loading vehicle…"}
          description={
            resolved
              ? "It may have been removed from the fleet. Browse the cars that are available right now."
              : "One moment while we fetch the vehicle details."
          }
          action={
            resolved ? (
              <Button href="/cars" variant="primary">
                Back to the fleet
              </Button>
            ) : null
          }
        />
      </Container>
    );
  }

  const set = (key) => (event) => {
    const value = event?.target ? event.target.value : event;
    setBooking((prev) => ({ ...prev, [key]: value }));
  };

  const proceed = () => {
    if (!booking.pickupDate || !booking.returnDate) {
      toast({
        title: "Pick your dates first",
        description: "We need a pickup and return date to prepare the quote.",
        variant: "warning",
      });
      return;
    }
    if (booking.returnDate < booking.pickupDate) {
      toast({
        title: "Return date is before pickup",
        description: "Choose a return date on or after the pickup date.",
        variant: "error",
      });
      return;
    }
    writeStore(STORAGE_KEYS.search, booking);
    router.push(`/booking?car=${car.id}`);
  };

  const unavailable = car.availability !== "Available";

  return (
    <>
      {/* Breadcrumb -------------------------------------------------- */}
      <Container className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
            <li>
              <Link href="/" className="transition hover:text-ink">
                Home
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <li>
              <Link href="/cars" className="transition hover:text-ink">
                Our Cars
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <li className="font-semibold text-ink">{car.name}</li>
          </ol>
        </nav>
      </Container>

      <Container className="pt-6 pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column ------------------------------------------- */}
          <div className="min-w-0 lg:col-span-7 xl:col-span-8">
            <CarGallery
              images={car.images}
              alt={car.name}
              availability={car.availability}
              category={car.category}
            />

            {/* Title block ----------------------------------------- */}
            <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11.5px] font-bold tracking-[0.12em] text-muted uppercase">
                  {car.brand} · {car.year} · {car.registration}
                </p>
                <h1 className="mt-2 text-[30px] leading-[1.1] font-extrabold text-ink sm:text-[38px]">
                  {car.name}
                </h1>
                <p className="mt-2.5 text-[15px] text-muted">{car.tagline}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <StarRating
                    value={car.rating}
                    size="md"
                    showValue
                    count={car.reviewCount}
                  />
                  <span className="text-[13px] text-muted">
                    {car.trips} completed trips
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] text-muted">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {car.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Specs ------------------------------------------------ */}
            <Panel
              className="mt-10"
              title="Specifications"
              description="Exactly what you will be driving — no surprises at handover."
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <SpecTile icon={Users} label="Seats" value={`${car.seats} people`} />
                <SpecTile icon={Gauge} label="Transmission" value={car.transmission} />
                <SpecTile icon={Fuel} label="Fuel" value={car.fuel} />
                <SpecTile icon={Briefcase} label="Luggage" value={`${car.luggage} bags`} />
                <SpecTile icon={DoorOpen} label="Doors" value={car.doors} />
                <SpecTile
                  icon={Snowflake}
                  label="Air conditioning"
                  value={car.ac ? "Yes" : "No"}
                />
                <SpecTile icon={Route} label="Mileage" value={car.mileage} />
                <SpecTile icon={Zap} label="Engine" value={car.engine} />
              </div>
            </Panel>

            {/* Description ------------------------------------------- */}
            <Panel className="mt-10" title="About this car">
              <p className="text-[15px] leading-relaxed text-muted">
                {car.description}
              </p>
            </Panel>

            {/* Features ---------------------------------------------- */}
            <Panel className="mt-10" title="Features &amp; equipment">
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {car.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 rounded-field border border-line bg-surface px-3.5 py-2.5 text-[13.5px] font-medium text-ink"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success-soft">
                      <Check className="size-3 text-success" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Panel>

            {/* Rental terms ------------------------------------------- */}
            <Panel
              className="mt-10"
              title="Rental terms"
              description="Read these once and there will be nothing to argue about at return."
            >
              <ul className="space-y-3 rounded-card border border-line bg-surface p-5">
                {RENTAL_TERMS.map((term) => (
                  <li key={term} className="flex gap-3 text-[13.5px] leading-relaxed text-muted">
                    <Info className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden="true" />
                    {term}
                  </li>
                ))}
              </ul>
            </Panel>

            {/* Reviews ------------------------------------------------- */}
            <Panel
              className="mt-10"
              title="Customer reviews"
              description={
                carReviews.length
                  ? `${carReviews.length} published ${carReviews.length === 1 ? "review" : "reviews"} for this car.`
                  : undefined
              }
            >
              {carReviews.length ? (
                <div className="grid gap-4">
                  {carReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-card border border-line bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={review.customerName} size="sm" />
                          <div>
                            <p className="text-[14px] font-bold text-ink">
                              {review.customerName}
                            </p>
                            <p className="mt-0.5 text-[12px] text-muted">
                              {formatDate(review.date)} · {review.tripType}
                            </p>
                          </div>
                        </div>
                        <StarRating value={review.rating} size="sm" />
                      </div>
                      <h3 className="mt-4 text-[15px] font-bold text-ink">
                        {review.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                        {review.body}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  compact
                  title="No reviews yet"
                  description="This car has not been reviewed on DriveOn so far. Be the first to take it out."
                />
              )}
            </Panel>
          </div>

          {/* Right column — booking panel ------------------------------ */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-card">
                <div className="border-b border-line bg-cream px-5 py-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                        Rental price
                      </p>
                      <p className="mt-1.5 text-[30px] leading-none font-extrabold text-ink">
                        {formatINR(car.pricePerDay)}
                        <span className="ml-1.5 text-[13px] font-semibold text-muted">
                          /day
                        </span>
                      </p>
                    </div>
                    <Badge status={car.availability} dot>
                      {car.availability}
                    </Badge>
                  </div>
                  <p className="mt-3 text-[12.5px] text-muted">
                    Weekly rate {formatINR(car.weeklyPrice)} · Deposit{" "}
                    {formatINR(car.securityDeposit)}
                  </p>
                </div>

                <div className="space-y-3.5 px-5 py-5">
                  <Select
                    label="Pickup location"
                    icon={MapPin}
                    value={booking.pickupLocation}
                    onChange={set("pickupLocation")}
                    options={LOCATIONS}
                  />
                  <Select
                    label="Drop-off location"
                    icon={MapPin}
                    value={booking.dropLocation}
                    onChange={set("dropLocation")}
                    options={LOCATIONS}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      type="date"
                      label="Pickup"
                      icon={CalendarDays}
                      value={booking.pickupDate}
                      min={today || undefined}
                      onChange={set("pickupDate")}
                    />
                    <Select
                      label="Time"
                      icon={Clock}
                      value={booking.pickupTime}
                      onChange={set("pickupTime")}
                      options={TIME_SLOTS}
                    />
                    <Input
                      type="date"
                      label="Return"
                      icon={CalendarDays}
                      value={booking.returnDate}
                      min={booking.pickupDate || today || undefined}
                      onChange={set("returnDate")}
                    />
                    <Select
                      label="Time"
                      icon={Clock}
                      value={booking.returnTime}
                      onChange={set("returnTime")}
                      options={TIME_SLOTS}
                    />
                  </div>

                  {/* Live quote ------------------------------------- */}
                  {quote && days > 0 ? (
                    <dl className="space-y-2.5 rounded-field bg-cream px-4 py-4 text-[13px]">
                      <div className="flex items-center justify-between">
                        <dt className="text-muted">
                          {formatINR(car.pricePerDay)} × {durationLabel(days)}
                        </dt>
                        <dd className="font-semibold text-ink">
                          {formatINR(quote.base)}
                        </dd>
                      </div>
                      {quote.discount > 0 ? (
                        <div className="flex items-center justify-between">
                          <dt className="text-success">{quote.discountLabel}</dt>
                          <dd className="font-semibold text-success">
                            −{formatINR(quote.discount)}
                          </dd>
                        </div>
                      ) : null}
                      <div className="flex items-center justify-between">
                        <dt className="text-muted">GST (18%)</dt>
                        <dd className="font-semibold text-ink">
                          {formatINR(quote.taxes)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between border-t border-line-strong/60 pt-2.5">
                        <dt className="text-[14px] font-bold text-ink">
                          Estimated total
                        </dt>
                        <dd className="text-[18px] font-extrabold text-ink">
                          {formatINR(quote.total)}
                        </dd>
                      </div>
                    </dl>
                  ) : null}

                  <Button
                    variant={unavailable ? "subtle" : "primary"}
                    size="lg"
                    fullWidth
                    onClick={proceed}
                    iconRight={ArrowRight}
                  >
                    {unavailable ? "Join the waitlist" : "Continue to booking"}
                  </Button>

                  {unavailable ? (
                    <p className="text-center text-[12px] text-muted">
                      This car is currently {car.availability.toLowerCase()}. You
                      can still submit a request and we will confirm the next free
                      slot.
                    </p>
                  ) : (
                    <p className="flex items-center justify-center gap-1.5 text-center text-[12px] text-muted">
                      <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
                      Free cancellation up to 24 hours before pickup
                    </p>
                  )}
                </div>
              </div>

              {/* Assurance card ------------------------------------- */}
              <div className="rounded-card border border-line bg-cream p-5">
                <h3 className="text-[14px] font-bold text-ink">
                  Included with every rental
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {[
                    "250 km per day, pooled across the booking",
                    "Comprehensive zero-depreciation insurance",
                    "24/7 roadside assistance across all five cities",
                    "Sanitised interior and a full tank at handover",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[13px] leading-relaxed text-muted"
                    >
                      <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Similar vehicles ------------------------------------------- */}
        {related.length ? (
          <section className="mt-20">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-[24px] font-extrabold text-ink sm:text-[30px]">
                    Similar vehicles
                  </h2>
                  <p className="mt-2 text-[14px] text-muted">
                    Other cars our customers compare with the {car.name}.
                  </p>
                </div>
                <Button href="/cars" variant="outline" size="md" iconRight={ArrowRight}>
                  Browse all cars
                </Button>
              </div>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.07}>
                  <CarCard car={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
