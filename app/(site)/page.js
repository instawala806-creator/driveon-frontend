import Hero from "@/components/website/Hero";
import FeaturedCars from "@/components/website/FeaturedCars";
import WhyChoose from "@/components/website/WhyChoose";
import HowItWorks from "@/components/website/HowItWorks";
import Testimonials from "@/components/website/Testimonials";
import FAQ from "@/components/website/FAQ";
import FleetStrip from "@/components/website/FleetStrip";
import { cars, featuredCars } from "@/data/cars";
import { testimonials } from "@/data/testimonials";
import { faqs } from "@/data/faqs";

export const metadata = {
  title: "DriveOn — Premium Car Rental in Mumbai, Pune & Nashik",
  description:
    "Find your perfect ride. Premium cars, flexible rentals and unforgettable journeys with DriveOn — 12 meticulously maintained cars across 5 cities.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FleetStrip total={cars.length} />
      <FeaturedCars cars={featuredCars(cars)} />
      <WhyChoose />
      <HowItWorks />
      <Testimonials testimonials={testimonials} />
      <FAQ faqs={faqs} />
    </>
  );
}
