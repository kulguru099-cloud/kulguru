export type Language = "en" | "hi";

export type CategoryId =
  | "ganpati"
  | "lakshmi-prosperity"
  | "marriage"
  | "shanti-nivaran"
  | "graha-puja"
  | "vastu"
  | "other-rituals"
  | "consultation";

export type PriceType = "fixed" | "whatsapp";

export interface CategoryItem {
  id: CategoryId;
  nameEn: string;
  nameHi: string;
  /** Short label shown under the category name on compact cards. */
  taglineEn: string;
  taglineHi: string;
  descriptionEn: string;
  descriptionHi: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  category: CategoryId;
  descriptionEn: string;
  descriptionHi: string;
  price: number | null;
  priceType: PriceType;
  image: string;
  featured?: boolean;
}

export interface BookingFormValues {
  fullName: string;
  mobile: string;
  serviceSlug: string;
  preferredDate: string;
  preferredTime: string;
  location: string;
  message: string;
}
