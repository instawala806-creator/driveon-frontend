"use client";

import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import Button from "@/components/ui/Button";
import CarCard from "@/components/cars/CarCard";

export default function FeaturedCars({ cars }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Featured fleet"
            title="Hand-picked cars, ready to drive"
            description="Every car in the DriveOn fleet is serviced on schedule, detailed between trips and photographed exactly as you will receive it."
            action={
              <Button href="/cars" variant="outline" size="md" iconRight={ArrowRight}>
                View all 12 cars
              </Button>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car, index) => (
            <Reveal key={car.id} delay={index * 0.06}>
              <CarCard car={car} priority={index < 3} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
