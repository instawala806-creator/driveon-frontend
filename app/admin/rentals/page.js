import RentalsManager from "@/components/dashboard/RentalsManager";

export const metadata = {
  title: "Rentals",
  description: "Active, upcoming, completed and overdue DriveOn rentals.",
};

export default function AdminRentalsPage() {
  return <RentalsManager />;
}
