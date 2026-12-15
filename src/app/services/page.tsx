import React, { Suspense } from "react";
import type { Metadata } from "next";
import ServicesCatalog from "@/components/services/ServicesCatalog";

export const metadata: Metadata = {
  title: "Havan & Puja Services Catalogue",
  description:
    "Browse all 42 traditional Havan, Yagya, Archana, and Anushthan services offered by KULGURU across 7 categories. Search in English or Hindi and enquire on WhatsApp.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Havan & Puja Services Catalogue | KULGURU",
    description:
      "Browse all 42 traditional Havan, Yagya, Archana, and Anushthan services offered by KULGURU across 7 categories.",
    url: "/services",
    images: ["/images/puja-kalash.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "64px 20px" }}>
          Loading services...
        </div>
      }
    >
      <ServicesCatalog />
    </Suspense>
  );
}
