import React from "react";
import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Kulguru",
  description:
    "Learn about KULGURU – Havan & Puja Services in Bhuwana, Rajasthan, our 7 sacred service categories, and our simple WhatsApp booking enquiry process.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Kulguru | KULGURU – Havan & Puja Services",
    description:
      "Learn about KULGURU – Havan & Puja Services in Bhuwana, Udaipur, Rajasthan.",
    url: "/about",
    images: ["/images/vedic-yagya.jpg"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
