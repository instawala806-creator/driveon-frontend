"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowRight, UserRound } from "lucide-react";
import Logo from "@/components/common/Logo";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Our Cars" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/my-bookings", label: "My Bookings" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Routes stay mounted under Cache Components — close the drawer on nav. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-[90] border-b border-line bg-surface transition-shadow duration-300",
        scrolled ? "shadow-soft" : "shadow-none"
      )}
    >
      <Container>
        <div className="grid h-18 grid-cols-[auto_1fr_auto] items-center gap-4 py-3">
          <Logo />

          <nav
            className="col-start-2 hidden items-center justify-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-pill px-4 py-2 text-[14px] font-semibold transition-colors duration-200",
                  isActive(link.href) ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {link.label}
                {isActive(link.href) ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-pill bg-accent-soft"
                  />
                ) : null}
              </Link>
            ))}
          </nav>

          {/* Pinned to the last column: the nav above is display:none below
              lg, which drops it out of the grid entirely, so without this
              the actions would auto-place into the middle 1fr track and sit
              against the logo instead of the right edge. */}
          <div className="col-start-3 flex items-center justify-self-end gap-2">
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="hidden h-11 items-center gap-2 rounded-pill border border-line bg-surface px-4 text-[13px] font-semibold text-ink transition hover:border-ink xl:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              {COMPANY.phone}
            </a>
            {/* Wrapper handles the breakpoint: `cn` is a plain joiner, so a
                `hidden` passed to Button would lose to its own `inline-flex`. */}
            <div className="hidden items-center gap-2 sm:flex">
              <Button href="/login" variant="ghost" size="sm" icon={UserRound}>
                Login
              </Button>
              <Button
                href="/booking"
                variant="primary"
                size="sm"
                iconRight={ArrowRight}
              >
                Book Your Car
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-surface lg:hidden"
          >
            <Container className="py-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between rounded-field px-4 py-3.5 text-[15px] font-semibold transition",
                      isActive(link.href)
                        ? "bg-surface text-ink shadow-soft"
                        : "text-muted hover:bg-surface hover:text-ink"
                    )}
                  >
                    {link.label}
                    {isActive(link.href) ? (
                      <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                    ) : null}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <Button href="/login" variant="outline" size="md" icon={UserRound}>
                  Login
                </Button>
                <Button href="/booking" variant="primary" size="md" iconRight={ArrowRight}>
                  Book Now
                </Button>
              </div>
              <a
                href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                className="mt-2.5 flex h-11 items-center justify-center gap-2 rounded-pill border border-line bg-surface text-[13px] font-semibold text-ink"
              >
                <Phone className="size-4" aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
