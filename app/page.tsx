
import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { StudioFeature } from "@/components/home/studio-feature";
import { GenreFocus } from "@/components/home/genre-focus";
import { Process } from "@/components/home/process";
import { FeaturedWork } from "@/components/home/featured-work";
import { FAQ } from "@/components/home/faq";
import { BookingCTA } from "@/components/home/booking-cta";

export const metadata: Metadata = {
  title: "Metalcore & Djent Recording Studio",
  description:
      "NOCTURNE is a recording and production studio concept focused on metalcore, djent, progressive metal and modern heavy music.",
};

export default function HomePage() {
  return (
      <>
        <Hero />
        <Services />
        <StudioFeature />
        <GenreFocus />
        <Process />
        <FeaturedWork />
        <FAQ />
        <BookingCTA />
      </>
  );
}
