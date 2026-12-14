import FleetManager from "@/components/dashboard/FleetManager";

export const metadata = {
  title: "Fleet management",
  description: "Add, edit and retire vehicles in the DriveOn fleet.",
};

export default function AdminCarsPage() {
  return <FleetManager />;
}
