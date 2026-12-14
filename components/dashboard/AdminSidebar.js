"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  CarFront,
  ClipboardList,
  Users,
  KeyRound,
  Star,
  ChartColumn,
  Settings,
  PanelLeftClose,
  PanelLeft,
  X,
  ArrowUpRight,
  Headphones,
} from "lucide-react";
import Logo from "@/components/common/Logo";
import { cn } from "@/lib/utils";

export const NAV_SECTIONS = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Operations",
    items: [
      { href: "/admin/cars", label: "Cars / Fleet", icon: CarFront },
      { href: "/admin/bookings", label: "Bookings", icon: ClipboardList, badge: "4" },
      { href: "/admin/rentals", label: "Rentals", icon: KeyRound },
      { href: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/admin/reviews", label: "Reviews", icon: Star, badge: "3" },
      { href: "/admin/analytics", label: "Analytics", icon: ChartColumn },
    ],
  },
  {
    label: "Configuration",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

function NavLink({ item, collapsed, active }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      title={collapsed ? item.label : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-field px-3 py-2.5 text-[13.5px] font-semibold transition-colors duration-200",
        collapsed && "justify-center px-0",
        active
          ? "bg-accent-soft text-ink"
          : "text-muted hover:bg-cream-deep hover:text-ink"
      )}
    >
      {active && !collapsed ? (
        <motion.span
          layoutId="admin-nav-dot"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="absolute top-1/2 -left-2 h-6 w-1 -translate-y-1/2 rounded-pill bg-accent-strong"
        />
      ) : null}
      <Icon
        className={cn("size-[18px] shrink-0", active ? "text-accent-strong" : "")}
        aria-hidden="true"
      />
      {!collapsed ? (
        <>
          <span className="truncate">{item.label}</span>
          {item.badge ? (
            <span
              className={cn(
                "ml-auto rounded-pill px-2 py-0.5 text-[10.5px] font-bold",
                active ? "bg-ink text-accent" : "bg-accent-soft text-ink"
              )}
            >
              {item.badge}
            </span>
          ) : null}
        </>
      ) : null}
    </Link>
  );
}

function SidebarBody({ collapsed, onToggleCollapse, pathname, onNavigate }) {
  const isActive = (href) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <div className="flex h-full flex-col">
      {/* Brand ------------------------------------------------------- */}
      <div
        className={cn(
          "flex h-18 shrink-0 items-center border-b border-line px-5",
          collapsed ? "justify-center px-0" : "justify-between"
        )}
      >
        <Logo href="/admin" compact={collapsed} subtitle={collapsed ? undefined : "Admin console"} />
        {!collapsed && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="hidden size-8 place-items-center rounded-[10px] text-muted transition hover:bg-cream-deep hover:text-ink lg:grid"
          >
            <PanelLeftClose className="size-4" />
          </button>
        ) : null}
      </div>

      {collapsed && onToggleCollapse ? (
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Expand sidebar"
          className="mx-auto mt-4 grid size-9 place-items-center rounded-[10px] text-muted transition hover:bg-cream-deep hover:text-ink"
        >
          <PanelLeft className="size-4" />
        </button>
      ) : null}

      {/* Navigation --------------------------------------------------- */}
      <nav
        className="thin-scrollbar flex-1 overflow-y-auto px-4 py-5"
        aria-label="Dashboard"
        onClick={onNavigate}
      >
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-6 last:mb-0">
            {!collapsed ? (
              <p className="mb-2.5 px-3 text-[10.5px] font-bold tracking-[0.14em] text-muted-light uppercase">
                {section.label}
              </p>
            ) : (
              <div className="mx-auto mb-3 h-px w-6 bg-line" aria-hidden="true" />
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  collapsed={collapsed}
                  active={isActive(item.href)}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer ------------------------------------------------------- */}
      <div className={cn("shrink-0 border-t border-line p-4", collapsed && "px-2")}>
        {!collapsed ? (
          <>
            <div className="rounded-field bg-ink p-4">
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <Headphones className="size-4 text-accent" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[13px] font-bold text-white">
                Need a hand?
              </p>
              <p className="mt-1 text-[11.5px] leading-snug text-white/55">
                Operator guide and support for the DriveOn console.
              </p>
            </div>
            <Link
              href="/"
              className="mt-3 flex items-center justify-between rounded-field px-3 py-2.5 text-[13px] font-semibold text-muted transition hover:bg-cream-deep hover:text-ink"
            >
              View customer site
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </>
        ) : (
          <Link
            href="/"
            title="View customer site"
            className="grid size-9 place-items-center rounded-[10px] text-muted transition hover:bg-cream-deep hover:text-ink"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const pathname = usePathname();

  /* Routes stay mounted with Cache Components — close the drawer on nav. */
  useEffect(() => {
    onCloseMobile?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop rail ------------------------------------------------ */}
      <motion.aside
        animate={{ width: collapsed ? 84 : 264 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 hidden h-dvh shrink-0 border-r border-line bg-surface lg:block"
      >
        <SidebarBody
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
          pathname={pathname}
        />
      </motion.aside>

      {/* Mobile drawer ------------------------------------------------- */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-[95] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Dashboard navigation"
              className="absolute inset-y-0 left-0 w-[276px] border-r border-line bg-surface"
            >
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation"
                className="absolute top-5 right-4 z-10 grid size-9 place-items-center rounded-full border border-line bg-surface text-ink"
              >
                <X className="size-4" />
              </button>
              <SidebarBody
                collapsed={false}
                pathname={pathname}
                onNavigate={onCloseMobile}
              />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
