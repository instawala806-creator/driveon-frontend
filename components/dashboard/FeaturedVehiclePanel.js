"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Fuel,
  Gauge,
  ArrowRight,
  Plus,
  Star,
} from "lucide-react";
import CarImage from "@/components/ui/CarImage";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { formatINR } from "@/lib/utils";

/** Right-hand featured fleet panel, mirroring the reference dashboard. */
export default function FeaturedVehiclePanel({ cars, utilisation = [] }) {
  const [hero, ...rest] = cars;
  const utilFor = (carId) =>
    utilisation.find((u) => u.carId === carId)?.utilisation ?? null;

  if (!hero) return null;

  return (
    <div className="space-y-4">
      {/* Hero vehicle -------------------------------------------- */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-card border border-line bg-surface"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 className="text-[17px] font-bold text-ink">Recent car listings</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Newest additions to the fleet.
            </p>
          </div>
          <Button href="/admin/cars" variant="ghost" size="icon-sm" aria-label="Add a car">
            <Plus className="size-4" />
          </Button>
        </div>

        <div className="p-4">
          <div className="relative">
            <CarImage
              src={hero.images?.[0]}
              alt={hero.name}
              width={700}
              height={460}
              rounded="rounded-[16px]"
              className="aspect-16/10 w-full"
            />
            <Badge
              status={hero.availability}
              dot
              className="absolute top-3 left-3 bg-surface/95 backdrop-blur-sm"
            >
              {hero.availability}
            </Badge>
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-pill bg-ink/90 px-2.5 py-1 text-[11px] font-bold text-accent backdrop-blur-sm">
              <Star className="size-3 fill-accent" aria-hidden="true" />
              {hero.rating}
            </span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold tracking-[0.12em] text-muted uppercase">
                {hero.category} · {hero.year}
              </p>
              <h3 className="mt-1 truncate text-[17px] font-bold text-ink">
                {hero.name}
              </h3>
              <p className="mt-1 text-[12px] text-muted">{hero.registration}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[20px] leading-none font-extrabold text-ink">
                {formatINR(hero.pricePerDay)}
              </p>
              <p className="mt-1 text-[11px] text-muted">per day</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { icon: Users, value: `${hero.seats} seats` },
              { icon: Gauge, value: hero.transmission },
              { icon: Fuel, value: hero.fuel },
            ].map(({ icon: Icon, value }) => (
              <div
                key={value}
                className="flex flex-col items-center gap-1.5 rounded-field bg-cream px-2 py-3 text-center"
              >
                <Icon className="size-4 text-muted" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold text-ink">{value}</span>
              </div>
            ))}
          </div>

          {utilFor(hero.id) !== null ? (
            <div className="mt-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-muted">Utilisation</span>
                <span className="font-bold text-ink">{utilFor(hero.id)}%</span>
              </div>
              <ProgressBar value={utilFor(hero.id)} tone="accent" className="mt-2" />
            </div>
          ) : null}

          <Button
            href={`/cars/${hero.id}`}
            variant="primary"
            size="md"
            fullWidth
            className="mt-4"
            iconRight={ArrowRight}
          >
            View public listing
          </Button>
        </div>
      </motion.section>

      {/* Compact list ---------------------------------------------- */}
      <section className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-[15px] font-bold text-ink">Also in the fleet</h2>
        </div>
        <ul className="divide-y divide-line">
          {rest.map((car) => (
            <li key={car.id}>
              <Link
                href={`/cars/${car.id}`}
                className="flex items-center gap-3.5 px-4 py-3.5 transition hover:bg-cream/60"
              >
                <CarImage
                  src={car.images?.[0]}
                  alt={car.name}
                  width={200}
                  height={150}
                  rounded="rounded-[11px]"
                  className="aspect-4/3 w-16 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-bold text-ink">
                    {car.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11.5px] text-muted">
                    {car.category} · {car.transmission} · {car.seats} seats
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[13px] font-bold text-ink">
                    {formatINR(car.pricePerDay)}
                  </p>
                  <Badge status={car.availability} className="mt-1.5">
                    {car.availability}
                  </Badge>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-3">
          <Button href="/admin/cars" variant="subtle" size="sm" fullWidth iconRight={ArrowRight}>
            Manage the fleet
          </Button>
        </div>
      </section>
    </div>
  );
}
