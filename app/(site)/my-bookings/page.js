import MyBookings from "@/components/booking/MyBookings";

export const metadata = {
  title: "My Bookings",
  description:
    "Review your DriveOn rental history — booking references, vehicles, pickup and return dates, amounts and status.",
};

export default function MyBookingsPage() {
  return <MyBookings />;
}
