import { BUSINESS_INFO } from "./constants";

export interface BookingWhatsAppParams {
  fullName: string;
  mobile: string;
  serviceName: string;
  preferredDate?: string;
  preferredTime?: string;
  location?: string;
  message?: string;
}

export function buildBookingWhatsAppUrl(params: BookingWhatsAppParams): string {
  const dateText = params.preferredDate?.trim() || "Not specified";
  const timeText = params.preferredTime?.trim() || "Not specified";
  const locationText = params.location?.trim() || "Not specified";
  const messageText = params.message?.trim() || "Not specified";

  const text = `Namaste Kulguru, mujhe aapki service ke liye booking enquiry karni hai.

Name: ${params.fullName.trim()}
Mobile: ${params.mobile.trim()}
Service: ${params.serviceName}
Preferred Date: ${dateText}
Preferred Time: ${timeText}
Location: ${locationText}
Message: ${messageText}

Kripya booking details aur availability batayein.`;

  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function buildServiceWhatsAppUrl(serviceName?: string): string {
  if (!serviceName) {
    return BUSINESS_INFO.whatsappUrl;
  }
  const text = `Namaste Kulguru, mujhe "${serviceName}" ke baare mein jaankari aur booking details chahiye.`;
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function formatPrice(price: number | null, lang: "en" | "hi"): string {
  if (price !== null && price > 0) {
    return `₹${price.toLocaleString("en-IN")}`;
  }
  return lang === "hi" ? "मूल्य WhatsApp पर" : "Price on WhatsApp";
}
