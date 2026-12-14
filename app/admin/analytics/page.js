import AnalyticsBoard from "@/components/dashboard/AnalyticsBoard";

export const metadata = {
  title: "Analytics",
  description: "DriveOn revenue, booking trends, category performance and fleet utilisation.",
};

export default function AdminAnalyticsPage() {
  return <AnalyticsBoard />;
}
