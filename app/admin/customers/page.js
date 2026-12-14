import CustomersManager from "@/components/dashboard/CustomersManager";

export const metadata = {
  title: "Customers",
  description: "DriveOn customer profiles, spend and booking history.",
};

export default function AdminCustomersPage() {
  return <CustomersManager />;
}
