/* -------------------------------------------------------------------------
 * DriveOn — shared helpers
 * ---------------------------------------------------------------------- */

/** Conditional className joiner. */
export function cn(...parts) {
  return parts
    .flat(Infinity)
    .filter((p) => typeof p === "string" && p.trim().length > 0)
    .join(" ")
    .trim();
}

/* --- Currency -------------------------------------------------------- */

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 1899 -> "₹1,899" */
export function formatINR(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "₹0";
  return inrFormatter.format(Math.round(n));
}

/** 125000 -> "₹1.25L" — compact form for dashboard metrics. */
export function formatINRCompact(value) {
  const n = Number(value) || 0;
  if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  if (Math.abs(n) >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return formatINR(n);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(Number(value) || 0);
}

/* --- Dates ------------------------------------------------------------ */

/** Parse "YYYY-MM-DD" into a local Date at midnight (avoids UTC drift). */
export function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const [y, m, d] = String(value).split("-").map(Number);
  if (!y || !m || !d) {
    const fallback = new Date(value);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }
  return new Date(y, m - 1, d);
}

/** Date | "YYYY-MM-DD" -> "12 Dec 2026" */
export function formatDate(value) {
  const date = parseDate(value);
  if (!date) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** "YYYY-MM-DD" -> "12 Dec" */
export function formatDateShort(value) {
  const date = parseDate(value);
  if (!date) return "—";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

/** "14:30" -> "02:30 PM" */
export function formatTime(value) {
  if (!value) return "—";
  const [h, m] = String(value).split(":").map(Number);
  if (!Number.isFinite(h)) return value;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour).padStart(2, "0")}:${String(m || 0).padStart(
    2,
    "0"
  )} ${suffix}`;
}

export function formatDateTime(date, time) {
  if (!date) return "—";
  return time ? `${formatDate(date)} · ${formatTime(time)}` : formatDate(date);
}

/** Convert a Date to the "YYYY-MM-DD" value an <input type="date"> expects. */
export function toDateInputValue(date) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function addDays(date, days) {
  const d = date instanceof Date ? new Date(date) : new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/**
 * Billable rental days between two dates (inclusive of the pickup day).
 * Always at least 1 so a same-day rental is still chargeable.
 */
export function rentalDays(startDate, endDate) {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (!start || !end) return 0;
  const ms = end.getTime() - start.getTime();
  if (ms < 0) return 0;
  return Math.max(1, Math.round(ms / 86400000));
}

/** Human duration label: 1 -> "1 day", 9 -> "1 week 2 days" */
export function durationLabel(days) {
  const d = Number(days) || 0;
  if (d <= 0) return "—";
  if (d < 7) return `${d} ${d === 1 ? "day" : "days"}`;
  const weeks = Math.floor(d / 7);
  const rest = d % 7;
  const weekPart = `${weeks} ${weeks === 1 ? "week" : "weeks"}`;
  if (!rest) return weekPart;
  return `${weekPart} ${rest} ${rest === 1 ? "day" : "days"}`;
}

/* --- Pricing ---------------------------------------------------------- */

export const PRICING = {
  gstRate: 0.18,
  insurancePerDay: 199,
  driverPerDay: 899,
  deliveryFee: 499,
  /** Tiered loyalty-style discounts for longer rentals. */
  discountTiers: [
    { minDays: 30, rate: 0.2, label: "Monthly rental discount" },
    { minDays: 14, rate: 0.12, label: "Fortnight rental discount" },
    { minDays: 7, rate: 0.08, label: "Weekly rental discount" },
    { minDays: 3, rate: 0.05, label: "Extended rental discount" },
  ],
};

export function discountFor(days) {
  return (
    PRICING.discountTiers.find((tier) => days >= tier.minDays) || {
      rate: 0,
      label: null,
    }
  );
}

/**
 * Full rental quote.
 * @param {object} car     vehicle with pricePerDay
 * @param {number} days    billable days
 * @param {object} extras  { insurance, driver, delivery }
 */
export function calculateQuote(car, days, extras = {}) {
  const perDay = Number(car?.pricePerDay) || 0;
  const billableDays = Math.max(0, Number(days) || 0);
  const base = perDay * billableDays;

  const insurance = extras.insurance
    ? PRICING.insurancePerDay * billableDays
    : 0;
  const driver = extras.driver ? PRICING.driverPerDay * billableDays : 0;
  const delivery = extras.delivery ? PRICING.deliveryFee : 0;

  const { rate, label } = discountFor(billableDays);
  const discount = Math.round(base * rate);

  const subtotal = base + insurance + driver + delivery - discount;
  const taxes = Math.round(subtotal * PRICING.gstRate);
  const total = subtotal + taxes;

  return {
    perDay,
    days: billableDays,
    base,
    insurance,
    driver,
    delivery,
    discount,
    discountRate: rate,
    discountLabel: label,
    subtotal,
    taxes,
    total,
    deposit: Number(car?.securityDeposit) || 0,
  };
}

/* --- Status helpers ---------------------------------------------------- */

export const BOOKING_STATUSES = [
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
];

const STATUS_STYLES = {
  Pending: "bg-warning-soft text-warning border-warning/25",
  Confirmed: "bg-info-soft text-info border-info/25",
  Completed: "bg-success-soft text-success border-success/25",
  Cancelled: "bg-danger-soft text-danger border-danger/25",
  Active: "bg-success-soft text-success border-success/25",
  Upcoming: "bg-info-soft text-info border-info/25",
  Overdue: "bg-danger-soft text-danger border-danger/25",
  Available: "bg-success-soft text-success border-success/25",
  Rented: "bg-warning-soft text-warning border-warning/25",
  Maintenance: "bg-danger-soft text-danger border-danger/25",
  Published: "bg-success-soft text-success border-success/25",
  Hidden: "bg-cream-deep text-muted border-line-strong",
};

export function statusClass(status) {
  return STATUS_STYLES[status] || "bg-cream-deep text-muted border-line-strong";
}

/* --- Validation --------------------------------------------------------- */

export const isEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(value || "").trim());

export const isPhone = (value) =>
  /^(\+91[\s-]?)?[6-9]\d{9}$/.test(String(value || "").replace(/[\s-]/g, ""));

/* --- Misc --------------------------------------------------------------- */

export function initials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Deterministic-ish readable id, e.g. "DO-4821". */
export function makeId(prefix = "DO") {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${n}`;
}

export function unsplash(id, width = 1200, height = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export function paginate(items, page, perPage) {
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const safePage = clamp(page, 1, pages);
  const start = (safePage - 1) * perPage;
  return {
    rows: items.slice(start, start + perPage),
    page: safePage,
    pages,
    total,
    from: total === 0 ? 0 : start + 1,
    to: Math.min(start + perPage, total),
  };
}

export function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}
