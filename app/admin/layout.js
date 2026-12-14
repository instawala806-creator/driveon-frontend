import AdminShell from "@/components/dashboard/AdminShell";

export const metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s · DriveOn Admin",
  },
  description: "DriveOn operator console — fleet, bookings, customers and analytics.",
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
