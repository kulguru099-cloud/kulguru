import React, { Suspense } from "react";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/og";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Havan & Puja Service",
  description:
    "Submit a Havan or Puja booking enquiry with KULGURU and continue directly to WhatsApp to discuss availability and arrangements.",
  alternates: {
    canonical: "/book",
  },
  ...socialMetadata({
    title: "Book Havan & Puja Service | KULGURU",
    description:
      "Submit a Havan or Puja booking enquiry with KULGURU and continue directly to WhatsApp.",
    path: "/book",
  }),
};

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "64px 20px" }}>
          Loading booking form...
        </div>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
