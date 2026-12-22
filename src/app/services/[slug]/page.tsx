import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SERVICES,
  getServiceBySlug,
  getRelatedServices,
} from "@/data/services";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import JsonLd from "@/components/common/JsonLd";
import { BUSINESS_INFO } from "@/lib/constants";
import { serviceOgImage, socialMetadata } from "@/lib/og";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.nameEn} (${service.nameHi})`,
    description: service.descriptionEn,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    ...socialMetadata({
      title: `${service.nameEn} (${service.nameHi}) | KULGURU`,
      description: service.descriptionEn,
      path: `/services/${service.slug}`,
      image: serviceOgImage(service),
    }),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service, 3);
  const serviceSchema = getServiceSchema(service);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.siteUrl },
    { name: "Havan & Puja Services", url: `${BUSINESS_INFO.siteUrl}/services` },
    {
      name: service.nameEn,
      url: `${BUSINESS_INFO.siteUrl}/services/${service.slug}`,
    },
  ]);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceDetailView service={service} relatedServices={related} />
    </>
  );
}
