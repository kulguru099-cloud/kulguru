import { BUSINESS_INFO } from "./constants";
import { ServiceItem } from "@/types";
import { getCategoryById } from "@/data/categories";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${BUSINESS_INFO.name} – ${BUSINESS_INFO.taglineEn}`,
    url: BUSINESS_INFO.siteUrl,
    telephone: `+91${BUSINESS_INFO.phone}`,
    image: `${BUSINESS_INFO.siteUrl}/images/hero-havan.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "First Floor, Plot No. 5, above Arbuda Electric, behind Celebration Mall, Garh Magri, Pulla Bhuwana, Ratneshwar Colony",
      addressLocality: "Bhuwana, Udaipur",
      addressRegion: "Rajasthan",
      postalCode: "313001",
      addressCountry: "IN",
    },
    areaServed: "Udaipur, Rajasthan",
    knowsLanguage: ["en", "hi"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+91${BUSINESS_INFO.phone}`,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function getServiceSchema(service: ServiceItem) {
  const category = getCategoryById(service.category);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.nameEn,
    alternateName: service.nameHi,
    description: service.descriptionEn,
    serviceType: category ? category.nameEn : "Vedic Havan & Puja",
    url: `${BUSINESS_INFO.siteUrl}/services/${service.slug}`,
    image: `${BUSINESS_INFO.siteUrl}${service.image}`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_INFO.name,
      telephone: `+91${BUSINESS_INFO.phone}`,
    },
    areaServed: "Udaipur, Rajasthan",
  };

  if (service.price !== null) {
    schema.offers = {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "INR",
      url: `${BUSINESS_INFO.siteUrl}/book?service=${service.slug}`,
    };
  }

  return schema;
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
