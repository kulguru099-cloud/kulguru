import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/constants";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BUSINESS_INFO.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BUSINESS_INFO.siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BUSINESS_INFO.siteUrl}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BUSINESS_INFO.siteUrl}/book`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BUSINESS_INFO.siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${BUSINESS_INFO.siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
