import { Suspense } from "react";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import BookingFlow from "@/components/booking/BookingFlow";

export const metadata = {
  title: "Book a Car",
  description:
    "Reserve a DriveOn rental in minutes. Pick your car, dates and locations, and see the full price breakdown before you confirm.",
};

function BookingFallback() {
  return (
    <Container className="py-16">
      <Skeleton className="h-10 w-72" />
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7 xl:col-span-8">
          <Skeleton className="h-56 w-full rounded-card" />
          <Skeleton className="h-80 w-full rounded-card" />
        </div>
        <Skeleton className="h-96 w-full rounded-card lg:col-span-5 xl:col-span-4" />
      </div>
    </Container>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingFallback />}>
      <BookingFlow />
    </Suspense>
  );
}
