import React, { Suspense } from "react";
import type { Metadata } from "next";
import { socialMetadata } from "@/lib/og";
import ServicesCatalog from "@/components/services/ServicesCatalog";

export const metadata: Metadata = {
  title: "Havan & Puja Services Catalogue",
  description:
    "Browse all 45 Havan, Yagya, Puja and consultation services offered by KULGURU across 8 categories. Search in English or Hindi and enquire on WhatsApp.",
  alternates: {
    canonical: "/services",
  },
  ...socialMetadata({
    title: "Havan & Puja Services Catalogue | KULGURU",
    description:
      "Browse all 45 Havan, Yagya, Puja and consultation services offered by KULGURU across 8 categories.",
    path: "/services",
  }),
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
