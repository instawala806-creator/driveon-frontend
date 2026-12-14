import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
} from "@/components/common/SocialIcons";
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";
import { COMPANY, CATEGORIES, COPYRIGHT_YEAR } from "@/lib/constants";

const EXPLORE = [
  { href: "/cars", label: "Browse the fleet" },
  { href: "/booking", label: "Make a booking" },
  { href: "/my-bookings", label: "My bookings" },
  { href: "/about", label: "About DriveOn" },
  { href: "/contact", label: "Contact us" },
];

const SOCIALS = [
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://twitter.com", label: "Twitter / X", icon: TwitterIcon },
  { href: "https://linkedin.com", label: "LinkedIn", icon: LinkedinIcon },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
          {/* Brand ------------------------------------------------------ */}
          <div className="lg:col-span-4">
            <Logo href="/" tone="light" />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/60">
              A hand-picked fleet of twelve meticulously maintained cars, rented
              on your terms across Mumbai, Pune, Thane, Navi Mumbai and Nashik.
              No queues, no hidden line items.
            </p>
            <div className="mt-7 flex items-center gap-2.5">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore ---------------------------------------------------- */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-bold tracking-[0.14em] text-white/40 uppercase">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-[14px] text-white/70 transition hover:text-accent"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="size-3.5 opacity-0 transition group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories -------------------------------------------------- */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-bold tracking-[0.14em] text-white/40 uppercase">
              Categories
            </h4>
            <ul className="mt-5 space-y-3">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/cars?category=${encodeURIComponent(category)}`}
                    className="text-[14px] text-white/70 transition hover:text-accent"
                  >
                    {category} cars
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact ------------------------------------------------------ */}
          <div className="lg:col-span-4">
            <h4 className="text-[12px] font-bold tracking-[0.14em] text-white/40 uppercase">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-4 text-[14px] text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="transition hover:text-accent"
                >
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`} className="transition hover:text-accent">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/45">
            © {COPYRIGHT_YEAR} {COMPANY.name}. A frontend demonstration
            project. All vehicle imagery is illustrative.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[13px] text-white/45">
            <Link href="/about" className="transition hover:text-accent">
              Terms of rental
            </Link>
            <Link href="/about" className="transition hover:text-accent">
              Privacy
            </Link>
            <Link href="/admin" className="transition hover:text-accent">
              Admin dashboard
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
