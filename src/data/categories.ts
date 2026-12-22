import type { CategoryItem } from "@/types";

export const CATEGORIES: CategoryItem[] = [
  {
    id: "ganpati",
    nameEn: "Ganpati",
    nameHi: "गणपति",
    taglineEn: "Vighnaharta Puja",
    taglineHi: "विघ्नहर्ता पूजन",
    descriptionEn:
      "Sacred Ganpati Archana, Yagya, and Anushthan rituals performed with traditional Vedic procedures.",
    descriptionHi:
      "वैदिक विधि-विधान से संपन्न होने वाले पवित्र गणपति अर्चना, यज्ञ एवं अनुष्ठान।",
    image: "/images/puja-kalash.jpg",
  },
  {
    id: "lakshmi-prosperity",
    nameEn: "Lakshmi & Prosperity",
    nameHi: "लक्ष्मी एवं समृद्धि",
    taglineEn: "Mahalakshmi & Kuber",
    taglineHi: "महालक्ष्मी एवं कुबेर",
    descriptionEn:
      "Traditional Mahalakshmi, Shri Vidya, and Kuber pujan rituals dedicated to auspiciousness.",
    descriptionHi:
      "मंगलकामना हेतु पारंपरिक महालक्ष्मी, श्री विद्या एवं कुबेर पूजन अनुष्ठान।",
    image: "/images/temple-diya.jpg",
  },
  {
    id: "marriage",
    nameEn: "Marriage",
    nameHi: "विवाह संस्कार",
    taglineEn: "Sacred Union",
    taglineHi: "पवित्र बंधन",
    descriptionEn:
      "Traditional Vivah Anushthan rituals including Gandharva, Brahma, Arka, and Kumbh Vivah.",
    descriptionHi:
      "गंधर्व, ब्रह्म, अर्क एवं कुंभ विवाह सहित पारंपरिक विवाह अनुष्ठान।",
    image: "/images/vedic-yagya.jpg",
  },
  {
    id: "shanti-nivaran",
    nameEn: "Shanti & Nivaran",
    nameHi: "शांति एवं निवारण",
    taglineEn: "Peace Rituals",
    taglineHi: "शांति अनुष्ठान",
    descriptionEn:
      "Dedicated Shanti and Nivaran anushthans conducted with sacred mantras and havan.",
    descriptionHi:
      "पवित्र मंत्रों और हवन के साथ संपन्न होने वाले शांति एवं निवारण अनुष्ठान।",
    image: "/images/hero-havan.jpg",
  },
  {
    id: "graha-puja",
    nameEn: "Graha & Puja",
    nameHi: "ग्रह एवं पूजा",
    taglineEn: "Planetary Shanti",
    taglineHi: "ग्रह शांति",
    descriptionEn:
      "Navagraha and planetary Shanti pujas performed in accordance with Vedic traditions.",
    descriptionHi:
      "वैदिक परंपरा के अनुसार संपन्न होने वाली नवग्रह एवं ग्रह शांति पूजा।",
    image: "/images/temple-diya.jpg",
  },
  {
    id: "vastu",
    nameEn: "Vastu",
    nameHi: "वास्तु",
    taglineEn: "Harmony of Space",
    taglineHi: "स्थान सामंजस्य",
    descriptionEn:
      "Vastu Shanti, Vastu Bali, and Disha Bali prayogs for residential and commercial spaces.",
    descriptionHi:
      "निवास एवं व्यावसायिक स्थलों के लिए वास्तु शांति, वास्तु बलि और दिशा बलि प्रयोग।",
    image: "/images/puja-kalash.jpg",
  },
  {
    id: "other-rituals",
    nameEn: "Other Rituals",
    nameHi: "अन्य अनुष्ठान",
    taglineEn: "Special Ceremonies",
    taglineHi: "विशेष अनुष्ठान",
    descriptionEn:
      "Special Vedic anushthans and traditional upchar rituals tailored to your enquiry.",
    descriptionHi:
      "आपकी आवश्यकता के अनुसार विशेष वैदिक अनुष्ठान एवं पारंपरिक उपचार विधियाँ।",
    image: "/images/vedic-yagya.jpg",
  },
  {
    id: "consultation",
    nameEn: "Consultation",
    nameHi: "परामर्श",
    taglineEn: "Astrology · Vastu · Palmistry",
    taglineHi: "ज्योतिष · वास्तु · हस्तरेखा",
    descriptionEn:
      "One-to-one Astrology, Vastu, and Palmistry consultations discussed according to traditional principles.",
    descriptionHi:
      "पारंपरिक सिद्धांतों के अनुसार व्यक्तिगत ज्योतिष, वास्तु एवं हस्तरेखा परामर्श।",
    image: "/images/temple-diya.jpg",
  },
];

export function getCategoryById(id: string): CategoryItem | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}
