"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import Avatar from "@/components/ui/Avatar";
import StarRating from "@/components/ui/StarRating";
import { cn } from "@/lib/utils";

export default function Testimonials({ testimonials }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (next) => {
    const total = testimonials.length;
    setDirection(next > index ? 1 : -1);
    setIndex((next + total) % total);
  };

  const active = testimonials[index];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="What our customers say"
            description="Reviews collected from completed DriveOn rentals. We publish the critical ones too."
          />
        </Reveal>

        {/* Spotlight ------------------------------------------------- */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-panel border border-line bg-cream p-7 sm:p-10">
              <Quote
                className="absolute -top-3 right-6 size-24 text-accent/35"
                aria-hidden="true"
              />
              <div className="relative min-h-[260px] sm:min-h-[220px]">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.figure
                    key={active.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col"
                  >
                    <StarRating value={active.rating} size="md" />
                    <blockquote className="mt-5 flex-1 text-[18px] leading-relaxed font-medium text-ink sm:text-[21px]">
                      “{active.quote}”
                    </blockquote>
                    <figcaption className="mt-7 flex items-center gap-3.5">
                      <Avatar name={active.name} size="lg" />
                      <div>
                        <p className="text-[15px] font-bold text-ink">{active.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-muted">
                          {active.role} · {active.city}
                        </p>
                      </div>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-line-strong/60 pt-6">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a testimonial">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                      onClick={() => go(i)}
                      className={cn(
                        "h-2 rounded-pill transition-all duration-300",
                        i === index ? "w-7 bg-ink" : "w-2 bg-line-strong hover:bg-muted"
                      )}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    aria-label="Previous testimonial"
                    className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    aria-label="Next testimonial"
                    className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Compact list ----------------------------------------------- */}
          <div className="grid gap-4 lg:col-span-5">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.id} delay={0.08 * i}>
                <button
                  type="button"
                  onClick={() => go(testimonials.findIndex((x) => x.id === t.id))}
                  className={cn(
                    "w-full rounded-card border bg-surface p-5 text-left transition duration-300",
                    t.id === active.id
                      ? "border-ink shadow-card"
                      : "border-line hover:border-line-strong hover:shadow-soft"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar name={t.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-ink">
                          {t.name}
                        </p>
                        <p className="truncate text-[12px] text-muted">{t.role}</p>
                      </div>
                    </div>
                    <StarRating value={t.rating} size="xs" className="shrink-0" />
                  </div>
                  <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted">
                    {t.quote}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
