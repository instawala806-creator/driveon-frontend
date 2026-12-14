import { Suspense } from "react";
import Container from "@/components/common/Container";
import { CarCardSkeleton } from "@/components/ui/Skeleton";
import CarsBrowser from "@/components/cars/CarsBrowser";

export const metadata = {
  title: "Our Cars",
  description:
    "Browse the full DriveOn fleet — economy hatchbacks, sedans, SUVs, premium and luxury cars with transparent daily pricing in INR.",
};

function BrowserFallback() {
  return (
    <Container className="py-16">
      <div className="h-10 w-64 animate-pulse rounded-field bg-line/70" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CarCardSkeleton key={i} />
        ))}
      </div>
    </Container>
  );
}

export default function CarsPage() {
  return (
    <Suspense fallback={<BrowserFallback />}>
      <CarsBrowser />
    </Suspense>
  );
}
