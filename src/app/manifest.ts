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
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
