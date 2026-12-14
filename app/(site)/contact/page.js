import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  Headphones,
} from "lucide-react";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/website/ContactForm";
import FAQ from "@/components/website/FAQ";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { COMPANY, LOCATIONS } from "@/lib/constants";
import { faqs } from "@/data/faqs";

export const metadata = {
  title: "Contact Us",
  description:
    "Call, email or WhatsApp the DriveOn team. Pickup hubs across Mumbai, Pune, Thane, Navi Mumbai and Nashik, open 7 AM to 11 PM every day.",
};

const CHANNELS = [
  {
    icon: Phone,
    label: "Call us",
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone.replace(/\s/g, "")}`,
    note: "Fastest for same-day bookings",
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    note: "Replies within one working hour",
  },
  {
    icon: Headphones,
    label: "Support",
    value: COMPANY.support,
    href: `mailto:${COMPANY.support}`,
    note: "Existing bookings and deposits",
  },
  {
    icon: Clock,
    label: "Opening hours",
    value: COMPANY.hours,
    note: "Roadside assistance runs 24/7",
  },
];

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <>
      {/* Header ----------------------------------------------------- */}
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
              <MessageCircle className="size-3.5" aria-hidden="true" />
              Contact
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.08] font-extrabold text-ink sm:text-[44px]">
              Talk to a human, not a form queue.
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Whether you are planning a trip three weeks out or you need a car
              in the next two hours, we would rather you just asked. Here is
              every way to reach us.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map(({ icon: Icon, label, value, href, note }) => {
              const inner = (
                <>
                  <span className="grid size-11 place-items-center rounded-[13px] bg-accent-soft">
                    <Icon className="size-5 text-ink" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                    {label}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-snug font-bold break-words text-ink">
                    {value}
                  </p>
                  <p className="mt-2 text-[12px] text-muted">{note}</p>
                </>
              );

              return href ? (
                <a
                  key={label}
                  href={href}
                  className="rounded-card border border-line bg-cream p-5 transition hover:border-ink hover:bg-surface"
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className="rounded-card border border-line bg-cream p-5">
                  {inner}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form + map ------------------------------------------------- */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            <div className="space-y-5 lg:col-span-5">
              {/* Address + map placeholder */}
              <Reveal delay={0.08}>
                <div className="overflow-hidden rounded-card border border-line bg-surface">
                  <div className="relative h-56 bg-cream-deep">
                    {/* Static map placeholder — no third-party script needed */}
                    <div className="absolute inset-0 do-grid-lines opacity-70" aria-hidden="true" />
                    <div
                      className="absolute inset-x-0 top-1/3 h-10 -rotate-6 bg-accent/30"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-y-0 left-1/3 w-8 rotate-6 bg-line-strong/60"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="flex flex-col items-center">
                        <span className="grid size-12 place-items-center rounded-full bg-ink shadow-lift">
                          <MapPin className="size-5 text-accent" aria-hidden="true" />
                        </span>
                        <span className="mt-3 rounded-pill border border-line bg-surface px-3.5 py-1.5 text-[12px] font-bold text-ink shadow-soft">
                          DriveOn HQ · Lower Parel
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-[16px] font-bold text-ink">
                      Head office
                    </h2>
                    <p className="mt-2 flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden="true" />
                      {COMPANY.address}
                    </p>
                    <p className="mt-3 text-[12px] text-muted">
                      GSTIN {COMPANY.gst}
                    </p>
                    <Button
                      as="a"
                      href="https://maps.google.com/?q=Lower+Parel+Mumbai"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                      icon={Navigation}
                      className="mt-5"
                    >
                      Open in Maps
                    </Button>
                  </div>
                </div>
              </Reveal>

              {/* WhatsApp CTA */}
              <Reveal delay={0.14}>
                <div className="rounded-card border border-line bg-ink p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-success/15">
                    <WhatsappIcon className="size-6 text-success" />
                  </span>
                  <h2 className="mt-4 text-[17px] font-bold text-white">
                    Prefer WhatsApp?
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">
                    Most of our bookings get confirmed over WhatsApp. Send us the
                    dates and the car, and we will come back with availability.
                  </p>
                  <Button
                    as="a"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    size="md"
                    className="mt-5"
                  >
                    Message on WhatsApp
                  </Button>
                </div>
              </Reveal>

              {/* Pickup hubs */}
              <Reveal delay={0.2}>
                <div className="rounded-card border border-line bg-surface p-5">
                  <h2 className="text-[16px] font-bold text-ink">Pickup hubs</h2>
                  <p className="mt-1.5 text-[12.5px] text-muted">
                    Collect from any of these, or ask for doorstep delivery.
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {LOCATIONS.map((location) => (
                      <li
                        key={location}
                        className="flex gap-2.5 text-[13px] leading-snug text-muted"
                      >
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                        {location}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-t border-line bg-surface">
        <FAQ faqs={faqs.slice(0, 5)} />
      </div>
    </>
  );
}
