import React from "react";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/og";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Kulguru",
  description:
    "Learn about KULGURU – Havan & Puja Services in Bhuwana, Rajasthan, our 8 service categories, and our simple WhatsApp booking enquiry process.",
  alternates: {
    canonical: "/about",
  },
  ...socialMetadata({
    title: "About Kulguru | KULGURU – Havan & Puja Services",
    description:
      "Learn about KULGURU – Havan & Puja Services in Bhuwana, Udaipur, Rajasthan.",
    path: "/about",
  }),
};

export default function AboutPage() {
  return <AboutContent />;
}
