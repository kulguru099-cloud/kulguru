import { BUSINESS_INFO } from "./constants";

/**
 * Every WhatsApp link on the site is built here, so the pre-filled message
 * always follows the language the visitor has selected (EN / हिन्दी).
 */
export type WhatsAppLang = "en" | "hi";

export interface BookingWhatsAppParams {
  fullName: string;
  mobile: string;
  serviceName: string;
  preferredDate?: string;
  preferredTime?: string;
  location?: string;
  message?: string;
}

const MESSAGES = {
  en: {
    general:
      "Namaste Kulguru, I would like to know more about your Havan & Puja services.",
    service: (name: string) =>
      `Namaste Kulguru, I would like to know more about "${name}" and its booking details.`,
    bookingIntro:
      "Namaste Kulguru, I would like to make a booking enquiry for your service.",
    labels: {
      name: "Name",
      mobile: "Mobile",
      service: "Service",
      date: "Preferred Date",
      time: "Preferred Time",
      location: "Location",
      message: "Message",
    },
    notSpecified: "Not specified",
    bookingOutro: "Please share the booking details and availability.",
  },
  hi: {
    general:
      "नमस्ते कुलगुरु, मुझे आपकी हवन एवं पूजा सेवाओं के बारे में जानकारी चाहिए।",
    service: (name: string) =>
      `नमस्ते कुलगुरु, मुझे "${name}" के बारे में जानकारी और बुकिंग विवरण चाहिए।`,
    bookingIntro: "नमस्ते कुलगुरु, मुझे आपकी सेवा के लिए बुकिंग पूछताछ करनी है।",
    labels: {
      name: "नाम",
      mobile: "मोबाइल",
      service: "सेवा",
      date: "पसंदीदा तिथि",
      time: "पसंदीदा समय",
      location: "स्थान",
      message: "संदेश",
    },
    notSpecified: "उल्लेख नहीं",
    bookingOutro: "कृपया बुकिंग विवरण और उपलब्धता बताएँ।",
  },
} as const;

function withText(text: string): string {
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

/** General enquiry link (floating button, banners, contact links). */
export function buildGeneralWhatsAppUrl(lang: WhatsAppLang): string {
  return withText(MESSAGES[lang].general);
}

/** Enquiry about one service; pass the service name in the visitor's language. */
export function buildServiceWhatsAppUrl(
  serviceName: string | undefined,
  lang: WhatsAppLang
): string {
  if (!serviceName) return buildGeneralWhatsAppUrl(lang);
  return withText(MESSAGES[lang].service(serviceName));
}

export function buildBookingWhatsAppUrl(
  params: BookingWhatsAppParams,
  lang: WhatsAppLang
): string {
  const m = MESSAGES[lang];
  const or = (v?: string) => v?.trim() || m.notSpecified;

  const text = `${m.bookingIntro}

${m.labels.name}: ${params.fullName.trim()}
${m.labels.mobile}: ${params.mobile.trim()}
${m.labels.service}: ${params.serviceName}
${m.labels.date}: ${or(params.preferredDate)}
${m.labels.time}: ${or(params.preferredTime)}
${m.labels.location}: ${or(params.location)}
${m.labels.message}: ${or(params.message)}

${m.bookingOutro}`;

  return withText(text);
}

export function formatPrice(price: number | null, lang: WhatsAppLang): string {
  if (price !== null && price > 0) {
    return `₹${price.toLocaleString("en-IN")}`;
  }
  return lang === "hi" ? "मूल्य WhatsApp पर" : "Price on WhatsApp";
}
