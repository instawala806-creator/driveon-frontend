/* -------------------------------------------------------------------------
 * DriveOn — booking seed data (frontend demo).
 * `rows` holds the compact source record; `bookings` is the enriched list the
 * UI consumes (vehicle name, customer name and rental stage resolved).
 * ---------------------------------------------------------------------- */

import { cars } from "./cars";
import { customers } from "./customers";
import { rentalDays } from "@/lib/utils";

/** [id, customerId, carId, pickupDate, pickupTime, returnDate, returnTime,
 *   pickupLocation, dropLocation, amount, status, rentalStage, createdAt] */
const rows = [
  ["DO-4821", "CUS-1001", "bmw-5-series", "2026-12-14", "09:00", "2026-12-18", "18:00", "Mumbai — Chhatrapati Shivaji Airport (T2)", "Mumbai — Bandra Kurla Complex", 61370, "Confirmed", "Upcoming", "2026-12-02"],
  ["DO-4822", "CUS-1005", "toyota-fortuner", "2026-12-10", "07:30", "2026-12-16", "11:00", "Pune — Airport Road", "Pune — Airport Road", 56630, "Confirmed", "Active", "2026-12-04"],
  ["DO-4823", "CUS-1006", "hyundai-creta", "2026-12-12", "10:00", "2026-12-15", "10:00", "Mumbai — Bandra Kurla Complex", "Mumbai — Andheri East Hub", 12390, "Pending", "Upcoming", "2026-12-11"],
  ["DO-4824", "CUS-1003", "honda-city", "2026-12-08", "08:00", "2026-12-13", "20:00", "Navi Mumbai — Vashi Station", "Navi Mumbai — Vashi Station", 17110, "Confirmed", "Active", "2026-12-01"],
  ["DO-4825", "CUS-1010", "mg-hector", "2026-12-12", "14:00", "2026-12-19", "14:00", "Thane — Ghodbunder Road", "Thane — Ghodbunder Road", 28200, "Pending", "Upcoming", "2026-12-12"],
  ["DO-4826", "CUS-1002", "kia-seltos", "2026-12-05", "06:30", "2026-12-11", "22:00", "Pune — Hinjewadi Phase 1", "Pune — Hinjewadi Phase 1", 23350, "Completed", "Completed", "2026-11-24"],
  ["DO-4827", "CUS-1009", "hyundai-verna", "2026-12-09", "12:00", "2026-12-12", "12:00", "Mumbai — Andheri East Hub", "Mumbai — Chhatrapati Shivaji Airport (T2)", 10620, "Completed", "Completed", "2026-12-06"],
  ["DO-4828", "CUS-1012", "mercedes-c-class", "2026-12-07", "16:00", "2026-12-09", "16:00", "Mumbai — Chhatrapati Shivaji Airport (T2)", "Mumbai — Bandra Kurla Complex", 27140, "Completed", "Completed", "2026-11-29"],
  ["DO-4829", "CUS-1007", "mahindra-xuv700", "2026-12-04", "05:30", "2026-12-08", "21:00", "Pune — Hinjewadi Phase 1", "Pune — Airport Road", 21240, "Completed", "Completed", "2026-11-27"],
  ["DO-4830", "CUS-1004", "maruti-swift", "2026-12-11", "09:30", "2026-12-14", "09:30", "Mumbai — Andheri East Hub", "Mumbai — Andheri East Hub", 6720, "Confirmed", "Active", "2026-12-09"],
  ["DO-4831", "CUS-1008", "maruti-swift", "2026-11-14", "07:00", "2026-11-18", "19:00", "Nashik — College Road", "Nashik — College Road", 8960, "Completed", "Completed", "2026-11-08"],
  ["DO-4832", "CUS-1001", "mercedes-c-class", "2026-11-20", "11:00", "2026-11-23", "11:00", "Mumbai — Bandra Kurla Complex", "Mumbai — Bandra Kurla Complex", 40710, "Completed", "Completed", "2026-11-12"],
  ["DO-4833", "CUS-1011", "tata-nexon", "2026-10-18", "13:00", "2026-10-22", "13:00", "Mumbai — Bandra Kurla Complex", "Mumbai — Andheri East Hub", 13210, "Cancelled", "Completed", "2026-10-14"],
  ["DO-4834", "CUS-1002", "hyundai-creta", "2026-11-21", "08:00", "2026-11-24", "20:00", "Pune — Airport Road", "Pune — Hinjewadi Phase 1", 12390, "Completed", "Completed", "2026-11-15"],
  ["DO-4835", "CUS-1005", "toyota-innova-crysta", "2026-11-26", "06:00", "2026-12-03", "18:00", "Mumbai — Chhatrapati Shivaji Airport (T2)", "Mumbai — Chhatrapati Shivaji Airport (T2)", 40580, "Completed", "Completed", "2026-11-18"],
  ["DO-4836", "CUS-1003", "hyundai-verna", "2026-12-13", "18:00", "2026-12-17", "18:00", "Navi Mumbai — Vashi Station", "Mumbai — Bandra Kurla Complex", 14160, "Pending", "Upcoming", "2026-12-13"],
  ["DO-4837", "CUS-1007", "kia-seltos", "2026-12-15", "09:00", "2026-12-22", "09:00", "Pune — Hinjewadi Phase 1", "Pune — Hinjewadi Phase 1", 26550, "Confirmed", "Upcoming", "2026-12-05"],
  ["DO-4838", "CUS-1012", "bmw-5-series", "2026-12-20", "15:00", "2026-12-23", "15:00", "Mumbai — Bandra Kurla Complex", "Mumbai — Chhatrapati Shivaji Airport (T2)", 46020, "Confirmed", "Upcoming", "2026-12-07"],
  ["DO-4839", "CUS-1004", "tata-nexon", "2026-12-06", "10:30", "2026-12-10", "10:30", "Mumbai — Bandra Kurla Complex", "Mumbai — Bandra Kurla Complex", 13210, "Completed", "Completed", "2026-11-30"],
  ["DO-4840", "CUS-1006", "mg-hector", "2026-11-02", "12:00", "2026-11-06", "12:00", "Thane — Ghodbunder Road", "Thane — Ghodbunder Road", 17450, "Cancelled", "Completed", "2026-10-28"],
  ["DO-4841", "CUS-1009", "honda-city", "2026-12-09", "07:00", "2026-12-12", "19:00", "Mumbai — Andheri East Hub", "Navi Mumbai — Vashi Station", 10260, "Completed", "Completed", "2026-12-03"],
  ["DO-4842", "CUS-1008", "maruti-swift", "2026-12-03", "08:30", "2026-12-07", "08:30", "Nashik — College Road", "Nashik — College Road", 8960, "Completed", "Completed", "2026-11-27"],
  ["DO-4843", "CUS-1010", "hyundai-creta", "2026-12-01", "17:00", "2026-12-04", "17:00", "Navi Mumbai — Vashi Station", "Thane — Ghodbunder Road", 12390, "Completed", "Completed", "2026-11-26"],
  ["DO-4844", "CUS-1005", "mahindra-xuv700", "2026-12-02", "06:00", "2026-12-09", "20:00", "Mumbai — Andheri East Hub", "Pune — Airport Road", 37180, "Completed", "Completed", "2026-11-22"],
  ["DO-4845", "CUS-1001", "toyota-fortuner", "2026-12-24", "08:00", "2027-01-02", "08:00", "Mumbai — Chhatrapati Shivaji Airport (T2)", "Mumbai — Chhatrapati Shivaji Airport (T2)", 83030, "Confirmed", "Upcoming", "2026-12-10"],
  ["DO-4846", "CUS-1002", "toyota-innova-crysta", "2026-12-06", "05:00", "2026-12-12", "22:00", "Pune — Hinjewadi Phase 1", "Pune — Hinjewadi Phase 1", 34790, "Confirmed", "Overdue", "2026-11-29"],
  ["DO-4847", "CUS-1007", "tata-nexon", "2026-12-16", "11:30", "2026-12-20", "11:30", "Pune — Airport Road", "Pune — Airport Road", 13210, "Pending", "Upcoming", "2026-12-13"],
  ["DO-4848", "CUS-1003", "mg-hector", "2026-10-25", "09:00", "2026-10-30", "09:00", "Navi Mumbai — Vashi Station", "Navi Mumbai — Vashi Station", 21820, "Completed", "Completed", "2026-10-19"],
];

