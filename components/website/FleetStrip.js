import { Car, Users, MapPin, Star } from "lucide-react";
import Container from "@/components/common/Container";

export default function FleetStrip({ total = 12 }) {
  const items = [
    { icon: Car, value: `${total}`, label: "Cars in the fleet" },
    { icon: Users, value: "448", label: "Customers served" },
    { icon: MapPin, value: "5", label: "Cities covered" },
    { icon: Star, value: "4.8", label: "Average rating" },
  ];

  return (
    <section className="border-y border-line bg-surface py-8">
      <Container>
        <dl className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-cream">
                <Icon className="size-5 text-ink" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-[22px] leading-none font-extrabold text-ink sm:text-[26px]">
                  {value}
                </dt>
                <dd className="mt-1.5 truncate text-[12px] font-medium text-muted">
                  {label}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
