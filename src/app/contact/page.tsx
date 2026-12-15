import React from "react";
import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Kulguru",
  description:
    "Contact KULGURU – Havan & Puja Services in Bhuwana, Udaipur, Rajasthan. Call 8908907865 or chat on WhatsApp for Havan and Puja enquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Kulguru | KULGURU – Havan & Puja Services",
    description:
      "Contact KULGURU in Bhuwana, Udaipur, Rajasthan. Call 8908907865 or chat on WhatsApp.",
    url: "/contact",
    images: ["/images/temple-diya.jpg"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
