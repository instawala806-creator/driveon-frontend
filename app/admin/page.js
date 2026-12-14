import DashboardOverview from "@/components/dashboard/DashboardOverview";

export const metadata = {
  title: "Dashboard",
  description: "DriveOn fleet, revenue and booking performance at a glance.",
};

export default function AdminDashboardPage() {
  return <DashboardOverview />;
}
