"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Fuel,
  Gauge,
  Briefcase,
  ArrowRight,
  Snowflake,
  MapPin,
} from "lucide-react";
import CarImage from "@/components/ui/CarImage";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import { cn, formatINR } from "@/lib/utils";

/** Compact spec chip used inside the card. */
function Spec({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-pill bg-cream px-2.5 py-1.5 text-[11.5px] font-semibold text-ink">
      <Icon className="size-3.5 text-muted" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function CarCard({ car, priority = false, className }) {
  const unavailable = car.availability !== "Available";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface p-3 shadow-soft transition-shadow duration-300 hover:shadow-lift",
        className
      )}
    >
      {/* Image ------------------------------------------------------- */}
      <div className="relative">
        <CarImage
          src={car.images?.[0]}
          alt={`${car.name} available for rent on DriveOn`}
          width={800}
          height={560}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          rounded="rounded-[14px]"
          className="aspect-16/11 w-full"
          imgClassName="transition-transform duration-[600ms] ease-out group-hover:scale-[1.05]"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant="ink" className="backdrop-blur-sm">
            {car.category}
          </Badge>
        </div>

        <div className="absolute top-3 right-3">
          <Badge status={car.availability} dot className="bg-surface/95 backdrop-blur-sm">
            {car.availability}
          </Badge>
        </div>
      </div>

      {/* Body --------------------------------------------------------- */}
      <div className="flex flex-1 flex-col px-1.5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              {car.brand} · {car.year}
            </p>
            <h3 className="mt-1 truncate text-[17px] leading-tight font-bold text-ink">
              <Link
                href={`/cars/${car.id}`}
                className="outline-none after:absolute after:inset-0 after:content-['']"
              >
                {car.name}
              </Link>
            </h3>
          </div>
          <StarRating value={car.rating} size="xs" showValue className="shrink-0 pt-1" />
        </div>

        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">
          {car.tagline}
        </p>

        {/* Specs ------------------------------------------------------ */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <Spec icon={Users}>{car.seats} seats</Spec>
          <Spec icon={Gauge}>{car.transmission}</Spec>
          <Spec icon={Fuel}>{car.fuel}</Spec>
          <Spec icon={Briefcase}>{car.luggage} bags</Spec>
          {car.ac ? <Spec icon={Snowflake}>AC</Spec> : null}
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[12px] text-muted">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{car.location}</span>
        </p>

        {/* Price + CTA ------------------------------------------------- */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 pb-1.5">
          <div>
            <p className="text-[21px] leading-none font-extrabold text-ink">
              {formatINR(car.pricePerDay)}
            </p>
            <p className="mt-1.5 text-[11.5px] font-medium text-muted">
              per day · incl. 250 km
            </p>
          </div>
          <span
            className={cn(
              "relative z-10 inline-flex h-10 items-center gap-1.5 rounded-pill px-4 text-[13px] font-semibold transition",
              unavailable
                ? "bg-cream-deep text-muted"
                : "bg-ink text-white group-hover:bg-accent group-hover:text-ink"
            )}
          >
            View Details
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
