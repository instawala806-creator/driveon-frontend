/* -------------------------------------------------------------------------
 * DriveOn — analytics seed data for the dashboard charts (frontend demo).
 * ---------------------------------------------------------------------- */

/** 12 months of bookings split by fleet tier + revenue, FY 2026. */
export const monthlyPerformance = [
  { month: "Jan", economy: 28, luxury: 9, bookings: 37, revenue: 486000, target: 450000 },
  { month: "Feb", economy: 31, luxury: 11, bookings: 42, revenue: 544000, target: 470000 },
  { month: "Mar", economy: 36, luxury: 14, bookings: 50, revenue: 681000, target: 520000 },
  { month: "Apr", economy: 42, luxury: 17, bookings: 59, revenue: 812000, target: 600000 },
  { month: "May", economy: 48, luxury: 21, bookings: 69, revenue: 964000, target: 700000 },
  { month: "Jun", economy: 39, luxury: 15, bookings: 54, revenue: 742000, target: 720000 },
  { month: "Jul", economy: 33, luxury: 12, bookings: 45, revenue: 628000, target: 680000 },
  { month: "Aug", economy: 37, luxury: 16, bookings: 53, revenue: 749000, target: 690000 },
  { month: "Sep", economy: 41, luxury: 18, bookings: 59, revenue: 843000, target: 730000 },
  { month: "Oct", economy: 52, luxury: 24, bookings: 76, revenue: 1124000, target: 850000 },
  { month: "Nov", economy: 47, luxury: 22, bookings: 69, revenue: 1018000, target: 900000 },
  { month: "Dec", economy: 55, luxury: 27, bookings: 82, revenue: 1268000, target: 950000 },
];

/** Last 14 days of booking volume — powers the compact dashboard sparkline. */
export const dailyBookings = [
  { day: "30 Nov", bookings: 4, revenue: 48200 },
  { day: "01 Dec", bookings: 6, revenue: 71400 },
  { day: "02 Dec", bookings: 3, revenue: 39800 },
  { day: "03 Dec", bookings: 7, revenue: 86300 },
  { day: "04 Dec", bookings: 5, revenue: 62100 },
  { day: "05 Dec", bookings: 8, revenue: 104500 },
  { day: "06 Dec", bookings: 6, revenue: 78900 },
  { day: "07 Dec", bookings: 4, revenue: 51600 },
  { day: "08 Dec", bookings: 9, revenue: 118200 },
  { day: "09 Dec", bookings: 7, revenue: 92700 },
  { day: "10 Dec", bookings: 5, revenue: 67300 },
  { day: "11 Dec", bookings: 8, revenue: 99400 },
  { day: "12 Dec", bookings: 10, revenue: 131800 },
  { day: "13 Dec", bookings: 6, revenue: 82500 },
];

/** Share of bookings by vehicle category. */
export const categoryPerformance = [
  { category: "SUV", bookings: 268, revenue: 3184000, share: 34, color: "#e9d96b" },
  { category: "Sedan", bookings: 196, revenue: 1742000, share: 25, color: "#171717" },
  { category: "Premium", bookings: 142, revenue: 2896000, share: 18, color: "#39a66a" },
  { category: "Economy", bookings: 128, revenue: 712000, share: 16, color: "#ddc945" },
  { category: "Luxury", bookings: 61, revenue: 2418000, share: 7, color: "#777777" },
];

/** Most-rented vehicles, ranked. */
export const topVehicles = [
  { name: "Toyota Innova Crysta", carId: "toyota-innova-crysta", trips: 389, revenue: 1684000, utilisation: 91 },
  { name: "Hyundai Creta", carId: "hyundai-creta", trips: 318, revenue: 978000, utilisation: 86 },
  { name: "Kia Seltos", carId: "kia-seltos", trips: 266, revenue: 842000, utilisation: 81 },
  { name: "Honda City", carId: "honda-city", trips: 274, revenue: 764000, utilisation: 79 },
  { name: "Maruti Suzuki Swift", carId: "maruti-swift", trips: 212, revenue: 412000, utilisation: 74 },
  { name: "Mahindra XUV700", carId: "mahindra-xuv700", trips: 203, revenue: 896000, utilisation: 72 },
];

/** Customer base growth, month on month. */
export const customerGrowth = [
  { month: "Jan", total: 184, added: 12, returning: 41 },
  { month: "Feb", total: 198, added: 14, returning: 46 },
  { month: "Mar", total: 217, added: 19, returning: 52 },
  { month: "Apr", total: 241, added: 24, returning: 61 },
  { month: "May", total: 268, added: 27, returning: 69 },
  { month: "Jun", total: 286, added: 18, returning: 58 },
  { month: "Jul", total: 301, added: 15, returning: 54 },
  { month: "Aug", total: 322, added: 21, returning: 63 },
  { month: "Sep", total: 348, added: 26, returning: 71 },
  { month: "Oct", total: 383, added: 35, returning: 84 },
  { month: "Nov", total: 412, added: 29, returning: 78 },
  { month: "Dec", total: 448, added: 36, returning: 92 },
];

/** Fleet utilisation by car, for the analytics bar chart. */
export const fleetUtilisation = [
  { name: "Innova", utilisation: 91, idle: 9 },
  { name: "Creta", utilisation: 86, idle: 14 },
  { name: "Seltos", utilisation: 81, idle: 19 },
  { name: "City", utilisation: 79, idle: 21 },
  { name: "Swift", utilisation: 74, idle: 26 },
  { name: "XUV700", utilisation: 72, idle: 28 },
  { name: "Fortuner", utilisation: 68, idle: 32 },
  { name: "Verna", utilisation: 64, idle: 36 },
  { name: "Hector", utilisation: 58, idle: 42 },
  { name: "Nexon EV", utilisation: 54, idle: 46 },
  { name: "5 Series", utilisation: 47, idle: 53 },
  { name: "C-Class", utilisation: 41, idle: 59 },
];

/** Booking source mix. */
export const bookingSources = [
  { source: "Website", value: 54, color: "#171717" },
  { source: "WhatsApp", value: 24, color: "#e9d96b" },
  { source: "Phone", value: 14, color: "#39a66a" },
  { source: "Walk-in", value: 8, color: "#ded9c9" },
];

/** Headline KPIs for the dashboard stat cards. */
export const dashboardStats = {
  totalCustomers: { value: 448, change: 12.4, comparison: "vs last month" },
  totalRevenue: { value: 1268000, change: 18.2, comparison: "vs last month" },
  totalCars: { value: 12, change: 2, comparison: "added this quarter", absolute: true },
  totalBookings: { value: 82, change: -4.1, comparison: "vs last month" },
};

export const DATE_RANGES = [
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "6m", label: "Last 6 months" },
  { id: "12m", label: "Last 12 months" },
];

/** Slice the monthly series to match the selected range. */
export function seriesForRange(rangeId) {
  switch (rangeId) {
    case "7d":
      return dailyBookings.slice(-7);
    case "30d":
      return dailyBookings;
    case "6m":
      return monthlyPerformance.slice(-6);
    default:
      return monthlyPerformance;
  }
}

export function rangeKey(rangeId) {
  return rangeId === "7d" || rangeId === "30d" ? "day" : "month";
}