const carIndex = new Map(cars.map((c) => [c.id, c]));
const customerIndex = new Map(customers.map((c) => [c.id, c]));

function enrich(row) {
  const [
    id,
    customerId,
    carId,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    pickupLocation,
    dropLocation,
    amount,
    status,
    rentalStage,
    createdAt,
  ] = row;

  const car = carIndex.get(carId);
  const customer = customerIndex.get(customerId);
  const days = rentalDays(pickupDate, returnDate);

  return {
    id,
    customerId,
    customerName: customer?.name ?? "Guest Customer",
    customerEmail: customer?.email ?? "guest@example.com",
    customerPhone: customer?.phone ?? "+91 90000 00000",
    customerCity: customer?.city ?? "Mumbai",
    carId,
    carName: car?.name ?? "DriveOn Vehicle",
    carCategory: car?.category ?? "Sedan",
    carImage: car?.images?.[0] ?? null,
    carRegistration: car?.registration ?? "—",
    carFuel: car?.fuel ?? "Petrol",
    carTransmission: car?.transmission ?? "Automatic",
    carSeats: car?.seats ?? 5,
    pricePerDay: car?.pricePerDay ?? 0,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    pickupLocation,
    dropLocation,
    days,
    amount,
    status,
    rentalStage,
    createdAt,
    paymentMode: amount > 40000 ? "Bank Transfer" : "UPI",
    source: "Website",
  };
}

export const bookings = rows.map(enrich);

export const getBookingById = (id, list = bookings) =>
  list.find((b) => b.id === id) || null;

export const bookingsForCustomer = (customerId, list = bookings) =>
  list.filter((b) => b.customerId === customerId);

/** Bookings used to seed the customer-facing /my-bookings demo. */
export const MY_BOOKINGS_CUSTOMER_ID = "CUS-1001";

export function createBookingRecord(input, car) {
  const days = rentalDays(input.pickupDate, input.returnDate);
  return {
    id: input.id,
    customerId: "CUS-GUEST",
    customerName: input.name,
    customerEmail: input.email,
    customerPhone: input.phone,
    customerCity: "—",
    carId: car?.id ?? input.carId,
    carName: car?.name ?? "DriveOn Vehicle",
    carCategory: car?.category ?? "Sedan",
    carImage: car?.images?.[0] ?? null,
    carRegistration: car?.registration ?? "—",
    carFuel: car?.fuel ?? "Petrol",
    carTransmission: car?.transmission ?? "Automatic",
    carSeats: car?.seats ?? 5,
    pricePerDay: car?.pricePerDay ?? 0,
    pickupDate: input.pickupDate,
    pickupTime: input.pickupTime,
    returnDate: input.returnDate,
    returnTime: input.returnTime,
    pickupLocation: input.pickupLocation,
    dropLocation: input.dropLocation,
    days,
    amount: input.amount,
    status: "Pending",
    rentalStage: "Upcoming",
    createdAt: input.createdAt,
    paymentMode: "Pay at pickup",
    source: "Website",
  };
}
