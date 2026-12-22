import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  // CATEGORY 1: GANPATI (1-12)
  {
    id: "1",
    slug: "ganpati-rinn-rin-mochan",
    nameEn: "Ganpati Rinn / Rin Mochan",
    nameHi: "गणपति ऋण मोचन अनुष्ठान",
    category: "ganpati",
    descriptionEn:
      "A traditional Ganpati Rin Mochan ritual conducted with Vedic mantras and havan offerings, dedicated to Lord Ganesha.",
    descriptionHi:
      "भगवान गणेश को समर्पित पारंपरिक गणपति ऋण मोचन अनुष्ठान, जो वैदिक मंत्रों और हवन आहुतियों के साथ संपन्न किया जाता है।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/ganpati-rinn-rin-mochan.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "ganpati-ucchatan",
    nameEn: "Ganpati Ucchatan",
    nameHi: "गणपति उच्चाटन",
    category: "ganpati",
    descriptionEn:
      "A specialized Vedic Ganpati Ucchatan ceremony performed following traditional scriptural procedures and sacred chants.",
    descriptionHi:
      "शास्त्रीय विधि-विधान एवं पवित्र मंत्रोच्चार के साथ संपन्न होने वाला विशेष वैदिक गणपति उच्चाटन अनुष्ठान।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/ganpati-ucchatan.jpg",
  },
  {
    id: "3",
    slug: "ganpati-ayushya-aayur-raksha-yagya",
    nameEn: "Ganpati Ayushya / Aayur Raksha Yagya",
    nameHi: "गणपति आयुष्य / आयुर रक्षा यज्ञ",
    category: "ganpati",
    descriptionEn:
      "A traditional Ganpati Ayushya Yagya performed with sacred fire offerings and Vedic recitations for auspiciousness and well-being.",
    descriptionHi:
      "मंगलकामना एवं कल्याण के लिए पवित्र अग्नि आहुतियों और वैदिक पाठ के साथ संपन्न होने वाला गणपति आयुष्य यज्ञ।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/ganpati-ayushya-aayur-raksha-yagya.jpg",
  },
  {
    id: "4",
    slug: "ganpati-sahasranam-archana",
    nameEn: "Ganpati Sahasranam Archana",
    nameHi: "गणपति सहस्रनाम अर्चना",
    category: "ganpati",
    descriptionEn:
      "Devotional recitation of the thousand sacred names of Lord Ganesha accompanied by traditional floral and ritual offerings.",
    descriptionHi:
      "पुष्प एवं पारंपरिक पूजन सामग्री के साथ भगवान गणेश के सहस्रनामों का भक्तिपूर्ण पाठ और अर्चना।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/ganpati-sahasranam-archana.jpg",
  },
  {
    id: "5",
    slug: "ganpati-sahasra-modak-modak-tarpan",
    nameEn: "Ganpati Sahasra Modak / Modak Tarpan",
    nameHi: "गणपति सहस्र मोदक / मोदक तर्पण",
    category: "ganpati",
    descriptionEn:
      "An auspicious Ganpati ritual involving traditional Modak offerings and Vedic tarpan prayers dedicated to Shri Ganesha.",
    descriptionHi:
      "श्री गणेश को समर्पित पारंपरिक मोदक अर्पण और वैदिक तर्पण मंत्रों के साथ संपन्न होने वाला मंगल अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/ganpati-sahasra-modak-modak-tarpan.jpg",
  },
  {
    id: "6",
    slug: "ganpati-yagya",
    nameEn: "Ganpati Yagya",
    nameHi: "गणपति यज्ञ",
    category: "ganpati",
    descriptionEn:
      "A complete Vedic Ganpati Yagya performed around the sacred Havan Kund to invoke auspicious beginnings.",
    descriptionHi:
      "पवित्र हवन कुंड के समक्ष शुभ आरंभ और मंगलकामना के लिए संपन्न होने वाला संपूर्ण वैदिक गणपति यज्ञ।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/ganpati-yagya.jpg",
    featured: true,
  },
  {
    id: "7",
    slug: "ashtadravya-ganpati-anushthan",
    nameEn: "Ashtadravya Ganpati Anushthan",
    nameHi: "अष्टद्रव्य गणपति अनुष्ठान",
    category: "ganpati",
    descriptionEn:
      "A traditional Ganpati Anushthan utilizing eight sacred dravyas (offerings) in the ritual fire with Vedic mantras.",
    descriptionHi:
      "वैदिक मंत्रों के साथ आठ पवित्र द्रव्यों की आहुति द्वारा संपन्न होने वाला पारंपरिक अष्टद्रव्य गणपति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/ashtadravya-ganpati-anushthan.jpg",
  },
  {
    id: "8",
    slug: "brihad-vinayak-archana",
    nameEn: "Brihad Vinayak Archana",
    nameHi: "बृहद् विनायक अर्चना",
    category: "ganpati",
    descriptionEn:
      "An elaborate Vinayak Archana ceremony conducted with extended Vedic recitations, kalash sthapana, and havan.",
    descriptionHi:
      "कलश स्थापना, विस्तृत वैदिक मंत्रोच्चार एवं हवन के साथ संपन्न होने वाली बृहद् विनायक अर्चना।",
    price: 8000,
    priceType: "fixed",
    image: "/images/services/brihad-vinayak-archana.jpg",
  },
  {
    id: "9",
    slug: "laghu-vinayak-archana",
    nameEn: "Laghu Vinayak Archana",
    nameHi: "लघु विनायक अर्चना",
    category: "ganpati",
    descriptionEn:
      "A concise and serene Vinayak Archana service performed with traditional prayers and Ganpati worship.",
    descriptionHi:
      "पारंपरिक प्रार्थना एवं गणपति पूजन के साथ संपन्न होने वाली संक्षिप्त एवं शांत लघु विनायक अर्चना।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/laghu-vinayak-archana.jpg",
  },
  {
    id: "10",
    slug: "santaan-prapti-ganpati-archana",
    nameEn: "Santaan Prapti Ganpati Archana",
    nameHi: "संतान प्राप्ति गणपति अर्चना",
    category: "ganpati",
    descriptionEn:
      "A traditional devotional Ganpati Archana performed with Vedic mantras and family prayers.",
    descriptionHi:
      "वैदिक मंत्रों एवं पारिवारिक मंगलकामना के साथ संपन्न की जाने वाली पारंपरिक गणपति अर्चना।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/santaan-prapti-ganpati-archana.jpg",
  },
  {
    id: "11",
    slug: "rog-sankat-nivaran-ganpati-anushthan",
    nameEn: "Rog / Sankat Nivaran Ganpati Anushthan",
    nameHi: "रोग / संकट निवारण गणपति अनुष्ठान",
    category: "ganpati",
    descriptionEn:
      "A devotional Ganpati Anushthan conducted with sacred chants and havan prayers seeking peace and strength.",
    descriptionHi:
      "शांति एवं संबल की प्रार्थना हेतु पवित्र मंत्रों और हवन के साथ संपन्न होने वाला गणपति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/rog-sankat-nivaran-ganpati-anushthan.jpg",
  },
  {
    id: "12",
    slug: "ganpati-mahayagya",
    nameEn: "Ganpati Mahayagya",
    nameHi: "गणपति महायज्ञ",
    category: "ganpati",
    descriptionEn:
      "A grand Vedic Ganpati Mahayagya performed with detailed rituals, sacred offerings, and ceremonial havan.",
    descriptionHi:
      "विस्तृत वैदिक विधि, पवित्र आहुतियों एवं महाहवन के साथ संपन्न होने वाला भव्य गणपति महायज्ञ।",
    price: 8000,
    priceType: "fixed",
    image: "/images/services/ganpati-mahayagya.jpg",
  },

  // CATEGORY 2: LAKSHMI & PROSPERITY (13-19)
  {
    id: "13",
    slug: "mahalakshmi-yagya",
    nameEn: "Mahalakshmi Yagya",
    nameHi: "महालक्ष्मी यज्ञ",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A traditional Mahalakshmi Yagya conducted with Vedic hymns, lotus offerings, and sacred havan rituals.",
    descriptionHi:
      "वैदिक सूक्तों, कमल पुष्प अर्पण एवं पवित्र हवन विधि के साथ संपन्न होने वाला पारंपरिक महालक्ष्मी यज्ञ।",
    price: 8000,
    priceType: "fixed",
    image: "/images/services/mahalakshmi-yagya.jpg",
    featured: true,
  },
  {
    id: "14",
    slug: "shri-yagya",
    nameEn: "Shri Yagya",
    nameHi: "श्री यज्ञ",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A sacred Shri Yagya performed with traditional Shri Sukta recitations and ceremonial fire offerings.",
    descriptionHi:
      "पारंपरिक श्री सूक्त पाठ एवं पवित्र अग्नि आहुतियों के साथ संपन्न होने वाला पावन श्री यज्ञ।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/shri-yagya.jpg",
  },
  {
    id: "15",
    slug: "shri-vidya-anushthan",
    nameEn: "Shri Vidya Anushthan",
    nameHi: "श्री विद्या अनुष्ठान",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A traditional Shri Vidya Anushthan performed with disciplined Vedic procedures, archana, and devotion.",
    descriptionHi:
      "शास्त्रोक्त विधि, अर्चना एवं भक्ति भाव के साथ संपन्न होने वाला पारंपरिक श्री विद्या अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/shri-vidya-anushthan.jpg",
  },
  {
    id: "16",
    slug: "kuber-anushthan",
    nameEn: "Kuber Anushthan",
    nameHi: "कुबेर अनुष्ठान",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A dedicated Kuber Anushthan performed with traditional Vedic prayers and sacred offerings.",
    descriptionHi:
      "पारंपरिक वैदिक प्रार्थनाओं एवं पवित्र पूजन सामग्री के साथ संपन्न होने वाला कुबेर अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/kuber-anushthan.jpg",
  },
  {
    id: "17",
    slug: "shri-lakshmi-prayog",
    nameEn: "Shri Lakshmi Prayog",
    nameHi: "श्री लक्ष्मी प्रयोग",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A focused Shri Lakshmi Prayog ritual performed according to traditional Puja customs and sacred chants.",
    descriptionHi:
      "पारंपरिक पूजा पद्धति और पवित्र मंत्रोच्चार के अनुसार संपन्न होने वाला श्री लक्ष्मी प्रयोग।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/shri-lakshmi-prayog.jpg",
  },
  {
    id: "18",
    slug: "sudarshan-lakshmi-prayog",
    nameEn: "Sudarshan Lakshmi Prayog",
    nameHi: "सुदर्शन लक्ष्मी प्रयोग",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A traditional Sudarshan Lakshmi Prayog combining Vedic prayers and ceremonial worship.",
    descriptionHi:
      "वैदिक प्रार्थनाओं और विधिपूर्वक पूजन के समन्वय से संपन्न होने वाला सुदर्शन लक्ष्मी प्रयोग।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/sudarshan-lakshmi-prayog.jpg",
  },
  {
    id: "19",
    slug: "kuber-anushthan-kuber-pujan",
    nameEn: "Kuber Anushthan / Kuber Pujan",
    nameHi: "कुबेर अनुष्ठान / कुबेर पूजन",
    category: "lakshmi-prosperity",
    descriptionEn:
      "A traditional Kuber Pujan and Anushthan ceremony conducted with kalash puja and Vedic mantras.",
    descriptionHi:
      "कलश पूजन एवं वैदिक मंत्रों के साथ संपन्न होने वाला पारंपरिक कुबेर पूजन एवं अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/kuber-anushthan-kuber-pujan.jpg",
  },

  // CATEGORY 3: MARRIAGE (20-24)
  {
    id: "20",
    slug: "gandharva-vivah-anushthan-male",
    nameEn: "Gandharva Vivah Anushthan (Male)",
    nameHi: "गंधर्व विवाह अनुष्ठान (वर)",
    category: "marriage",
    descriptionEn:
      "A traditional Gandharva Vivah Anushthan conducted for the groom with Vedic rituals and sacred prayers.",
    descriptionHi:
      "वर पक्ष के लिए वैदिक विधि-विधान और पवित्र मंत्रों के साथ संपन्न होने वाला गंधर्व विवाह अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/gandharva-vivah-anushthan-male.jpg",
  },
  {
    id: "21",
    slug: "gandharva-vivah-anushthan-female",
    nameEn: "Gandharva Vivah Anushthan (Female)",
    nameHi: "गंधर्व विवाह अनुष्ठान (वधू)",
    category: "marriage",
    descriptionEn:
      "A traditional Gandharva Vivah Anushthan conducted for the bride with Vedic rituals and sacred prayers.",
    descriptionHi:
      "वधू पक्ष के लिए वैदिक विधि-विधान और पवित्र मंत्रों के साथ संपन्न होने वाला गंधर्व विवाह अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/gandharva-vivah-anushthan-female.jpg",
  },
  {
    id: "22",
    slug: "brahma-vivah",
    nameEn: "Brahma Vivah",
    nameHi: "ब्रह्म विवाह",
    category: "marriage",
    descriptionEn:
      "Traditional Vedic Brahma Vivah ceremony conducted with sacred fire, mantras, and ancestral blessings.",
    descriptionHi:
      "पवित्र अग्नि, वैदिक मंत्रों और पारंपरिक रीति-रिवाजों के साथ संपन्न होने वाला ब्रह्म विवाह संस्कार।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/brahma-vivah.jpg",
  },
  {
    id: "23",
    slug: "ardh-arka-vivah-male",
    nameEn: "Ardh / Arka Vivah (Male)",
    nameHi: "अर्ध / अर्क विवाह (वर)",
    category: "marriage",
    descriptionEn:
      "A traditional Arka Vivah ritual performed for the groom in accordance with Vedic astrological customs.",
    descriptionHi:
      "वैदिक ज्योतिषीय परंपरा के अनुसार वर के लिए संपन्न किया जाने वाला पारंपरिक अर्क विवाह अनुष्ठान।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/ardh-arka-vivah-male.jpg",
    featured: true,
  },
  {
    id: "24",
    slug: "kumbh-vivah-female",
    nameEn: "Kumbh Vivah (Female)",
    nameHi: "कुंभ विवाह (वधू)",
    category: "marriage",
    descriptionEn:
      "A traditional Kumbh Vivah ritual performed for the bride with kalash worship and Vedic chants.",
    descriptionHi:
      "कलश पूजन एवं वैदिक मंत्रोच्चार के साथ वधू के लिए संपन्न किया जाने वाला पारंपरिक कुंभ विवाह अनुष्ठान।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/kumbh-vivah-female.jpg",
  },

  // CATEGORY 4: SHANTI & NIVARAN (25-28)
  {
    id: "25",
    slug: "kaal-sarp-anushthan",
    nameEn: "Kaal Sarp Anushthan",
    nameHi: "काल सर्प अनुष्ठान",
    category: "shanti-nivaran",
    descriptionEn:
      "A traditional Kaal Sarp Shanti Anushthan performed with Rudrabhishek, Nag Puja, and Vedic havan.",
    descriptionHi:
      "रुद्राभिषेक, नाग पूजन एवं वैदिक हवन के साथ संपन्न होने वाला पारंपरिक काल सर्प शांति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/kaal-sarp-anushthan.jpg",
  },
  {
    id: "26",
    slug: "shatru-shaman-prayog",
    nameEn: "Shatru Shaman Prayog",
    nameHi: "शत्रु शमन प्रयोग",
    category: "shanti-nivaran",
    descriptionEn:
      "A traditional Vedic prayog conducted with protective mantras and sacred havan rituals for peace.",
    descriptionHi:
      "शांति एवं सुरक्षा की प्रार्थना हेतु वैदिक मंत्रों और पवित्र हवन के साथ संपन्न होने वाला अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/shatru-shaman-prayog.jpg",
  },
  {
    id: "27",
    slug: "tanav-badha-nivaran-prayog",
    nameEn: "Tanav / Badha Nivaran Prayog",
    nameHi: "तनाव / बाधा निवारण प्रयोग",
    category: "shanti-nivaran",
    descriptionEn:
      "A serene Vedic Shanti ritual performed with calming mantras and havan offerings.",
    descriptionHi:
      "मानसिक शांति एवं सकारात्मकता की प्रार्थना हेतु वैदिक मंत्रों और हवन के साथ संपन्न अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/tanav-badha-nivaran-prayog.jpg",
  },
  {
    id: "28",
    slug: "rog-nivaran-anushthan",
    nameEn: "Rog Nivaran Anushthan",
    nameHi: "रोग निवारण अनुष्ठान",
    category: "shanti-nivaran",
    descriptionEn:
      "A traditional devotional Anushthan with Vedic prayers and havan offerings for peace and strength.",
    descriptionHi:
      "शांति एवं स्वास्थ्य मंगलकामना के लिए वैदिक प्रार्थना और हवन के साथ संपन्न पारंपरिक अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/rog-nivaran-anushthan.jpg",
  },

  // CATEGORY 5: GRAHA & PUJA (29-34)
  {
    id: "29",
    slug: "navagraha-anushthan",
    nameEn: "Navagraha Anushthan",
    nameHi: "नवग्रह अनुष्ठान",
    category: "graha-puja",
    descriptionEn:
      "A complete Navagraha Shanti Anushthan honoring all nine planetary deities with traditional samidha havan.",
    descriptionHi:
      "नवग्रह देवताओं के पूजन एवं पारंपरिक समिधा हवन के साथ संपन्न होने वाला संपूर्ण नवग्रह शांति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/navagraha-anushthan.jpg",
    featured: true,
  },
  {
    id: "30",
    slug: "uccha-graha-shanti-puja",
    nameEn: "Uccha Graha Shanti Puja",
    nameHi: "उच्च ग्रह शांति पूजा",
    category: "graha-puja",
    descriptionEn:
      "A dedicated Graha Shanti Puja performed with Vedic chants and traditional offerings.",
    descriptionHi:
      "वैदिक मंत्रोच्चार एवं पारंपरिक आहुतियों के साथ संपन्न होने वाली विशेष ग्रह शांति पूजा।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/uccha-graha-shanti-puja.jpg",
  },
  {
    id: "31",
    slug: "brihaspati-puja",
    nameEn: "Brihaspati Puja",
    nameHi: "बृहस्पति पूजा",
    category: "graha-puja",
    descriptionEn:
      "Traditional Brihaspati (Guru) Puja performed with yellow offerings, Vedic mantras, and prayers.",
    descriptionHi:
      "पीत पूजन सामग्री, वैदिक मंत्रों एवं प्रार्थनाओं के साथ संपन्न होने वाली पारंपरिक बृहस्पति पूजा।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/brihaspati-puja.jpg",
  },
  {
    id: "32",
    slug: "shani-puja",
    nameEn: "Shani Puja",
    nameHi: "शनि पूजा",
    category: "graha-puja",
    descriptionEn:
      "A traditional Shani Shanti Puja conducted with til oil diya, Vedic mantras, and ceremonial prayers.",
    descriptionHi:
      "तिल के तेल के दीपक, वैदिक मंत्रों और विधिपूर्वक प्रार्थना के साथ संपन्न होने वाली शनि शांति पूजा।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/shani-puja.jpg",
  },
  {
    id: "33",
    slug: "mangal-shanti",
    nameEn: "Mangal Shanti",
    nameHi: "मंगल शांति",
    category: "graha-puja",
    descriptionEn:
      "Traditional Mangal Shanti Puja and havan conducted in accordance with Vedic procedures.",
    descriptionHi:
      "वैदिक विधि-विधान के अनुसार संपन्न होने वाली पारंपरिक मंगल शांति पूजा एवं हवन।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/mangal-shanti.jpg",
  },
  {
    id: "34",
    slug: "ketu-shanti",
    nameEn: "Ketu Shanti",
    nameHi: "केतु शांति",
    category: "graha-puja",
    descriptionEn:
      "A traditional Ketu Shanti ritual performed with Vedic mantras, havan, and ceremonial prayers.",
    descriptionHi:
      "वैदिक मंत्रों, हवन एवं शास्त्रीय प्रार्थना के साथ संपन्न होने वाला पारंपरिक केतु शांति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/ketu-shanti.jpg",
  },

  // CATEGORY 6: VASTU (35-37)
  {
    id: "35",
    slug: "vastu-shanti-prayog",
    nameEn: "Vastu Shanti Prayog",
    nameHi: "वास्तु शांति प्रयोग",
    category: "vastu",
    descriptionEn:
      "A comprehensive Vastu Shanti Prayog conducted for homes and workplaces with kalash puja and havan.",
    descriptionHi:
      "घर एवं कार्यस्थल के लिए कलश पूजन और हवन के साथ संपन्न होने वाला संपूर्ण वास्तु शांति प्रयोग।",
    price: 8000,
    priceType: "fixed",
    image: "/images/services/vastu-shanti-prayog.jpg",
    featured: true,
  },
  {
    id: "36",
    slug: "vastu-bali-prayog",
    nameEn: "Vastu Bali Prayog",
    nameHi: "वास्तु बलि प्रयोग",
    category: "vastu",
    descriptionEn:
      "A traditional Vastu Bali Prayog ritual performed with Vedic mantras for directional harmony.",
    descriptionHi:
      "दिशात्मक संतुलन और शुभता हेतु वैदिक मंत्रों के साथ संपन्न होने वाला पारंपरिक वास्तु बलि प्रयोग।",
    price: 8000,
    priceType: "fixed",
    image: "/images/services/vastu-bali-prayog.jpg",
  },
  {
    id: "37",
    slug: "disha-sthan-bali-prayog",
    nameEn: "Disha / Sthan Bali Prayog",
    nameHi: "दिशा / स्थान बलि प्रयोग",
    category: "vastu",
    descriptionEn:
      "A traditional Disha and Sthan Bali Prayog performed at the premises with Vedic chants and offerings.",
    descriptionHi:
      "परिसर की शुद्धि एवं शुभता हेतु वैदिक मंत्रों और अर्पण के साथ संपन्न होने वाला दिशा / स्थान बलि प्रयोग।",
    price: 5000,
    priceType: "fixed",
    image: "/images/services/disha-sthan-bali-prayog.jpg",
  },

  // CATEGORY 7: OTHER RITUALS (38-42)
  {
    id: "38",
    slug: "bal-baal-anushthan",
    nameEn: "Bal / Baal Anushthan",
    nameHi: "बाल अनुष्ठान",
    category: "other-rituals",
    descriptionEn:
      "A traditional Vedic Anushthan conducted with blessings and sacred prayers for children.",
    descriptionHi:
      "बच्चों के कल्याण और मंगलकामना हेतु वैदिक आशीर्वाद एवं पवित्र प्रार्थनाओं के साथ संपन्न अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/bal-baal-anushthan.jpg",
  },
  {
    id: "39",
    slug: "kaal-anushthan",
    nameEn: "Kaal Anushthan",
    nameHi: "काल अनुष्ठान",
    category: "other-rituals",
    descriptionEn:
      "A traditional Vedic Kaal Anushthan performed with disciplined rituals and havan offerings.",
    descriptionHi:
      "शास्त्रीय विधि एवं हवन आहुतियों के साथ संपन्न होने वाला पारंपरिक वैदिक काल अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/kaal-anushthan.jpg",
  },
  {
    id: "40",
    slug: "vastu-anushthan",
    nameEn: "Vastu Anushthan",
    nameHi: "वास्तु अनुष्ठान",
    category: "other-rituals",
    descriptionEn:
      "A traditional Vastu Anushthan conducted with sacred chants and rituals for residential or commercial spaces.",
    descriptionHi:
      "आवासीय या व्यावसायिक स्थलों के लिए पवित्र मंत्रों एवं विधि-विधान के साथ संपन्न वास्तु अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/vastu-anushthan.jpg",
  },
  {
    id: "41",
    slug: "upay-upchar-anushthan",
    nameEn: "Upay / Upchar Anushthan",
    nameHi: "उपाय / उपचार अनुष्ठान",
    category: "other-rituals",
    descriptionEn:
      "A customized Vedic Anushthan conducted based on individual spiritual consultation and enquiry.",
    descriptionHi:
      "व्यक्तिगत परामर्श एवं आवश्यकता के अनुसार संपन्न किया जाने वाला विशेष वैदिक उपाय अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/upay-upchar-anushthan.jpg",
  },
  {
    id: "42",
    slug: "graha-shanti-anushthan",
    nameEn: "Graha Shanti / Anushthan",
    nameHi: "ग्रह शांति / अनुष्ठान",
    category: "other-rituals",
    descriptionEn:
      "A traditional Graha Shanti Anushthan conducted with Vedic mantras, kalash sthapana, and havan.",
    descriptionHi:
      "कलश स्थापना, वैदिक मंत्रोच्चार एवं हवन के साथ संपन्न होने वाला पारंपरिक ग्रह शांति अनुष्ठान।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/graha-shanti-anushthan.jpg",
  },

  // CATEGORY 8: CONSULTATION (43-45)
  {
    id: "43",
    slug: "astrology-consultation",
    nameEn: "Astrology Consultation",
    nameHi: "ज्योतिष परामर्श",
    category: "consultation",
    descriptionEn:
      "A one-to-one astrology consultation in which your birth chart (Janma Kundli) is studied and discussed according to traditional Jyotish principles.",
    descriptionHi:
      "पारंपरिक ज्योतिष सिद्धांतों के अनुसार आपकी जन्म कुंडली का अध्ययन एवं चर्चा करने वाला व्यक्तिगत ज्योतिष परामर्श।",
    price: 2100,
    priceType: "fixed",
    image: "/images/services/astrology-consultation.jpg",
  },
  {
    id: "44",
    slug: "vastu-consultation",
    nameEn: "Vastu Consultation",
    nameHi: "वास्तु परामर्श",
    category: "consultation",
    descriptionEn:
      "A Vastu consultation for residential or commercial spaces, discussed according to traditional Vastu Shastra principles. Details and fee are shared on WhatsApp.",
    descriptionHi:
      "पारंपरिक वास्तु शास्त्र के सिद्धांतों के अनुसार निवास या व्यावसायिक स्थल के लिए वास्तु परामर्श। विवरण एवं शुल्क WhatsApp पर बताया जाता है।",
    price: null,
    priceType: "whatsapp",
    image: "/images/services/vastu-consultation.jpg",
  },
  {
    id: "45",
    slug: "palmistry-consultation",
    nameEn: "Palmistry",
    nameHi: "हस्तरेखा परामर्श",
    category: "consultation",
    descriptionEn:
      "A palmistry (Hast Rekha) consultation in which the lines and features of the palm are read and discussed as per traditional Samudrik Shastra.",
    descriptionHi:
      "पारंपरिक सामुद्रिक शास्त्र के अनुसार हथेली की रेखाओं एवं चिह्नों का अध्ययन एवं चर्चा करने वाला हस्तरेखा परामर्श।",
    price: 1500,
    priceType: "fixed",
    image: "/images/services/palmistry-consultation.jpg",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getFeaturedServices(): ServiceItem[] {
  return SERVICES.filter((s) => s.featured);
}

export function getRelatedServices(
  service: ServiceItem,
  limit = 3
): ServiceItem[] {
  return SERVICES.filter(
    (s) => s.category === service.category && s.id !== service.id
  ).slice(0, limit);
}
