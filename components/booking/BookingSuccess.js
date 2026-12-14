"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  CalendarDays,
  MapPin,
  Car,
  Receipt,
  ArrowRight,
  Printer,
} from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import CarImage from "@/components/ui/CarImage";
import {
  durationLabel,
  formatDate,
  formatINR,
  formatTime,
} from "@/lib/utils";

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-cream">
        <Icon className="size-4 text-ink" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
          {label}
        </p>
        <p className="mt-1 text-[14px] leading-snug font-semibold text-ink">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function BookingSuccess({ booking, car, onNewBooking }) {
  return (
    <Container className="py-14 sm:py-20" size="narrow">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 18 }}
          className="mx-auto grid size-20 place-items-center rounded-full bg-success-soft"
        >
          <CheckCircle2 className="size-10 text-success" aria-hidden="true" />
        </motion.span>

        <h1 className="mt-7 text-[30px] leading-tight font-extrabold text-ink sm:text-[38px]">
          Booking request received
        </h1>
        <p className="mx-auto mt-3.5 max-w-lg text-[15px] leading-relaxed text-muted">
          Thanks {booking.customerName.split(" ")[0]} — your request is with our
          team. We confirm availability within fifteen minutes during working
          hours and will message you on {booking.customerPhone}.
        </p>

        <div className="mt-6 inline-flex items-center gap-2.5 rounded-pill border border-line bg-surface px-5 py-3 shadow-soft">
          <span className="text-[12px] font-semibold text-muted">
            Booking reference
          </span>
          <span className="text-[16px] font-extrabold tracking-wide text-ink">
            {booking.id}
          </span>
          <Badge status="Pending" dot>
            Pending
          </Badge>
        </div>
      </motion.div>

      {/* Summary card -------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 overflow-hidden rounded-panel border border-line bg-surface shadow-card"
      >
        <div className="grid gap-5 border-b border-line p-5 sm:grid-cols-[180px_1fr] sm:p-6">
          <CarImage
            src={car?.images?.[0]}
            alt={booking.carName}
            width={600}
            height={420}
            rounded="rounded-[16px]"
            className="aspect-16/11 w-full"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              {booking.carCategory} · {booking.carRegistration}
            </p>
            <h2 className="mt-1.5 text-[22px] leading-tight font-extrabold text-ink">
              {booking.carName}
            </h2>
            <p className="mt-2 text-[13px] text-muted">
              {booking.carTransmission} · {booking.carFuel} · {booking.carSeats}{" "}
              seats
            </p>
            <p className="mt-4 text-[13px] text-muted">
              {durationLabel(booking.days)} rental ·{" "}
              {formatINR(booking.pricePerDay)}/day
            </p>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
          <Detail
            icon={CalendarDays}
            label="Pickup"
            value={`${formatDate(booking.pickupDate)} · ${formatTime(booking.pickupTime)}`}
          />
          <Detail
            icon={CalendarDays}
            label="Return"
            value={`${formatDate(booking.returnDate)} · ${formatTime(booking.returnTime)}`}
          />
          <Detail icon={MapPin} label="Pickup location" value={booking.pickupLocation} />
          <Detail icon={MapPin} label="Drop-off location" value={booking.dropLocation} />
          <Detail icon={Car} label="Booked by" value={booking.customerName} />
          <Detail
            icon={Receipt}
            label="Total payable at pickup"
            value={formatINR(booking.amount)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-cream px-5 py-4 sm:px-6">
          <p className="text-[12.5px] text-muted">
            A copy has been saved to your browser for this demo.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="outline"
              size="sm"
              icon={Printer}
              onClick={() => window.print()}
            >
              Print
            </Button>
            <Button href="/my-bookings" variant="primary" size="sm" iconRight={ArrowRight}>
              View my bookings
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="outline" size="md" onClick={onNewBooking}>
          Make another booking
        </Button>
        <Button href="/cars" variant="ghost" size="md" iconRight={ArrowRight}>
          Back to the fleet
        </Button>
      </div>
    </Container>
  );
}
