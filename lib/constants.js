/* DriveOn — shared option lists used by forms, filters and mock data. */

export const CATEGORIES = ["Economy", "Sedan", "SUV", "Luxury", "Premium"];

export const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];

export const TRANSMISSIONS = ["Manual", "Automatic"];

export const SEAT_OPTIONS = [2, 4, 5, 7, 8];

export const AVAILABILITY = ["Available", "Rented", "Maintenance"];

export const RENTAL_STATUSES = ["Active", "Upcoming", "Completed", "Overdue"];

export const LOCATIONS = [
  "Mumbai — Chhatrapati Shivaji Airport (T2)",
  "Mumbai — Bandra Kurla Complex",
  "Mumbai — Andheri East Hub",
  "Pune — Hinjewadi Phase 1",
  "Pune — Airport Road",
  "Navi Mumbai — Vashi Station",
  "Thane — Ghodbunder Road",
  "Nashik — College Road",
];

export const TIME_SLOTS = (() => {
  const slots = [];
  for (let h = 6; h <= 22; h += 1) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h !== 22) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
})();

export const CAR_FEATURES = [
  "Air Conditioning",
  "Bluetooth Audio",
  "Reverse Camera",
  "Parking Sensors",
  "Cruise Control",
  "Sunroof",
  "Apple CarPlay",
  "Android Auto",
  "Leather Seats",
  "Ventilated Seats",
  "Keyless Entry",
  "ABS with EBD",
  "Airbags",
  "USB Charging",
  "Navigation",
  "Alloy Wheels",
];

export const RENTAL_TERMS = [
  "A valid driving licence held for at least 1 year is mandatory at pickup.",
  "Government-issued photo ID and address proof must be presented.",
  "Fuel policy: pick up full, return full. Refuelling is charged at actuals.",
  "Daily kilometre limit of 250 km. Extra kilometres billed at ₹12/km.",
  "The security deposit is refunded within 7 working days after return.",
  "Smoking and transporting pets are not permitted inside the vehicle.",
  "Inter-state travel requires prior written approval from DriveOn.",
  "Late returns are charged at 10% of the daily rate per hour.",
];

/** Static so prerendering never reads a clock value (Cache Components). */
export const COPYRIGHT_YEAR = 2026;

export const COMPANY = {
  name: "DriveOn",
  tagline: "Premium cars. Flexible rentals. Unforgettable journeys.",
  phone: "+91 98200 00000",
  whatsapp: "+91 98200 00000",
  email: "hello@driveon.example",
  support: "support@driveon.example",
  address: "Unit 402, Marathon Futurex, Lower Parel, Mumbai 400013",
  hours: "Mon – Sun · 7:00 AM to 11:00 PM",
  gst: "27AADCD0000X1ZP",
};
