import {
  Target,
  Users,
  ShieldCheck,
  Wrench,
  Leaf,
  HandHeart,
  ArrowRight,
  Quote,
} from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import CarImage from "@/components/ui/CarImage";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { COMPANY } from "@/lib/constants";

export const metadata = {
  title: "About Us",
  description:
    "DriveOn runs a deliberately small fleet of twelve premium cars across Mumbai, Pune, Thane, Navi Mumbai and Nashik — maintained properly, priced honestly.",
};

const MILESTONES = [
  {
    year: "2021",
    title: "Three cars and a spreadsheet",
    body: "DriveOn began with a Swift, a City and a Creta rented out to friends of friends over WhatsApp. The spreadsheet lasted four months.",
  },
  {
    year: "2023",
    title: "A proper fleet, a proper process",
    body: "We standardised servicing at authorised workshops, introduced a published rate card and crossed a hundred repeat customers.",
  },
  {
    year: "2025",
    title: "Five cities, twelve cars",
    body: "Pune, Thane, Navi Mumbai and Nashik joined Mumbai. We added luxury and premium tiers after demand outgrew the mid-size cars.",
  },
  {
    year: "2026",
    title: "448 customers and counting",
    body: "A 4.8 average rating across 1,420 completed trips, with 62% of bookings now coming from customers who have rented before.",
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Say the price once",
    body: "The rate you see is the rate you pay. Deposits, kilometre limits and late fees are published before you book, not discovered afterwards.",
  },
  {
    icon: Wrench,
    title: "Maintain properly, not visibly",
    body: "Every car is serviced on schedule at an authorised workshop. Tyres are changed on tread depth, not on how they look in photographs.",
  },
  {
    icon: HandHeart,
    title: "Answer the phone",
    body: "A real person, seven days a week, 7 AM to 11 PM. If something goes wrong mid-trip, you talk to someone who can actually fix it.",
  },
  {
    icon: Leaf,
    title: "Grow slowly, on purpose",
    body: "Twelve cars is a deliberate ceiling. A larger fleet would mean less attention per vehicle, and that is the thing customers notice first.",
  },
];

const TEAM = [
  { name: "Rahul Varma", role: "Founder & Fleet Operations" },
  { name: "Priya Chandran", role: "Customer Experience Lead" },
  { name: "Imran Qureshi", role: "Workshop & Maintenance" },
  { name: "Neha Bhatt", role: "Bookings & Partnerships" },
];

const STATS = [
  { value: "12", label: "Cars in the fleet" },
  { value: "5", label: "Cities covered" },
  { value: "1,420", label: "Completed trips" },
  { value: "4.8", label: "Average rating" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero ------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-line bg-surface py-14 sm:py-20">
        <div
          className="pointer-events-none absolute -top-32 -left-24 size-[460px] rounded-full bg-accent/20 blur-[110px]"
          aria-hidden="true"
        />
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-cream px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                <Target className="size-3.5" aria-hidden="true" />
                About DriveOn
              </span>
              <h1 className="mt-5 text-[34px] leading-[1.08] font-extrabold text-ink sm:text-[46px]">
                A small fleet, looked after properly.
              </h1>
              <p className="mt-5 text-[16px] leading-relaxed text-muted">
                DriveOn is a self-drive car rental business built on an
                unfashionable idea: own fewer cars, and look after each one as if
                it were your own. Twelve vehicles, five cities, and a standard of
                preparation that large operators cannot match at scale.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                We started in 2021 renting three cars to people we knew. Today we
                serve 448 customers, 62% of whom have rented from us before — the
                only growth metric we really pay attention to.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/cars" variant="primary" size="lg" iconRight={ArrowRight}>
                  See the fleet
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  Talk to us
                </Button>
              </div>
            </div>

            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <CarImage
                  src="photo-1503376780353-7e6692767b70"
                  alt="A DriveOn premium car in the workshop bay"
                  width={700}
                  height={900}
                  className="aspect-3/4 w-full"
                  rounded="rounded-panel"
                />
                <div className="mt-8 grid gap-4">
                  <CarImage
                    src="photo-1533473359331-0135ef1b58bf"
                    alt="Interior detail of a DriveOn rental car"
                    width={600}
                    height={600}
                    className="aspect-square w-full"
                    rounded="rounded-panel"
                  />
                  <CarImage
                    src="photo-1619767886558-efdc259cde1a"
                    alt="An SUV from the DriveOn fleet"
                    width={600}
                    height={600}
                    className="aspect-square w-full"
                    rounded="rounded-panel"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Stats ------------------------------------------------------- */}
      <section className="border-b border-line bg-ink py-10">
        <Container>
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[34px] leading-none font-extrabold text-accent sm:text-[42px]">
                  {stat.value}
                </dt>
                <dd className="mt-2.5 text-[13px] font-medium text-white/60">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Values -------------------------------------------------------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How we operate"
              title="Four rules we do not bend"
              description="These are the decisions that shaped the business, written down so we can be held to them."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ icon: Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="flex h-full gap-4 rounded-card border border-line bg-surface p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-accent-soft">
                    <Icon className="size-5 text-ink" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                      {body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline ------------------------------------------------------- */}
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our story"
              title="From three cars to five cities"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-4">
            {MILESTONES.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.08}>
                <div className="relative h-full border-t-2 border-line pt-6">
                  <span className="absolute -top-[9px] left-0 size-4 rounded-full border-2 border-accent bg-surface" />
                  <p className="text-[13px] font-bold tracking-[0.12em] text-accent-strong">
                    {item.year}
                  </p>
                  <h3 className="mt-2.5 text-[17px] leading-snug font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Founder quote ---------------------------------------------------- */}
      <section className="py-16 sm:py-20">
        <Container size="narrow">
          <Reveal>
            <figure className="relative overflow-hidden rounded-panel border border-line bg-cream p-8 text-center sm:p-12">
              <Quote className="mx-auto size-10 text-accent" aria-hidden="true" />
              <blockquote className="mt-6 text-[20px] leading-relaxed font-medium text-ink sm:text-[24px]">
                “Anybody can buy a car and put it on a rental site. The difficult
                part is handing it over in the same condition, on the same
                schedule, four hundred times in a row. That is the whole
                business.”
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3.5">
                <Avatar name="Rahul Varma" size="lg" />
                <div className="text-left">
                  <p className="text-[15px] font-bold text-ink">Rahul Varma</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">
                    Founder, DriveOn
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Team --------------------------------------------------------------- */}
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The team"
              title="Four people, twelve cars"
              description="Small enough that the person who answers your call is the person who prepared your car."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.07}>
                <div className="flex flex-col items-center rounded-card border border-line bg-cream p-7 text-center">
                  <Avatar name={person.name} size="xl" />
                  <h3 className="mt-5 text-[15px] font-bold text-ink">
                    {person.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-muted">{person.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA ------------------------------------------------------------------ */}
      <section className="py-16">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start gap-6 rounded-panel bg-ink p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-pill bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-accent uppercase">
                  <Users className="size-3.5" aria-hidden="true" />
                  Join 448 customers
                </span>
                <h2 className="mt-5 text-[26px] leading-tight font-extrabold text-white sm:text-[34px]">
                  Your next drive starts here.
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/60">
                  Browse the fleet, pick your dates, and we will have the car
                  ready — or call {COMPANY.phone} and we will sort it out for you.
                </p>
              </div>
              <Button href="/booking" variant="accent" size="xl" iconRight={ArrowRight}>
                Book a car
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
