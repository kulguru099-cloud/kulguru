import { Language } from "@/types";

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    bookNow: string;
    menuOpen: string;
    menuClose: string;
    allServices: string;
  };
  topBar: {
    values: string[];
  };
  hero: {
    badge: string;
    title: string;
    altTitle: string;
    subtitle: string;
    exploreServices: string;
    bookWhatsApp: string;
    prevSlide: string;
    nextSlide: string;
    scrollHint: string;
    carouselLabel: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    learnMore: string;
  };
  categories: {
    heading: string;
    subtitle: string;
    explore: string;
  };
  featured: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewDetails: string;
    enquireWhatsApp: string;
    viewAll: string;
    feeLabel: string;
    prev: string;
    next: string;
    highlights: string[];
  };
  consultation: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    feeLabel: string;
    bookButton: string;
    enquireWhatsApp: string;
    note: string;
  };
  steps: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      step: string;
      title: string;
      desc: string;
    }[];
  };
  why: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    points: {
      title: string;
      desc: string;
    }[];
  };
  whatsappBanner: {
    heading: string;
    description: string;
    button: string;
  };
  contactPreview: {
    eyebrow: string;
    heading: string;
    phoneLabel: string;
    addressLabel: string;
    callNow: string;
    chatWhatsApp: string;
    contactPage: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    contactTitle: string;
    addressTitle: string;
    allServices: string;
    rights: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    showingCount: string;
    servicesWord: string;
    clearFilters: string;
    emptyTitle: string;
    emptyDesc: string;
    viewDetails: string;
    enquireWhatsApp: string;
    bookNow: string;
  };
  serviceDetail: {
    backToServices: string;
    categoryLabel: string;
    priceLabel: string;
    bookService: string;
    enquireWhatsApp: string;
    englishDescLabel: string;
    hindiDescLabel: string;
    enquiryNote: string;
    relatedHeading: string;
  };
  bookingPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    optional: string;
    requiredNote: string;
    submitBtn: string;
    whatsappNote: string;
    redirectNotice: string;
    infoTitle: string;
    infoPoints: string[];
    errors: {
      fullNameRequired: string;
      mobileRequired: string;
      mobileInvalid: string;
      serviceRequired: string;
      pastDate: string;
    };
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    introHeading: string;
    introP1: string;
    introP2: string;
    servicesHeading: string;
    servicesP1: string;
    servicesListTitle: string;
    processHeading: string;
    processSubtitle: string;
    ctaHeading: string;
    ctaDesc: string;
    ctaButton: string;
    exploreButton: string;
    altTitle: string;
    breadcrumbHome: string;
    archCaption: string;
    introEyebrow: string;
    facts: { value: string; label: string }[];
    servicesEyebrow: string;
    servicesCountLabel: string;
    viewCategory: string;
    processEyebrow: string;
    processNote: string;
    ctaEyebrow: string;
    callButton: string;
    bookButton: string;
    addressLabel: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    businessNameLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    callNow: string;
    chatWhatsApp: string;
    bookEnquiry: string;
    locationHeading: string;
    locationDesc: string;
    availabilityNote: string;
  };
  floatingWhatsApp: {
    label: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Havan & Puja",
      contact: "Contact",
      bookNow: "Book Now",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      allServices: "All Services",
    },
    topBar: {
      values: ["Vedic Rituals", "Spiritual Harmony", "Divine Blessings"],
    },
    hero: {
      badge: "Vedic Rituals & Sacred Ceremonies",
      title: "Havan & Puja Services",
      altTitle: "पवित्र हवन एवं पूजा सेवाएँ",
      subtitle:
        "Explore sacred rituals and connect with Kulguru for your booking enquiry.",
      exploreServices: "Explore Services",
      bookWhatsApp: "Book on WhatsApp",
      prevSlide: "Previous image",
      nextSlide: "Next image",
      scrollHint: "Scroll to service categories",
      carouselLabel: "Havan and Puja images",
    },
    intro: {
      eyebrow: "Sacred Traditions",
      heading: "Welcome to Kulguru",
      p1: "Kulguru offers traditional Havan and Puja services conducted with devotion and adherence to Vedic procedures. Whether you are planning a Ganpati Archana, Vastu Shanti, Navagraha Anushthan, or Vivah ritual, you can browse our complete service catalogue in one place.",
      p2: "Select the ritual you wish to enquire about, share your preferred details through our simple booking enquiry form, and connect directly with Kulguru on WhatsApp to discuss arrangements and availability.",
      learnMore: "About Kulguru",
    },
    categories: {
      heading: "Our Service Categories",
      subtitle: "Explore a wide range of Havan and Puja services",
      explore: "Explore",
    },
    featured: {
      eyebrow: "Selected Offerings",
      heading: "Featured Havan & Puja Services",
      subtitle:
        "Discover commonly requested rituals with transparent pricing or direct WhatsApp enquiry.",
      viewDetails: "View Details",
      enquireWhatsApp: "Enquire on WhatsApp",
      viewAll: "View All 45 Services",
      feeLabel: "Dakshina / Fee",
      prev: "Previous services",
      next: "Next services",
      highlights: [
        "Traditional Vedic Rituals",
        "Easy Service Discovery",
        "Direct WhatsApp Communication",
        "Simple Booking Process",
      ],
    },
    consultation: {
      eyebrow: "Personal Guidance",
      heading: "Book your Consultation",
      subtitle:
        "Connect with Kulguru for one-to-one Astrology, Vastu, and Palmistry consultations.",
      feeLabel: "Consultation Fee",
      bookButton: "Book Consultation",
      enquireWhatsApp: "Enquire on WhatsApp",
      note: "Consultation timing and mode are discussed with you on WhatsApp after your enquiry.",
    },
    steps: {
      eyebrow: "Simple Process",
      heading: "How Booking Works",
      subtitle:
        "A straightforward four-step process to submit your ritual enquiry.",
      items: [
        {
          step: "Step 1",
          title: "Choose Your Service",
          desc: "Browse our Havan & Puja catalogue and select the ritual you wish to enquire about.",
        },
        {
          step: "Step 2",
          title: "Fill Your Details",
          desc: "Enter your name, mobile number, and optional preferred date, time, and location.",
        },
        {
          step: "Step 3",
          title: "Continue to WhatsApp",
          desc: "Your enquiry details are formatted cleanly and opened in WhatsApp for you to send.",
        },
        {
          step: "Step 4",
          title: "Discuss and Confirm",
          desc: "Connect directly with Kulguru on WhatsApp to discuss availability and arrangements.",
        },
      ],
    },
    why: {
      eyebrow: "Our Approach",
      heading: "Why Choose Kulguru",
      subtitle:
        "Designed to make discovering and enquiring about traditional Havan and Puja services clear and convenient.",
      points: [
        {
          title: "Wide Range of Services",
          desc: "Explore multiple Havan, Yagya, Archana, and Puja services and consultations across eight categories.",
        },
        {
          title: "Easy Service Discovery",
          desc: "Search by English or Hindi service names and filter by category effortlessly.",
        },
        {
          title: "Direct WhatsApp Communication",
          desc: "Connect directly with Kulguru on WhatsApp without intermediaries.",
        },
        {
          title: "Simple Enquiry Process",
          desc: "A clear booking enquiry form with no complicated checkout or payment steps.",
        },
        {
          title: "Convenient Contact Options",
          desc: "Reach out by phone call, WhatsApp message, or visit our Bhuwana address.",
        },
      ],
    },
    whatsappBanner: {
      heading: "Looking for a Havan or Puja Service?",
      description:
        "Connect directly with Kulguru to discuss your requirements.",
      button: "Chat on WhatsApp",
    },
    contactPreview: {
      eyebrow: "Get In Touch",
      heading: "Contact Kulguru",
      phoneLabel: "Phone / Mobile",
      addressLabel: "Location Address",
      callNow: "Call Now",
      chatWhatsApp: "WhatsApp",
      contactPage: "Full Contact Details",
    },
    footer: {
      description:
        "Kulguru provides traditional Havan, Yagya, and Puja services. Explore our sacred rituals and connect directly on WhatsApp for booking enquiries.",
      quickLinks: "Quick Links",
      contactTitle: "Contact",
      addressTitle: "Address",
      allServices: "All Havan & Puja Services",
      rights: "KULGURU. All rights reserved.",
    },
    servicesPage: {
      eyebrow: "Complete Catalogue",
      title: "Havan & Puja Services",
      subtitle:
        "Explore all 45 Havan, Yagya, Puja and consultation services. Search in English or Hindi, or filter by category.",
      searchPlaceholder: "Search by service name or category (English / हिन्दी)...",
      allCategories: "All Services",
      showingCount: "Showing",
      servicesWord: "services",
      clearFilters: "Clear Filters",
      emptyTitle: "No matching services found",
      emptyDesc:
        "Try clearing your search or selecting a different category to view available services.",
      viewDetails: "View Details",
      enquireWhatsApp: "Enquire on WhatsApp",
      bookNow: "Book Service",
    },
    serviceDetail: {
      backToServices: "Back to All Services",
      categoryLabel: "Category",
      priceLabel: "Service Dakshina / Fee",
      bookService: "Book This Service",
      enquireWhatsApp: "Enquire on WhatsApp",
      englishDescLabel: "Service Overview (English)",
      hindiDescLabel: "सेवा विवरण (हिन्दी)",
      enquiryNote:
        "All bookings are discussed and finalized directly via WhatsApp. No online payment is required here.",
      relatedHeading: "Related Services in This Category",
    },
    bookingPage: {
      eyebrow: "Booking Enquiry",
      title: "Book a Havan, Puja or Consultation",
      subtitle:
        "Fill in your details below to prepare your booking enquiry and continue directly to WhatsApp.",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      mobileLabel: "Mobile Number",
      mobilePlaceholder: "Enter 10-digit mobile number",
      serviceLabel: "Selected Havan / Puja / Consultation",
      servicePlaceholder: "Select a Havan, Puja or Consultation",
      dateLabel: "Preferred Date",
      timeLabel: "Preferred Time",
      locationLabel: "City / Location",
      locationPlaceholder: "e.g., Udaipur, Bhuwana, or your city",
      messageLabel: "Additional Message",
      messagePlaceholder:
        "Any specific ritual details or questions you would like to share...",
      optional: "Optional",
      requiredNote: "Fields marked with * are required.",
      submitBtn: "Continue to WhatsApp",
      whatsappNote:
        "Clicking the button above opens WhatsApp with your pre-filled enquiry message. Press Send in WhatsApp to deliver your enquiry.",
      redirectNotice: "WhatsApp खुलने पर Send दबाकर enquiry भेजें।",
      infoTitle: "Enquiry Information",
      infoPoints: [
        "No online payment is collected on this website.",
        "Booking availability and ritual details are discussed directly on WhatsApp.",
        "You can review or edit your message inside WhatsApp before pressing Send.",
      ],
      errors: {
        fullNameRequired: "Please enter your full name.",
        mobileRequired: "Please enter your mobile number.",
        mobileInvalid:
          "Please enter a valid 10-digit Indian mobile number (or with +91).",
        serviceRequired: "Please select a Havan or Puja service.",
        pastDate: "Preferred date cannot be in the past.",
      },
    },
    aboutPage: {
      eyebrow: "About Us",
      title: "About Kulguru",
      subtitle:
        "Dedicated to providing clear access to traditional Havan, Yagya, and Puja services.",
      introHeading: "Who We Are",
      introP1:
        "Kulguru is a spiritual service provider offering traditional Hindu Havan, Yagya, Archana, and Puja services. Located in Bhuwana, Rajasthan, we aim to make it straightforward for individuals and families to explore traditional Vedic rituals and enquire about bookings.",
      introP2:
        "Our website brings together a catalogue of 42 rituals and 3 consultations across eight categories—ranging from Ganpati Anushthan and Mahalakshmi Yagya to Vivah, Graha Shanti, and Vastu rituals, along with Astrology, Vastu, and Palmistry consultations.",
      servicesHeading: "Havan & Puja Services",
      servicesP1:
        "Every ceremony listed on Kulguru is presented with clear naming and transparent pricing where fixed, or direct WhatsApp consultation for customized rituals.",
      servicesListTitle: "Service Categories We Offer",
      processHeading: "Service Enquiry Process",
      processSubtitle:
        "How you can enquire and connect with Kulguru for your upcoming ritual.",
      ctaHeading: "Ready to Discuss Your Ritual?",
      ctaDesc:
        "Reach out to Kulguru directly on WhatsApp or submit a booking enquiry.",
      ctaButton: "Chat on WhatsApp",
      exploreButton: "Explore Services",
      altTitle: "कुलगुरु के बारे में",
      breadcrumbHome: "Home",
      archCaption: "45 Services · 8 Categories",
      introEyebrow: "Introduction",
      facts: [
        { value: "42", label: "Rituals in our catalogue" },
        { value: "3", label: "Consultations" },
        { value: "8", label: "Service categories" },
      ],
      servicesEyebrow: "What We Offer",
      servicesCountLabel: "services",
      viewCategory: "View services",
      processEyebrow: "How It Works",
      processNote:
        "There is no online payment on this website. A booking is confirmed only after you discuss the details with Kulguru on WhatsApp.",
      ctaEyebrow: "Get in Touch",
      callButton: "Call Now",
      bookButton: "Booking Enquiry Form",
      addressLabel: "Address",
    },
    contactPage: {
      eyebrow: "Contact Us",
      title: "Contact Kulguru",
      subtitle:
        "Connect with us by phone or WhatsApp for Havan and Puja enquiries, or visit our address in Bhuwana, Rajasthan.",
      businessNameLabel: "Business Name",
      phoneLabel: "Mobile / Phone",
      whatsappLabel: "WhatsApp",
      addressLabel: "Full Business Address",
      callNow: "Call Now",
      chatWhatsApp: "Chat on WhatsApp",
      bookEnquiry: "Open Booking Form",
      locationHeading: "Business Location Information",
      locationDesc:
        "Our office is situated at First Floor, Plot No. 5, above Arbuda Electric, behind Celebration Mall, Garh Magri, Pulla Bhuwana, Ratneshwar Colony, Bhuwana, Rajasthan 313001, India.",
      availabilityNote:
        "For prompt responses regarding ritual dates, samagri, and arrangements, we recommend connecting via WhatsApp or calling directly.",
    },
    floatingWhatsApp: {
      label: "Chat on WhatsApp",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "हवन एवं पूजा",
      contact: "संपर्क",
      bookNow: "बुक करें",
      menuOpen: "नेविगेशन मेनू खोलें",
      menuClose: "नेविगेशन मेनू बंद करें",
      allServices: "सभी सेवाएँ",
    },
    topBar: {
      values: ["वैदिक अनुष्ठान", "आध्यात्मिक समरसता", "दिव्य आशीर्वाद"],
    },
    hero: {
      badge: "वैदिक अनुष्ठान एवं पवित्र संस्कार",
      title: "पवित्र हवन एवं पूजा सेवाएँ",
      altTitle: "Havan & Puja Services",
      subtitle:
        "पवित्र धार्मिक अनुष्ठानों की जानकारी प्राप्त करें और अपनी बुकिंग के लिए कुलगुरु से संपर्क करें।",
      exploreServices: "सेवाएँ देखें",
      bookWhatsApp: "WhatsApp पर बुक करें",
      prevSlide: "पिछला चित्र",
      nextSlide: "अगला चित्र",
      scrollHint: "सेवा श्रेणियों तक स्क्रॉल करें",
      carouselLabel: "हवन एवं पूजा चित्र",
    },
    intro: {
      eyebrow: "पावन परंपरा",
      heading: "कुलगुरु में आपका स्वागत है",
      p1: "कुलगुरु वैदिक विधि-विधान एवं श्रद्धा के साथ संपन्न होने वाली पारंपरिक हवन और पूजा सेवाएँ प्रदान करता है। चाहे आप गणपति अर्चना, वास्तु शांति, नवग्रह अनुष्ठान या विवाह संस्कार की योजना बना रहे हों, आप यहाँ हमारी संपूर्ण सेवा सूची देख सकते हैं।",
      p2: "अपनी आवश्यकतानुसार अनुष्ठान चुनें, हमारे सरल बुकिंग पूछताछ फॉर्म में विवरण भरें, और उपलब्धता व व्यवस्था की जानकारी के लिए सीधे WhatsApp पर कुलगुरु से जुड़ें।",
      learnMore: "कुलगुरु के बारे में जानें",
    },
    categories: {
      heading: "हमारी सेवा श्रेणियाँ",
      subtitle: "हवन एवं पूजा सेवाओं की विस्तृत श्रृंखला देखें",
      explore: "देखें",
    },
    featured: {
      eyebrow: "प्रमुख अनुष्ठान",
      heading: "प्रमुख हवन एवं पूजा सेवाएँ",
      subtitle:
        "स्पष्ट मूल्य या सीधी WhatsApp पूछताछ के साथ प्रमुख वैदिक अनुष्ठानों की जानकारी प्राप्त करें।",
      viewDetails: "विवरण देखें",
      enquireWhatsApp: "WhatsApp पर पूछें",
      viewAll: "सभी 45 सेवाएँ देखें",
      feeLabel: "दक्षिणा / शुल्क",
      prev: "पिछली सेवाएँ",
      next: "अगली सेवाएँ",
      highlights: [
        "पारंपरिक वैदिक अनुष्ठान",
        "आसान सेवा खोज",
        "सीधा WhatsApp संवाद",
        "सरल बुकिंग प्रक्रिया",
      ],
    },
    consultation: {
      eyebrow: "व्यक्तिगत मार्गदर्शन",
      heading: "अपना परामर्श बुक करें",
      subtitle:
        "ज्योतिष, वास्तु एवं हस्तरेखा के व्यक्तिगत परामर्श के लिए कुलगुरु से जुड़ें।",
      feeLabel: "परामर्श शुल्क",
      bookButton: "परामर्श बुक करें",
      enquireWhatsApp: "WhatsApp पर पूछें",
      note: "पूछताछ के बाद परामर्श का समय और माध्यम WhatsApp पर आपके साथ तय किया जाता है।",
    },
    steps: {
      eyebrow: "सरल प्रक्रिया",
      heading: "बुकिंग कैसे काम करती है",
      subtitle: "अपनी पूजा या हवन बुकिंग की पूछताछ भेजने के 4 आसान चरण।",
      items: [
        {
          step: "चरण 1",
          title: "अपनी सेवा चुनें",
          desc: "हमारी हवन एवं पूजा सूची देखें और जिस अनुष्ठान के लिए पूछताछ करनी है उसे चुनें।",
        },
        {
          step: "चरण 2",
          title: "अपना विवरण भरें",
          desc: "अपना नाम, मोबाइल नंबर और वैकल्पिक पसंदीदा तिथि, समय व स्थान दर्ज करें।",
        },
        {
          step: "चरण 3",
          title: "WhatsApp पर आगे बढ़ें",
          desc: "आपका विवरण सुव्यवस्थित संदेश के रूप में तैयार होकर WhatsApp में खुलता है।",
        },
        {
          step: "चरण 4",
          title: "चर्चा और पुष्टि करें",
          desc: "उपलब्धता और अनुष्ठान व्यवस्था की पुष्टि के लिए सीधे WhatsApp पर कुलगुरु से बात करें।",
        },
      ],
    },
    why: {
      eyebrow: "हमारी विशेषताएँ",
      heading: "कुलगुरु क्यों चुनें",
      subtitle:
        "पारंपरिक हवन और पूजा सेवाओं की खोज और पूछताछ को सरल एवं स्पष्ट बनाने के लिए समर्पित।",
      points: [
        {
          title: "अनेक हवन एवं पूजा सेवाएँ",
          desc: "आठ श्रेणियों में विभिन्न हवन, यज्ञ, अर्चना, पूजा एवं परामर्श सेवाओं की जानकारी प्राप्त करें।",
        },
        {
          title: "आसान सेवा खोज",
          desc: "अंग्रेज़ी या हिन्दी में सेवा का नाम खोजें और श्रेणी के अनुसार फ़िल्टर करें।",
        },
        {
          title: "सीधा WhatsApp संवाद",
          desc: "बिना किसी मध्यस्थ के सीधे WhatsApp पर कुलगुरु से संपर्क करें।",
        },
        {
          title: "सरल बुकिंग पूछताछ प्रक्रिया",
          desc: "बिना किसी जटिल ऑनलाइन भुगतान या चेकआउट के स्पष्ट पूछताछ फॉर्म।",
        },
        {
          title: "सुविधाजनक संपर्क विकल्प",
          desc: "फ़ोन कॉल, WhatsApp संदेश या भुवाणा स्थित पते के माध्यम से आसानी से संपर्क करें।",
        },
      ],
    },
    whatsappBanner: {
      heading: "क्या आप हवन या पूजा सेवा की तलाश में हैं?",
      description:
        "अपनी आवश्यकताओं पर चर्चा करने के लिए सीधे कुलगुरु से संपर्क करें।",
      button: "WhatsApp पर चैट करें",
    },
    contactPreview: {
      eyebrow: "संपर्क करें",
      heading: "कुलगुरु से संपर्क",
      phoneLabel: "फ़ोन / मोबाइल",
      addressLabel: "पता",
      callNow: "अभी कॉल करें",
      chatWhatsApp: "WhatsApp",
      contactPage: "संपूर्ण संपर्क विवरण",
    },
    footer: {
      description:
        "कुलगुरु पारंपरिक हवन, यज्ञ और पूजा सेवाएँ प्रदान करता है। पवित्र अनुष्ठानों की जानकारी देखें और बुकिंग पूछताछ के लिए सीधे WhatsApp पर जुड़ें।",
      quickLinks: "त्वरित लिंक",
      contactTitle: "संपर्क",
      addressTitle: "पता",
      allServices: "सभी हवन एवं पूजा सेवाएँ",
      rights: "कुलगुरु (KULGURU)। सर्वाधिकार सुरक्षित।",
    },
    servicesPage: {
      eyebrow: "संपूर्ण सेवा सूची",
      title: "हवन एवं पूजा सेवाएँ",
      subtitle:
        "सभी 45 हवन, यज्ञ, पूजा एवं परामर्श सेवाओं को देखें। अंग्रेज़ी या हिन्दी में खोजें या श्रेणी चुनें।",
      searchPlaceholder: "सेवा का नाम या श्रेणी खोजें (हिन्दी / English)...",
      allCategories: "सभी सेवाएँ",
      showingCount: "प्रदर्शित:",
      servicesWord: "सेवाएँ",
      clearFilters: "फ़िल्टर हटाएँ",
      emptyTitle: "कोई मेल खाती सेवा नहीं मिली",
      emptyDesc:
        "उपलब्ध सेवाएँ देखने के लिए कृपया खोज शब्द हटाएँ या कोई अन्य श्रेणी चुनें।",
      viewDetails: "विवरण देखें",
      enquireWhatsApp: "WhatsApp पर पूछें",
      bookNow: "सेवा बुक करें",
    },
    serviceDetail: {
      backToServices: "सभी सेवाओं पर वापस जाएँ",
      categoryLabel: "श्रेणी",
      priceLabel: "सेवा दक्षिणा / शुल्क",
      bookService: "यह सेवा बुक करें",
      enquireWhatsApp: "WhatsApp पर पूछें",
      englishDescLabel: "सेवा विवरण (English)",
      hindiDescLabel: "सेवा विवरण (हिन्दी)",
      enquiryNote:
        "सभी बुकिंग पर चर्चा और अंतिम निर्णय सीधे WhatsApp के माध्यम से किया जाता है। यहाँ कोई ऑनलाइन भुगतान नहीं है।",
      relatedHeading: "इस श्रेणी की संबंधित सेवाएँ",
    },
    bookingPage: {
      eyebrow: "बुकिंग पूछताछ",
      title: "हवन, पूजा या परामर्श बुक करें",
      subtitle:
        "अपनी बुकिंग पूछताछ तैयार करने और सीधे WhatsApp पर जाने के लिए नीचे अपना विवरण भरें।",
      fullNameLabel: "पूरा नाम",
      fullNamePlaceholder: "अपना पूरा नाम दर्ज करें",
      mobileLabel: "मोबाइल नंबर",
      mobilePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
      serviceLabel: "चयनित हवन / पूजा / परामर्श",
      servicePlaceholder: "हवन, पूजा या परामर्श चुनें",
      dateLabel: "पसंदीदा तिथि",
      timeLabel: "पसंदीदा समय",
      locationLabel: "शहर / स्थान",
      locationPlaceholder: "जैसे: उदयपुर, भुवाणा, या आपका शहर",
      messageLabel: "अतिरिक्त संदेश",
      messagePlaceholder:
        "अनुष्ठान से संबंधित कोई विशेष जानकारी या प्रश्न साझा करें...",
      optional: "वैकल्पिक",
      requiredNote: "* चिह्नित फ़ील्ड अनिवार्य हैं।",
      submitBtn: "WhatsApp पर आगे बढ़ें",
      whatsappNote:
        "ऊपर दिए बटन पर क्लिक करने से आपका भरा हुआ संदेश WhatsApp में खुल जाएगा। अपनी पूछताछ भेजने के लिए WhatsApp में Send दबाएँ।",
      redirectNotice: "WhatsApp खुलने पर Send दबाकर enquiry भेजें।",
      infoTitle: "पूछताछ संबंधी जानकारी",
      infoPoints: [
        "इस वेबसाइट पर कोई ऑनलाइन भुगतान नहीं लिया जाता है।",
        "बुकिंग की उपलब्धता और अनुष्ठान विवरण पर सीधे WhatsApp पर चर्चा की जाती है।",
        "Send दबाने से पहले आप WhatsApp में अपना संदेश देख और बदल सकते हैं।",
      ],
      errors: {
        fullNameRequired: "कृपया अपना पूरा नाम दर्ज करें।",
        mobileRequired: "कृपया अपना मोबाइल नंबर दर्ज करें।",
        mobileInvalid:
          "कृपया एक मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
        serviceRequired: "कृपया एक हवन या पूजा सेवा चुनें।",
        pastDate: "पसंदीदा तिथि आज से पहले की नहीं हो सकती।",
      },
    },
    aboutPage: {
      eyebrow: "हमारे बारे में",
      title: "कुलगुरु के बारे में",
      subtitle:
        "पारंपरिक हवन, यज्ञ और पूजा सेवाओं की स्पष्ट जानकारी प्रदान करने के लिए समर्पित।",
      introHeading: "हमारा परिचय",
      introP1:
        "कुलगुरु पारंपरिक हिंदू हवन, यज्ञ, अर्चना और पूजा सेवाएँ प्रदान करने वाला एक आध्यात्मिक सेवा प्रदाता है। भुवाणा, राजस्थान में स्थित, हमारा उद्देश्य व्यक्तियों और परिवारों के लिए पारंपरिक वैदिक अनुष्ठानों की जानकारी प्राप्त करना और बुकिंग के लिए संपर्क करना सरल बनाना है।",
      introP2:
        "हमारी वेबसाइट आठ श्रेणियों में 42 अनुष्ठानों और 3 परामर्श सेवाओं की सूची प्रस्तुत करती है—जिसमें गणपति अनुष्ठान और महालक्ष्मी यज्ञ से लेकर विवाह, ग्रह शांति और वास्तु अनुष्ठान, तथा ज्योतिष, वास्तु एवं हस्तरेखा परामर्श शामिल हैं।",
      servicesHeading: "हवन एवं पूजा सेवाएँ",
      servicesP1:
        "कुलगुरु पर सूचीबद्ध प्रत्येक अनुष्ठान स्पष्ट नाम और पारदर्शी शुल्क (जहाँ निर्धारित है) या विशेष अनुष्ठानों के लिए सीधे WhatsApp परामर्श के साथ उपलब्ध है।",
      servicesListTitle: "हमारी सेवा श्रेणियाँ",
      processHeading: "सेवा पूछताछ प्रक्रिया",
      processSubtitle:
        "आप अपने आगामी अनुष्ठान के लिए कुलगुरु से कैसे पूछताछ और संपर्क कर सकते हैं।",
      ctaHeading: "अपने अनुष्ठान के बारे में चर्चा करने के लिए तैयार हैं?",
      ctaDesc:
        "सीधे WhatsApp पर कुलगुरु से संपर्क करें या बुकिंग पूछताछ फॉर्म भरें।",
      ctaButton: "WhatsApp पर चैट करें",
      exploreButton: "सेवाएँ देखें",
      altTitle: "About Kulguru",
      breadcrumbHome: "होम",
      archCaption: "45 सेवाएँ · 8 श्रेणियाँ",
      introEyebrow: "परिचय",
      facts: [
        { value: "42", label: "सूचीबद्ध अनुष्ठान" },
        { value: "3", label: "परामर्श सेवाएँ" },
        { value: "8", label: "सेवा श्रेणियाँ" },
      ],
      servicesEyebrow: "हमारी सेवाएँ",
      servicesCountLabel: "सेवाएँ",
      viewCategory: "सेवाएँ देखें",
      processEyebrow: "प्रक्रिया",
      processNote:
        "इस वेबसाइट पर कोई ऑनलाइन भुगतान नहीं है। बुकिंग की पुष्टि WhatsApp पर कुलगुरु से विवरण पर चर्चा के बाद ही होती है।",
      ctaEyebrow: "संपर्क करें",
      callButton: "कॉल करें",
      bookButton: "बुकिंग पूछताछ फॉर्म",
      addressLabel: "पता",
    },
    contactPage: {
      eyebrow: "संपर्क करें",
      title: "कुलगुरु से संपर्क करें",
      subtitle:
        "हवन और पूजा पूछताछ के लिए फ़ोन या WhatsApp द्वारा जुड़ें, या भुवाणा, राजस्थान स्थित हमारे पते पर पधारें।",
      businessNameLabel: "व्यापार का नाम",
      phoneLabel: "मोबाइल / फ़ोन",
      whatsappLabel: "WhatsApp",
      addressLabel: "पूर्ण पता",
      callNow: "अभी कॉल करें",
      chatWhatsApp: "WhatsApp पर चैट करें",
      bookEnquiry: "बुकिंग फॉर्म खोलें",
      locationHeading: "स्थान संबंधी जानकारी",
      locationDesc:
        "हमारा पता: प्रथम तल, प्लॉट नं. 5, अर्बुदा इलेक्ट्रिक के ऊपर, सेलिब्रेशन मॉल के पीछे, गढ़ मगरी, पुल्ला भुवाणा, रत्नेश्वर कॉलोनी, भुवाणा, राजस्थान 313001, भारत।",
      availabilityNote:
        "अनुष्ठान की तिथि, सामग्री और व्यवस्था की त्वरित जानकारी के लिए कृपया WhatsApp या फ़ोन कॉल द्वारा संपर्क करें।",
    },
    floatingWhatsApp: {
      label: "WhatsApp पर चैट करें",
    },
  },
};
