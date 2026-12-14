import { Suspense } from "react";

import CarDetail from "@/components/cars/CarDetail";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import { cars, getCarById } from "@/data/cars";

/** Pre-render the twelve seed cars; admin-added cars resolve on the client. */
export function generateStaticParams() {
  return cars.map((car) => ({ id: car.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) {
    return { title: "Vehicle" };
  }
  return {
    title: `${car.name} — ${car.category} car rental`,
    description: `${car.tagline}. Rent the ${car.name} from DriveOn at ₹${car.pricePerDay} per day, including 250 km and comprehensive insurance.`,
  };
}

/** Reading `params` is URL data, so it lives behind the Suspense boundary
 *  below — that lets the shared shell stream instantly on navigation. */
async function CarDetailLoader({ params }) {
  const { id } = await params;
  return <CarDetail carId={id} />;
}

function CarDetailFallback() {
  return (
    <Container className="py-10">
      <Skeleton className="h-4 w-56" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-4">
          <Skeleton className="aspect-[16/10] w-full rounded-card" />
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="aspect-[4/3] rounded-field" />
            <Skeleton className="aspect-[4/3] rounded-field" />
            <Skeleton className="aspect-[4/3] rounded-field" />
          </div>
          <Skeleton className="h-10 w-72" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <Skeleton className="h-[520px] w-full rounded-panel" />
      </div>
    </Container>
  );
}

export default function CarDetailPage({ params }) {
  return (
    <Suspense fallback={<CarDetailFallback />}>
      <CarDetailLoader params={params} />
    </Suspense>
  );
}
