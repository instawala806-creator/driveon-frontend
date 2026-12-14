import { Sparkles, Wallet, CalendarCheck, Headphones } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";

const REASONS = [
  {
    icon: Sparkles,
    title: "Premium Fleet",
    body: "Twelve cars, none older than three years, each serviced at manufacturer-authorised workshops and deep-cleaned before every handover.",
    stat: "100%",
    statLabel: "serviced on schedule",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    body: "One honest daily rate with 250 km included. Longer rentals unlock automatic discounts of up to 20% — no haggling required.",
    stat: "₹1,899",
    statLabel: "lowest daily rate",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    body: "Choose your car, confirm your dates and you are done. Median handover at pickup takes eleven minutes, paperwork included.",
    stat: "11 min",
    statLabel: "median handover",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    body: "A real person answers, seven days a week, from 7 AM to 11 PM. Roadside assistance is included on every single rental.",
    stat: "24/7",
    statLabel: "roadside assistance",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why DriveOn"
            title="A rental company that behaves like a product team"
            description="We run a deliberately small fleet so that every car gets the attention a large operator cannot give. Here is what that buys you."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, body, stat, statLabel }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="group flex h-full flex-col rounded-card border border-line bg-cream p-6 transition-colors duration-300 hover:bg-accent-soft">
                <span className="grid size-12 place-items-center rounded-[14px] bg-surface shadow-soft transition-colors duration-300 group-hover:bg-accent">
                  <Icon className="size-5 text-ink" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[17px] font-bold text-ink">{title}</h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-muted">
                  {body}
                </p>
                <div className="mt-5 border-t border-line-strong/60 pt-4">
                  <p className="text-[22px] leading-none font-extrabold text-ink">
                    {stat}
                  </p>
                  <p className="mt-1.5 text-[11.5px] font-semibold tracking-wide text-muted uppercase">
                    {statLabel}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
