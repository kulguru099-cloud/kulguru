import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KULGURU – Havan & Puja Services",
    short_name: "KULGURU",
    description:
      "Traditional Vedic Havan, Yagya, and Puja services in Bhuwana, Udaipur, Rajasthan.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF6EC",
    theme_color: "#C87926",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
