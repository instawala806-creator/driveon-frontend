import BookingsManager from "@/components/dashboard/BookingsManager";

export const metadata = {
  title: "Bookings",
  description: "Approve, reject and track every DriveOn booking request.",
};

export default function AdminBookingsPage() {
  return <BookingsManager />;
}
