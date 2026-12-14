"use client";

import {
  CalendarDays,
  MapPin,
  Mail,
  Phone,
  CarFront,
  Receipt,
  Check,
  X,
  BadgeCheck,
  CreditCard,
  Clock,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import CarImage from "@/components/ui/CarImage";
import {
  durationLabel,
  formatDate,
  formatINR,
  formatTime,
} from "@/lib/utils";

function Row({ icon: Icon, label, value }) {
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

function Section({ title, children }) {
  return (
    <section className="rounded-card border border-line bg-cream/50 p-4">
      <h3 className="mb-3.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {title}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export default function BookingDetailModal({ booking, onClose, onStatusChange }) {
  if (!booking) return null;

  const act = (status) => {
    onStatusChange?.(booking, status);
    onClose?.();
  };

  const isOpenStatus = ["Pending", "Confirmed"].includes(booking.status);

  return (
    <Modal
      open={Boolean(booking)}
      onClose={onClose}
      size="lg"
      title={`Booking ${booking.id}`}
      description={`Created ${formatDate(booking.createdAt)} · ${booking.source}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {booking.status !== "Completed" && booking.status !== "Cancelled" ? (
            <>
              <Button variant="danger" icon={X} onClick={() => act("Cancelled")}>
                Reject
              </Button>
              {booking.status === "Pending" ? (
                <Button variant="success" icon={Check} onClick={() => act("Confirmed")}>
                  Approve
                </Button>
              ) : (
                <Button
                  variant="primary"
                  icon={BadgeCheck}
                  onClick={() => act("Completed")}
                >
                  Mark completed
                </Button>
              )}
            </>
          ) : null}
        </>
      }
    >
      <div className="space-y-5">
        {/* Status strip ------------------------------------------- */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3.5">
          <div className="flex items-center gap-3">
            <Badge status={booking.status} dot>
              {booking.status}
            </Badge>
            <span className="text-[12.5px] text-muted">
              Rental stage: <span className="font-semibold text-ink">{booking.rentalStage}</span>
            </span>
          </div>
          <p className="text-[18px] font-extrabold text-ink">
            {formatINR(booking.amount)}
          </p>
        </div>

        {/* Vehicle -------------------------------------------------- */}
        <section className="flex flex-col gap-4 rounded-card border border-line bg-surface p-4 sm:flex-row">
          <CarImage
            src={booking.carImage}
            alt={booking.carName}
            width={420}
            height={300}
            rounded="rounded-[14px]"
            className="aspect-4/3 w-full shrink-0 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-bold tracking-[0.12em] text-muted uppercase">
              {booking.carCategory} · {booking.carRegistration}
            </p>
            <h3 className="mt-1.5 text-[19px] font-bold text-ink">
              {booking.carName}
            </h3>
            <p className="mt-2 text-[13px] text-muted">
              {booking.carTransmission} · {booking.carFuel} · {booking.carSeats} seats
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px]">
              <span className="text-muted">
                Daily rate{" "}
                <span className="font-bold text-ink">
                  {formatINR(booking.pricePerDay)}
                </span>
              </span>
              <span className="text-muted">
                Duration{" "}
                <span className="font-bold text-ink">
                  {durationLabel(booking.days)}
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* Customer ------------------------------------------------- */}
        <Section title="Customer information">
          <div className="flex gap-3 sm:col-span-2">
            <Avatar name={booking.customerName} size="md" />
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-ink">
                {booking.customerName}
              </p>
              <p className="mt-0.5 text-[12px] text-muted">
                {booking.customerId} · {booking.customerCity}
              </p>
            </div>
          </div>
          <Row icon={Mail} label="Email" value={booking.customerEmail} />
          <Row icon={Phone} label="Phone" value={booking.customerPhone} />
        </Section>

        {/* Trip ------------------------------------------------------ */}
        <Section title="Pickup & return">
          <Row
            icon={CalendarDays}
            label="Pickup"
            value={`${formatDate(booking.pickupDate)} · ${formatTime(booking.pickupTime)}`}
          />
          <Row
            icon={Clock}
            label="Return"
            value={`${formatDate(booking.returnDate)} · ${formatTime(booking.returnTime)}`}
          />
          <Row icon={MapPin} label="Pickup location" value={booking.pickupLocation} />
          <Row icon={MapPin} label="Drop-off location" value={booking.dropLocation} />
        </Section>

        {/* Payment ---------------------------------------------------- */}
        <Section title="Rental amount">
          <Row
            icon={Receipt}
            label="Total payable"
            value={formatINR(booking.amount)}
          />
          <Row icon={CreditCard} label="Payment mode" value={booking.paymentMode} />
          <Row icon={CarFront} label="Vehicle" value={booking.carName} />
          <Row
            icon={CalendarDays}
            label="Booked on"
            value={formatDate(booking.createdAt)}
          />
        </Section>

        {!isOpenStatus ? (
          <p className="text-center text-[12.5px] text-muted">
            This booking is {booking.status.toLowerCase()} and can no longer be
            actioned.
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
