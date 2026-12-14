"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Fuel,
  Gauge,
  Briefcase,
  MapPin,
  ArrowRight,
  Snowflake,
} from "lucide-react";
import CarImage from "@/components/ui/CarImage";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";
import { formatINR } from "@/lib/utils";

function Spec({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-pill bg-cream px-2.5 py-1.5 text-[11.5px] font-semibold text-ink">
      <Icon className="size-3.5 text-muted" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function CarListItem({ car }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group grid gap-4 overflow-hidden rounded-card border border-line bg-surface p-3 shadow-soft transition-shadow duration-300 hover:shadow-card sm:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]"
    >
      <div className="relative">
        <CarImage
          src={car.images?.[0]}
          alt={`${car.name} available for rent`}
          width={700}
          height={500}
          sizes="(max-width: 640px) 100vw, 300px"
          rounded="rounded-[14px]"
          className="aspect-16/11 w-full sm:h-full sm:aspect-auto"
          imgClassName="transition-transform duration-[600ms] group-hover:scale-[1.04]"
        />
        <Badge variant="ink" className="absolute top-3 left-3">
          {car.category}
        </Badge>
      </div>

      <div className="flex flex-col px-1.5 pt-1 sm:py-2 sm:pr-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              {car.brand} · {car.year} · {car.registration}
            </p>
            <h3 className="mt-1 text-[19px] leading-tight font-bold text-ink">
              <Link href={`/cars/${car.id}`} className="hover:underline">
                {car.name}
              </Link>
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <StarRating value={car.rating} size="xs" showValue count={car.reviewCount} />
              <Badge status={car.availability} dot>
                {car.availability}
              </Badge>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[24px] leading-none font-extrabold text-ink">
              {formatINR(car.pricePerDay)}
            </p>
            <p className="mt-1.5 text-[11.5px] font-medium text-muted">per day</p>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
          {car.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <Spec icon={Users}>{car.seats} seats</Spec>
          <Spec icon={Gauge}>{car.transmission}</Spec>
          <Spec icon={Fuel}>{car.fuel}</Spec>
          <Spec icon={Briefcase}>{car.luggage} bags</Spec>
          {car.ac ? <Spec icon={Snowflake}>AC</Spec> : null}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <p className="flex min-w-0 items-center gap-1.5 text-[12px] text-muted">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{car.location}</span>
          </p>
          <div className="flex items-center gap-2">
            <Button href={`/cars/${car.id}`} variant="outline" size="sm">
              View Details
            </Button>
            <Button
              href={`/booking?car=${car.id}`}
              variant="primary"
              size="sm"
              iconRight={ArrowRight}
            >
              Book now
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
