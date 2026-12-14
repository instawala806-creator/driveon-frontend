import { CarFront, CalendarDays, BadgeCheck, ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";

const STEPS = [
  {
    icon: CarFront,
    step: "01",
    title: "Select Your Car",
    body: "Filter the fleet by category, fuel, transmission or budget. Every listing shows the real car, its real registration and its real specifications.",
  },
  {
    icon: CalendarDays,
    step: "02",
    title: "Choose Your Dates",
    body: "Set your pickup and return windows down to the half hour, across any of our five cities. The quote updates live as you change them.",
  },
  {
    icon: BadgeCheck,
    step: "03",
    title: "Confirm Your Booking",
    body: "Submit the request and we confirm availability, usually within fifteen minutes. Pay at pickup — no card is stored, ever.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps from browsing to driving"
            description="No queues, no counters and no fine print discovered at the last minute."
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Connecting rail (desktop) */}
          <div
            className="absolute top-12 right-[12%] left-[12%] hidden h-px bg-line-strong lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {STEPS.map(({ icon: Icon, step, title, body }, index) => (
              <Reveal key={step} delay={index * 0.1}>
                <div className="relative flex h-full flex-col items-start">
                  <div className="relative z-10 flex items-center gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-surface shadow-soft">
                      <Icon className="size-6 text-ink" aria-hidden="true" />
                    </span>
                    <span className="rounded-pill bg-ink px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-accent">
                      STEP {step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[19px] font-bold text-ink">{title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col items-start gap-5 rounded-panel border border-line bg-ink p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-xl">
              <h3 className="text-[22px] leading-tight font-extrabold text-white sm:text-[26px]">
                Ready when you are.
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/60">
                Tell us where and when. We will confirm the car, deliver it to
                your doorstep if you like, and stay reachable for the whole trip.
              </p>
            </div>
            <Button
              href="/booking"
              variant="accent"
              size="lg"
              iconRight={ArrowRight}
              className="shrink-0"
            >
              Start a booking
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
