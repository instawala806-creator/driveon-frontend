import ReviewsManager from "@/components/dashboard/ReviewsManager";

export const metadata = {
  title: "Reviews",
  description: "Moderate DriveOn customer reviews and star ratings.",
};

export default function AdminReviewsPage() {
  return <ReviewsManager />;
}
