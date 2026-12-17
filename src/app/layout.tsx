import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { BUSINESS_INFO } from "@/lib/constants";
import { getLocalBusinessSchema } from "@/lib/seo";
import JsonLd from "@/components/common/JsonLd";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default: "KULGURU – Havan & Puja Services | Vedic Rituals & Puja Booking",
    template: "%s | KULGURU – Havan & Puja Services",
  },
  description:
    "Explore traditional Vedic Havan, Yagya, and Puja services with KULGURU in Bhuwana, Udaipur, Rajasthan. Browse 42 sacred rituals plus Astrology, Vastu and Palmistry consultations, and connect directly on WhatsApp for booking enquiries.",
  keywords: [
    "Kulguru Havan Services",
    "Havan and Puja Services",
    "Puja Booking",
    "Vedic Havan Services",
    "Havan Puja in Udaipur",
    "Puja Services in Bhuwana",
    "Astrology Consultation",
    "Vastu Consultation",
    "Palmistry",
    "Vastu Shanti Puja Udaipur",
    "Ganpati Yagya",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    siteName: "KULGURU – Havan & Puja Services",
    title: "KULGURU – Havan & Puja Services",
    description:
      "Explore sacred Havan and Puja rituals and connect with Kulguru on WhatsApp for your booking enquiry.",
    images: [
      {
        url: "/images/hero-havan.jpg",
        width: 1200,
        height: 675,
        alt: "Sacred Vedic Havan Kund – KULGURU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KULGURU – Havan & Puja Services",
    description:
      "Explore traditional Vedic Havan, Yagya, and Puja services with KULGURU in Bhuwana, Udaipur, Rajasthan.",
    images: ["/images/hero-havan.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${devanagari.variable}`}
    >
      <body>
        <JsonLd data={getLocalBusinessSchema()} />
        <LanguageProvider>
          <TopBar />
          <Navbar />
          <main className="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
