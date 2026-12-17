import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import FeaturedServices from "@/components/home/FeaturedServices";
import Consultations from "@/components/home/Consultations";
import BookingSteps from "@/components/home/BookingSteps";
import WhyChoose from "@/components/home/WhyChoose";
import ContactPreview from "@/components/home/ContactPreview";

export const metadata: Metadata = {
  title: "KULGURU – Havan & Puja Services | Vedic Rituals & Puja Booking",
  description:
    "Explore sacred Havan and Puja rituals with KULGURU in Bhuwana, Udaipur, Rajasthan. Browse all 45 services, including Astrology, Vastu and Palmistry consultations, and connect on WhatsApp for booking enquiries.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedServices />
      <Consultations />
      <BookingSteps />
      <WhyChoose />
      <ContactPreview />
    </>
  );
}
