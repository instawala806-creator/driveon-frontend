"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  CarFront,
  ClipboardList,
  Users,
  X,
  CircleHelp,
} from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Dropdown, {
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "@/components/ui/Dropdown";
import { useToast } from "@/components/ui/Toast";
import { cars } from "@/data/cars";
import { bookings } from "@/data/bookings";
import { customers } from "@/data/customers";
import { cn, formatDate } from "@/lib/utils";

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "New booking request",
    body: "Rohan Deshmukh requested the Hyundai Verna for 13–17 Dec.",
    time: "12 minutes ago",
    tone: "accent",
    unread: true,
  },
  {
    id: "n2",
    title: "Rental overdue",
    body: "DO-4846 — Innova Crysta was due back yesterday at 10 PM.",
    time: "2 hours ago",
    tone: "danger",
    unread: true,
  },
  {
    id: "n3",
    title: "Review awaiting approval",
    body: "Nikita Joshi left a 4-star review for the MG Hector.",
    time: "5 hours ago",
    tone: "neutral",
    unread: true,
  },
  {
    id: "n4",
    title: "Service due",
    body: "Mercedes-Benz C-Class is in for scheduled maintenance.",
    time: "Yesterday",
    tone: "neutral",
    unread: false,
  },
];

const TITLES = {
  "/admin": { title: "Dashboard", sub: "Here is how DriveOn is performing today." },
  "/admin/cars": { title: "Fleet management", sub: "Add, edit and retire vehicles." },
  "/admin/bookings": { title: "Bookings", sub: "Approve, reject and track every request." },
  "/admin/customers": { title: "Customers", sub: "Profiles, spend and booking history." },
  "/admin/rentals": { title: "Rentals", sub: "Active, upcoming, completed and overdue." },
  "/admin/reviews": { title: "Reviews", sub: "Moderate what appears on the website." },
  "/admin/analytics": { title: "Analytics", sub: "Revenue, demand and fleet utilisation." },
  "/admin/settings": { title: "Settings", sub: "Company, pricing and notifications." },
};

