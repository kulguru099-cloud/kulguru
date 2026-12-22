import type { Metadata } from "next";
import type { ServiceItem } from "@/types";

/**
 * Link-preview (Open Graph / Twitter) metadata.
 * Images live in public/og and are produced by `npm run og:generate`.
 */

export const SITE_NAME = "KULGURU – Havan & Puja Services";

type OgImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
};

/** Square brand logo – shared when a site page (home, about, …) is sent. */
export const LOGO_OG_IMAGE: OgImage = {
  url: "/og/kulguru-logo.png",
  width: 600,
  height: 600,
  alt: "KULGURU – Havan & Puja Services logo",
  type: "image/png",
};

/** 1200×630 preview generated for each service. */
export function serviceOgImage(service: ServiceItem): OgImage {
  return {
    url: `/og/services/${service.slug}.jpg`,
    width: 1200,
    height: 630,
    alt: `${service.nameEn} (${service.nameHi}) – KULGURU`,
    type: "image/jpeg",
  };
}

interface SocialOptions {
  title: string;
  description: string;
  /** Path of the page, e.g. "/about". Resolved against metadataBase. */
  path: string;
  image?: OgImage;
}

/**
 * Complete openGraph + twitter blocks for one page. Next.js replaces (not
 * merges) the layout's openGraph when a page sets its own, so every field
 * is included here.
 */
export function socialMetadata({
  title,
  description,
  path,
  image = LOGO_OG_IMAGE,
}: SocialOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const isLogo = image.url === LOGO_OG_IMAGE.url;
  return {
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: isLogo ? "summary" : "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
