"use client";

import { motion } from "framer-motion";
import { CarFront, Tag, CalendarCheck, Headphones } from "lucide-react";
import Container from "@/components/common/Container";
import CarImage from "@/components/ui/CarImage";
import BookingSearchForm from "./BookingSearchForm";
import { cars } from "@/data/cars";

/* The headline car: the flagship SUV, which fronts the yellow panel. */
const heroCar =
  cars.find((car) => car.id === "toyota-fortuner") ?? cars[0];

const PERKS = [
  { icon: CarFront, label: "Wide Fleet" },
  { icon: Tag, label: "Best Prices" },
  { icon: CalendarCheck, label: "Easy Booking" },
  { icon: Headphones, label: "24/7 Support" },
];

const ease = [0.22, 1, 0.36, 1];

/** Soft city skyline behind the stage — pure decoration. */
function Skyline({ className }) {
  return (
    <svg
      viewBox="0 0 1200 260"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <rect x="20" y="120" width="70" height="140" />
        <rect x="100" y="70" width="52" height="190" />
        <rect x="162" y="150" width="84" height="110" />
        <rect x="256" y="40" width="60" height="220" />
        <rect x="326" y="110" width="46" height="150" />
        <rect x="382" y="166" width="92" height="94" />
        <rect x="484" y="88" width="56" height="172" />
        <rect x="550" y="134" width="74" height="126" />
        <rect x="634" y="56" width="50" height="204" />
        <rect x="694" y="144" width="88" height="116" />
        <rect x="792" y="98" width="58" height="162" />
        <rect x="860" y="158" width="78" height="102" />
        <rect x="948" y="74" width="54" height="186" />
        <rect x="1012" y="128" width="86" height="132" />
        <rect x="1108" y="176" width="72" height="84" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-5 pb-14 sm:pt-7">
      <Container>
        {/* Stage ------------------------------------------------------- */}
        <div className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-cream-deep/70 to-accent-soft/55 sm:rounded-[34px] lg:bg-cream-deep/55 lg:bg-none">
          {/* Pale yellow field, then the bright wedge on top of it. */}
          <div
            className="absolute inset-y-0 right-0 -z-10 hidden w-[80%] bg-accent-soft lg:block"
            style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)" }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 right-0 -z-10 hidden w-[68%] bg-accent lg:block"
            style={{ clipPath: "polygon(44% 0, 100% 0, 100% 100%, 6% 100%)" }}
            aria-hidden="true"
          />
          <Skyline className="absolute inset-x-0 bottom-0 -z-10 h-[46%] w-full text-ink/[0.06]" />

          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-16">
            {/* Copy ---------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3.5 py-2 shadow-soft">
                <CarFront className="size-4 text-accent-strong" aria-hidden="true" />
                <span className="text-center text-[11.5px] font-bold text-ink sm:text-[12.5px]">
                  Premium Car Rental Service
                </span>
              </span>

              <h1 className="mt-6 text-[44px] leading-[0.96] font-extrabold tracking-[-0.045em] text-ink sm:text-[58px] lg:text-[66px]">
                Find Your
                <br />
                Perfect <span className="text-accent-strong">Ride.</span>
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
                Premium cars. Flexible rentals. Unforgettable journeys.
              </p>

              <ul className="mt-9 grid grid-cols-4 gap-x-2 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-10">
                {PERKS.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex flex-col items-center gap-2">
                    <Icon
                      className="size-7 text-accent-strong"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-center text-[11.5px] font-bold text-ink sm:text-[12.5px]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Car ----------------------------------------------------- */}
            <motion.div
              initial={{ opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="relative mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none lg:pl-4"
            >
              <div className="relative overflow-hidden rounded-[22px] border-[5px] border-surface shadow-lift">
                <CarImage
                  src={heroCar.images[0]}
                  alt={`${heroCar.name} — ready to rent from DriveOn`}
                  width={1400}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  rounded="rounded-[18px]"
                  className="aspect-4/3 w-full sm:aspect-16/11"
                />
              </div>

              {/* Number-plate flourish */}
              <span className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center rounded-[7px] border-2 border-ink bg-surface px-3 py-1 text-[12px] font-extrabold tracking-[0.18em] text-ink shadow-card">
                DRIVEON
              </span>
            </motion.div>
          </div>
        </div>

        {/* Search bar, lifted over the stage's bottom edge -------------- */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease }}
          className="relative z-10 -mt-7 px-0 sm:-mt-9 sm:px-6"
        >
          <BookingSearchForm />
        </motion.div>
      </Container>
    </section>
  );
}