export default function AdminTopbar({ onOpenMobileNav }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const meta = TITLES[pathname] || {
    title: "Dashboard",
    sub: "DriveOn operator console.",
  };

  const unread = notifications.filter((n) => n.unread).length;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) return [];
    const out = [];

    cars
      .filter((c) => `${c.name} ${c.registration} ${c.category}`.toLowerCase().includes(needle))
      .slice(0, 3)
      .forEach((c) =>
        out.push({
          id: `car-${c.id}`,
          icon: CarFront,
          label: c.name,
          meta: `${c.category} · ${c.registration}`,
          href: `/admin/cars`,
        })
      );

    bookings
      .filter((b) => `${b.id} ${b.customerName} ${b.carName}`.toLowerCase().includes(needle))
      .slice(0, 3)
      .forEach((b) =>
        out.push({
          id: `booking-${b.id}`,
          icon: ClipboardList,
          label: `${b.id} · ${b.customerName}`,
          meta: `${b.carName} · ${formatDate(b.pickupDate)}`,
          href: `/admin/bookings`,
        })
      );

    customers
      .filter((c) => `${c.name} ${c.email} ${c.id}`.toLowerCase().includes(needle))
      .slice(0, 3)
      .forEach((c) =>
        out.push({
          id: `customer-${c.id}`,
          icon: Users,
          label: c.name,
          meta: `${c.id} · ${c.city}`,
          href: `/admin/customers`,
        })
      );

    return out.slice(0, 7);
  }, [query]);

  const go = (href) => {
    setQuery("");
    setSearchOpen(false);
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-[80] border-b border-line bg-cream/85 backdrop-blur-xl">
      <div className="flex h-18 items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile nav toggle */}
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        {/* Page title */}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[18px] leading-tight font-extrabold text-ink sm:text-[21px]">
            {meta.title}
          </h1>
          <p className="mt-0.5 hidden truncate text-[12.5px] text-muted sm:block">
            {meta.sub}
          </p>
        </div>

        {/* Search (desktop) */}
        <div className="relative hidden xl:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => window.setTimeout(() => setSearchOpen(false), 160)}
            placeholder="Search cars, bookings, customers…"
            aria-label="Search the dashboard"
            className="h-11 w-80 rounded-pill border border-line bg-surface pr-4 pl-10 text-sm text-ink transition outline-none placeholder:text-muted-light focus:border-ink focus:ring-4 focus:ring-ink/5"
          />
          <AnimatePresence>
            {searchOpen && results.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="absolute top-[calc(100%+8px)] right-0 w-96 overflow-hidden rounded-field border border-line bg-surface p-1.5 shadow-lift"
              >
                <DropdownLabel>
                  {results.length} result{results.length === 1 ? "" : "s"}
                </DropdownLabel>
                {results.map((result) => {
                  const Icon = result.icon;
                  return (
                    <button
                      key={result.id}
                      type="button"
                      onMouseDown={() => go(result.href)}
                      className="flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left transition hover:bg-cream-deep"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream">
                        <Icon className="size-4 text-ink" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-ink">
                          {result.label}
                        </span>
                        <span className="block truncate text-[11.5px] text-muted">
                          {result.meta}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Mobile search trigger */}
        <Link
          href="/admin/bookings"
          aria-label="Search bookings"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink xl:hidden"
        >
          <Search className="size-[18px]" />
        </Link>

        {/* Notifications */}
        <Dropdown
          width="w-[330px]"
          trigger={({ toggle, open }) => (
            <button
              type="button"
              onClick={toggle}
              aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
              aria-expanded={open}
              className={cn(
                "relative grid size-10 shrink-0 place-items-center rounded-full border bg-surface text-ink transition",
                open ? "border-ink" : "border-line hover:border-ink"
              )}
            >
              <Bell className="size-[18px]" />
              {unread > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full border-2 border-cream bg-danger text-[10px] font-bold text-white">
                  {unread}
                </span>
              ) : null}
            </button>
          )}
        >
          <div className="flex items-center justify-between px-3 pt-2 pb-1.5">
            <p className="text-[11px] font-bold tracking-wide text-muted uppercase">
              Notifications
            </p>
            {unread > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                  toast({ title: "All notifications marked as read", variant: "info" });
                }}
                className="text-[11.5px] font-semibold text-muted transition hover:text-ink"
              >
                Mark all read
              </button>
            ) : null}
          </div>
          <div className="thin-scrollbar max-h-80 overflow-y-auto">
            {notifications.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "flex gap-3 rounded-[10px] px-3 py-2.5 transition",
                  item.unread ? "bg-cream/70" : ""
                )}
              >
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    item.tone === "danger"
                      ? "bg-danger"
                      : item.tone === "accent"
                        ? "bg-accent"
                        : "bg-line-strong"
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-muted">
                    {item.body}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-light">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <DropdownSeparator />
          <DropdownItem
            icon={ClipboardList}
            onClick={() => router.push("/admin/bookings")}
          >
            Go to bookings
          </DropdownItem>
        </Dropdown>

        {/* Profile */}
        <Dropdown
          width="w-60"
          trigger={({ toggle, open }) => (
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-label="Account menu"
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-pill border bg-surface py-1.5 pr-3 pl-1.5 transition",
                open ? "border-ink" : "border-line hover:border-ink"
              )}
            >
              <Avatar name="Rahul Varma" size="sm" tone="bg-ink text-accent" />
              <span className="hidden text-left sm:block">
                <span className="block text-[13px] leading-tight font-bold text-ink">
                  Rahul Varma
                </span>
                <span className="block text-[11px] text-muted">Administrator</span>
              </span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted transition-transform",
                  open && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
          )}
        >
          <div className="px-3 pt-2 pb-2.5">
            <p className="text-[13px] font-bold text-ink">Rahul Varma</p>
            <p className="mt-0.5 text-[11.5px] text-muted">rahul@driveon.example</p>
            <Badge variant="accent" className="mt-2">
              Administrator
            </Badge>
          </div>
          <DropdownSeparator />
          <DropdownItem icon={UserRound} onClick={() => router.push("/admin/customers")}>
            My profile
          </DropdownItem>
          <DropdownItem icon={Settings} onClick={() => router.push("/admin/settings")}>
            Console settings
          </DropdownItem>
          <DropdownItem icon={CircleHelp} onClick={() => router.push("/contact")}>
            Help & support
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem
            icon={LogOut}
            danger
            onClick={() => {
              toast({
                title: "Signed out (demo)",
                description: "No real session exists in this frontend project.",
                variant: "info",
              });
              router.push("/");
            }}
          >
            Sign out
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
