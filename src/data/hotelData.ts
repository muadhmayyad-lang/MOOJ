export type Language = 'ar' | 'en';

export interface RoomItem {
  id: string;
  apartmentNumber: number;
  name: { ar: string; en: string };
  meta: { ar: string; en: string };
  description: { ar: string; en: string };
  amenities: { ar: string[]; en: string[] };
  maxGuests: number;
  areaSqm: number;
  pricePerNight: number;
  image: string;
  images: string[];
  imageAlt: { ar: string; en: string };
}

export interface FacilityItem {
  number: string;
  title: { ar: string; en: string };
  metric: { ar: string; en: string };
  description: { ar: string; en: string };
}

export interface ReviewItem {
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  stayContext: { ar: string; en: string };
  quote: { ar: string; en: string };
}

export const LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.05_PM__3__8c2f010e.jpeg';

export const BUILDING_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.58.16_AM_d1bf037e.jpeg';

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/mq1PWZFYHmTTfzZY8';

export const HOTEL_COORDS = {
  lat: 26.4418368,
  lng: 50.0593198,
};

export const WHATSAPP_NUMBER = '966138004420';

export function getWhatsAppUrl(lang: Language, customMessage?: string): string {
  const defaultMsg =
    lang === 'ar'
      ? 'السلام عليكم، أرغب بالاستفسار عن الحجز في موج للشقق الفندقية بالدمام.'
      : 'Hello, I would like to inquire about a reservation at MOOJ Hotel Apartments in Dammam.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const APARTMENT_PHOTOS: string[] = [
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.05_PM__2__7869b7ac.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.05_PM_0db8f079.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.04_PM__1__5c708746.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.04_PM_7facb3ff.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_1.53.05_PM__1__7ed20c64.jpeg',
];

export const HOTEL_IMAGES = {
  hero: BUILDING_IMAGE_PATH,
  royalSuite: APARTMENT_PHOTOS[0],
  deluxeRoom: APARTMENT_PHOTOS[3],
  diningSpa: '/src/assets/images/hotel_dining_spa_1796498092436.jpg',
  exteriorAlt: '/src/assets/images/hotel_hero_exterior_1796498090510.jpg',
};

const APARTMENT_SPECS: Array<{
  num: number;
  areaSqm: number;
  maxGuests: number;
  pricePerNight: number;
  arLayout: string;
  enLayout: string;
  arDesc: string;
  enDesc: string;
}> = [
  {
    num: 1,
    areaSqm: 65,
    maxGuests: 2,
    pricePerNight: 480,
    arLayout: 'غرفة نوم وصالة',
    enLayout: '1 Bedroom & Living Room',
    arDesc: 'شقة فندقية مرتبة وهادئة تضم غرفة نوم رئيسية وصالة جلوس مستقلة ومطبخاً تحضيرياً متكاملاً.',
    enDesc: 'Well-organized serviced apartment featuring a master bedroom, private lounge, and kitchenette.',
  },
  {
    num: 2,
    areaSqm: 70,
    maxGuests: 3,
    pricePerNight: 520,
    arLayout: 'غرفة نوم وصالة',
    enLayout: '1 Bedroom & Living Room',
    arDesc: 'شقة عملية بإضاءة طبيعية هادئة، مناسبة لإقامة الضيوف والأعمال مع صالة معيشة مريحة.',
    enDesc: 'Bright apartment with natural daylight, suited for solo or business stays with a cozy lounge.',
  },
  {
    num: 3,
    areaSqm: 75,
    maxGuests: 3,
    pricePerNight: 550,
    arLayout: 'غرفة نوم وصالة',
    enLayout: '1 Bedroom & Living Room',
    arDesc: 'شقة فندقية واسعة بتأثيث متكامل وخصوصية تامة قريبة من أهم محاور مدينة الدمام.',
    enDesc: 'Spacious furnished apartment offering quiet privacy close to key roads in Dammam.',
  },
  {
    num: 4,
    areaSqm: 85,
    maxGuests: 4,
    pricePerNight: 620,
    arLayout: 'غرفتا نوم وصالة',
    enLayout: '2 Bedrooms & Living Room',
    arDesc: 'شقة عائلية رحبة تضم غرفتي نوم وصالة جلوس ومطبخاً مجهزاً للإقامات القصيرة والطويلة.',
    enDesc: 'Generous family apartment with two bedrooms, sitting lounge, and equipped kitchen.',
  },
  {
    num: 5,
    areaSqm: 85,
    maxGuests: 4,
    pricePerNight: 620,
    arLayout: 'غرفتا نوم وصالة',
    enLayout: '2 Bedrooms & Living Room',
    arDesc: 'شقة مرتبة ومجهزة بالكامل توفر راحة وخصوصية عالية للعائلات وزوار المنطقة الشرقية.',
    enDesc: 'Fully equipped apartment designed for families seeking comfort and privacy in Dammam.',
  },
  {
    num: 6,
    areaSqm: 68,
    maxGuests: 2,
    pricePerNight: 490,
    arLayout: 'غرفة نوم وصالة',
    enLayout: '1 Bedroom & Living Room',
    arDesc: 'شقة هادئة بعزل صوتي مريح وتوزيع أنيق للمساحات مع ركن تسريحة ومكتب عملي.',
    enDesc: 'Quiet, sound-insulated apartment with a neat layout, vanity desk, and lounge.',
  },
  {
    num: 7,
    areaSqm: 90,
    maxGuests: 4,
    pricePerNight: 650,
    arLayout: 'غرفتا نوم وصالة',
    enLayout: '2 Bedrooms & Living Room',
    arDesc: 'شقة فندقية بمساحة رحبة وتصميم مريح يجمع بين الهدوء وتكامل الخدمات اليومية.',
    enDesc: 'Roomy serviced apartment combining residential calm with complete daily conveniences.',
  },
  {
    num: 8,
    areaSqm: 95,
    maxGuests: 5,
    pricePerNight: 690,
    arLayout: 'غرفتا نوم وصالة واسعة',
    enLayout: '2 Bedrooms & Wide Lounge',
    arDesc: 'شقة مناسبة للعائلات مع صالة جلوس رحبة وغرفتي نوم مجهزتين بجميع المستلزمات.',
    enDesc: 'Ideal family apartment offering a wide living room and two fully appointed bedrooms.',
  },
  {
    num: 9,
    areaSqm: 72,
    maxGuests: 3,
    pricePerNight: 530,
    arLayout: 'غرفة نوم وصالة',
    enLayout: '1 Bedroom & Living Room',
    arDesc: 'شقة منظمة بتجهيز فندقي متكامل وموقف سيارات مغطى خاص لراحة النزلاء.',
    enDesc: 'Orderly serviced apartment with full amenities and complimentary covered parking.',
  },
  {
    num: 10,
    areaSqm: 105,
    maxGuests: 6,
    pricePerNight: 750,
    arLayout: 'غرفتا نوم وصالة كبيرة',
    enLayout: '2 Bedrooms & Grand Lounge',
    arDesc: 'أكبر شقق موج الفندقية بمساحة 105 م² توفر خصوصية كاملة وراحة متكاملة للعائلات.',
    enDesc: 'Our largest 105 sqm apartment providing complete privacy and family comfort.',
  },
];

export const ROOMS: RoomItem[] = APARTMENT_SPECS.map((spec) => ({
  id: `apartment-${spec.num}`,
  apartmentNumber: spec.num,
  name: {
    ar: `شقة ${spec.num}`,
    en: `Apartment ${spec.num}`,
  },
  meta: {
    ar: `${spec.areaSqm} م² · ${spec.arLayout} · حتى ${spec.maxGuests} ضيوف`,
    en: `${spec.areaSqm} sqm · ${spec.enLayout} · Up to ${spec.maxGuests} Guests`,
  },
  description: {
    ar: spec.arDesc,
    en: spec.enDesc,
  },
  amenities: {
    ar: [
      'صالة جلوس مستقلة بتأثيث مريح',
      'مطبخ تحضيري مجهز بالكامل',
      'إنترنت فائق السرعة وتكييف مركزي',
      'موقف سيارات خاص مغطى وخدمة استقبال 24/7',
    ],
    en: [
      'Separate furnished sitting lounge',
      'Fully equipped kitchenette',
      'High-speed Wi-Fi and climate control',
      'Private covered parking & 24/7 reception',
    ],
  },
  maxGuests: spec.maxGuests,
  areaSqm: spec.areaSqm,
  pricePerNight: spec.pricePerNight,
  image: APARTMENT_PHOTOS[0],
  images: APARTMENT_PHOTOS,
  imageAlt: {
    ar: `شقة ${spec.num} في موج للشقق الفندقية بالدمام`,
    en: `Apartment ${spec.num} at MOOJ Hotel Apartments Dammam`,
  },
}));

export const FACILITIES: FacilityItem[] = [
  {
    number: '01',
    title: {
      ar: 'المسبح الداخلي والنادي الصحي',
      en: 'Heated Indoor Pool & Fitness Club',
    },
    metric: {
      ar: 'مُدفأ طوال العام · دخول خاص للنزلاء',
      en: 'Climate-Controlled · Residents-Only Access',
    },
    description: {
      ar: 'مسبح داخلي هادئ بدرجة حرارة معتدلة طوال العام مع صالة لياقة بدنية مجهزة بأحدث الأجهزة لضمان روتينك اليومي بأعلى راحة.',
      en: 'A serene temperature-controlled indoor pool paired with a modern fitness studio engineered for year-round wellness away from city noise.',
    },
  },
  {
    number: '02',
    title: {
      ar: 'مطعم ولاونج موج',
      en: 'MOOJ Dining & Coffee Lounge',
    },
    metric: {
      ar: 'يومياً 6:30 صباحاً – 11:30 مساءً',
      en: 'Daily 6:30 AM – 11:30 PM',
    },
    description: {
      ar: 'إفطار صباحي طازج وقهوة مختصة وأطباق سعودية وعالمية منتقاة في أجواء هادئة مناسبة للعائلات وضيوف الأعمال في الدمام.',
      en: 'Fresh morning breakfast spreads, specialty coffee, and curated Saudi and international dishes served in a calm urban setting.',
    },
  },
  {
    number: '03',
    title: {
      ar: 'مركز السبا والاستشفاء',
      en: 'MOOJ Wellness & Spa Suites',
    },
    metric: {
      ar: 'أجنحة علاجية خاصة · ساونا وبخار',
      en: 'Private Treatment Suites · Sauna & Steam',
    },
    description: {
      ar: 'جلسات تدليك واسترخاء وحمام بخار وساونا مصممة لتجديد النشاط بعد رحلات السفر واجتماعات العمل الطويلة.',
      en: 'Restorative massage therapies, steam rooms, and private sauna suites designed for deep recovery after travel or business meetings.',
    },
  },
  {
    number: '04',
    title: {
      ar: 'قاعات الأعمال والاجتماعات',
      en: 'Executive Business & Meeting Suites',
    },
    metric: {
      ar: 'تجهيز سمعي بصري كامل · ضيافة خاصة',
      en: 'Full AV Suite · Private Catering',
    },
    description: {
      ar: 'قاعات اجتماعات هادئة مجهزة بشاشات العرض والإنترنت فائق السرعة لاستضافة اجتماعات الشركات وورش العمل في قلب الدمام.',
      en: 'Quiet executive boardrooms equipped with presentation screens, fiber connectivity, and bespoke coffee breaks in central Dammam.',
    },
  },
];

export const PROOF_METRICS = [
  {
    value: '98%',
    label: { ar: 'نسبة رضا النزلاء في 2026', en: 'Guest Satisfaction in 2026' },
  },
  {
    value: '4.9 / 5',
    label: { ar: 'تقييم الهدوء والنظافة', en: 'Cleanliness & Serenity Score' },
  },
  {
    value: '24/7',
    label: { ar: 'خدمة استقبال وكونسيرج', en: '24/7 Reception & Concierge' },
  },
  {
    value: '25 د',
    label: { ar: 'من مطار الملك فهد الدولي', en: 'From King Fahd Airport (DMM)' },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    name: { ar: 'فيصل العتيبي', en: 'Faisal Al-Otaibi' },
    role: { ar: 'مدير تنفيذي — الرياض', en: 'Managing Director — Riyadh' },
    stayContext: { ar: 'أقام 4 ليالٍ في الجناح الملكي', en: '4-Night Stay in Royal Suite' },
    quote: {
      ar: 'الانتقال من اجتماعات العمل في الدمام إلى هدوء الجناح الملكي كان فارقاً حقيقياً. النظافة الدقيقة وسرعة استجابة الاستقبال تجعل موج خيارنا الأول في كل زيارة للمنطقة الشرقية.',
      en: 'Stepping from business meetings in Dammam into the quiet Royal Suite made all the difference. Housekeeping precision and reception speed set MOOJ apart.',
    },
  },
  {
    name: { ar: 'نورة المنصور', en: 'Noura Al-Mansour' },
    role: { ar: 'مهندسة معمارية — جدة', en: 'Principal Architect — Jeddah' },
    stayContext: { ar: 'أقامت 3 ليالٍ في الشقة العائلية', en: '3-Night Stay in Family Apartment' },
    quote: {
      ar: 'تصميم المبنى العصري وتناسق الأبيض النقي مع درجات الأزرق الملكي في الشقق يبعث على الراحة منذ لحظة الوصول. الخصوصية والهدوء للعائلة لا تُضاهى.',
      en: 'The modern building architecture and calm interplay of crisp white stone and royal blue interiors feel welcoming from arrival. Privacy for families is unmatched.',
    },
  },
  {
    name: { ar: 'خالد السويدي', en: 'Khalid Al-Suwaidi' },
    role: { ar: 'مستشار استثماري — دبي', en: 'Investment Advisor — Dubai' },
    stayContext: { ar: 'أقام ليلتين في استوديو ديلوكس', en: '2-Night Stay in Deluxe Studio' },
    quote: {
      ar: 'حجزت عبر الموقع مباشرة ووصلت من مطار الملك فهد في وقت قياسي. هدوء الغرفة وجودة القهوة والإفطار في مطعم موج فاقوا كل التوقعات.',
      en: 'Direct booking took less than two minutes and arrival from King Fahd Airport was seamless. Room quietness and breakfast at MOOJ exceeded expectations.',
    },
  },
];

export const COPY = {
  ar: {
    brandName: 'MOOJ',
    langLabel: 'العربية',
    nav: {
      home: 'الرئيسية',
      rooms: 'الشقق',
      gallery: 'المعرض',
      location: 'موقعنا',
      about: 'عنا',
      contact: 'تواصل معنا',
    },
    bookNow: 'احجز الآن',
    whatsappCta: 'تواصل واتساب',
    whatsappShort: 'واتساب',
    heroKicker: 'موج للشقق الفندقية · الدمام، المملكة العربية السعودية',
    heroTitle: 'إقامة فندقية في الدمام تُجسّد هدوء الضيافة وفخامة التفاصيل',
    heroSubtitle:
      'شقق فندقية فاخرة في قلب الدمام بأثاث وديكور انيق، مع خصوصية متكاملة وخدمة استقبال على مدار الساعة.',
    heroPrimaryCta: 'استكشف الشقق',
    heroSecondaryCta: 'تواصل واتساب',
    searchBar: {
      checkIn: 'تاريخ الوصول',
      checkOut: 'تاريخ المغادرة',
      guests: 'عدد الضيوف',
      guestSingular: 'ضيف',
      guestPlural: 'ضيوف',
      checkAvailability: 'تحقق من التوافر',
      nightsSummary: (nights: number) =>
        `عرض الأسعار لإقامة ${nights} ${nights === 1 ? 'ليلة' : nights === 2 ? 'ليلتين' : nights <= 10 ? 'ليالٍ' : 'ليلة'}`,
    },
    roomsSection: {
      kicker: 'شقق موج · الدمام',
      title: 'شقق موج الفندقية',
      subtitle:
        'شقق فندقية راقية ذات ديكور حديث وأنيق، اختر الشقة المناسبة واستعرض صورها وتفاصيلها.',
      perNight: 'ر.س / ليلة',
      bookRoom: 'التفاصيل والحجز',
      noRoomsForGuests:
        'لا توجد شقق تتسع لهذا العدد من الضيوف حالياً. يمكنك عرض جميع الشقق من 1 إلى 10.',
      resetFilter: 'عرض جميع الشقق (1–10)',
    },
    facilitiesSection: {
      kicker: 'تجربة الضيافة المتكاملة',
      title: 'مرافق صُممت لراحتك في قلب الدمام',
      subtitle:
        'من المسبح الداخلي المُدفأ وجلسات السبا الاستشفائية إلى لاونج القهوة المختصة وقاعات الأعمال، كل تفصيل يخدم إقامتك.',
      featuredTitle: 'لاونج موج والمسبح الداخلي',
      featuredText: 'أجواء هادئة للاسترخاء مع ضيافة يومية محضّرة بعناية لضيوف الدمام.',
    },
    aboutSection: {
      kicker: 'عنا · موج للشقق الفندقية',
      title: 'عن موج',
      introPrimary:
        'تقع شقق موج الفندقية في مدينة الدمام، وتوفر شققاً فندقية للإقامة، مع خيارات تناسب احتياجات الزوار سواء كانت إقامتهم قصيرة أو لفترة أطول.',
      comfortHeading: 'راحتك في قلب الدمام',
      introSecondary:
        'نهتم بتوفير مكان مرتب ومريح، وتسهيل إجراءات الحجز والإقامة، مع الحرص على أن يجد ضيوفنا ما يحتاجونه خلال فترة وجودهم لدينا.',
      whyKicker: 'مميزات الإقامة في موج',
      whyTitle: 'لماذا تختار موج؟',
      reasons: [
        {
          num: '01',
          title: 'موقع مميز',
          desc: 'شقق فندقية في مدينة الدمام، تسهّل الوصول إلى وجهتك.',
        },
        {
          num: '02',
          title: 'خيارات إقامة متنوعة',
          desc: 'خيارات متعددة تناسب احتياجات الزوار ومدد إقامتهم.',
        },
        {
          num: '03',
          title: 'سهولة الحجز',
          desc: 'إمكانية التواصل معنا والاستفسار عن خيارات الإقامة والحجز.',
        },
        {
          num: '04',
          title: 'الراحة والخصوصية',
          desc: 'نوفر بيئة مناسبة لمن يبحث عن إقامة مريحة وخصوصية أكبر.',
        },
        {
          num: '05',
          title: 'اهتمام بالتفاصيل',
          desc: 'نحرص على أن تكون تجربة الإقامة منظمة ومريحة منذ بداية الحجز وحتى المغادرة.',
        },
      ],
    },
    locationSection: {
      kicker: 'موقعنا · خرائط جوجل',
      title: 'موج للشقق المخدومة — الدمام',
      subtitle: 'المملكة العربية السعودية · المنطقة الشرقية',
      highlights: [
        {
          label: 'المطار',
          value: '25 دقيقة من مطار الملك فهد الدولي',
        },
        {
          label: 'المواقف',
          value: 'مواقف سيارات خاصة ومغطاة مجاناً للنزلاء',
        },
        {
          label: 'الوصول',
          value: 'استقبال ومساعدة للوصول على مدار الساعة 24/7',
        },
      ],
      bookCta: 'احجز إقامتك الآن',
      mapsCta: 'افتح الموقع في خرائط جوجل',
      mapCardTitle: 'موج للشقق المخدومة — الدمام',
      mapCardSubtitle: 'المملكة العربية السعودية · المنطقة الشرقية',
      directionsCta: 'الاتجاهات عبر Google Maps',
      infoWindowDesc: 'موج للشقق المخدومة — الدمام، المملكة العربية السعودية',
    },
    reviewsSection: {
      title: 'ثقة ضيوفنا في كل إقامة',
      subtitle: 'أرقام وتجارب موثقة من نزلاء اختاروا موج للشقق الفندقية بالدمام لإقاماتهم العائلية ورحلات الأعمال.',
    },
    contactSection: {
      title: 'خدمة العملاء والحجوزات المباشرة',
      subtitle:
        'فريق خدمة العملاء في موج للشقق المخدومة جاهز للرد على استفساراتكم وتنسيق حجوزاتكم بالدمام على مدار الساعة عبر الهاتف أو البريد الإلكتروني أو واتساب.',
      phoneLabel: 'الهاتف المباشر (24/7)',
      phoneValue: '+966 13 800 4420',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'reservations@mooj-hotel.com',
      hoursLabel: 'مواعيد تسجيل الوصول والمغادرة',
      hoursValue: 'الوصول 3:00 عصراً · المغادرة 12:00 ظهراً',
      whatsappBoxLabel: 'تواصل فوري عبر واتساب (24/7)',
      cardTitle: 'تواصل مباشر مع فريق خدمة العملاء',
      cardSubtitle: 'رد سريع على مدار الساعة لاستفسارات الإقامة والحجوزات في الدمام',
      bookCta: 'احجز إقامتك الآن',
    },
    bookSection: {
      kicker: 'الحجز المباشر · موج للشقق الفندقية',
      title: 'احجز شقق موج الفاخرة',
      subtitle: 'اختر الشقق والتواريخ المناسبة لإقامتك وأكمل الدفع بخطوات واضحة وسريعة في قلب الدمام.',
      steps: [
        'تفاصيل الشقق',
        'التقويم والتواريخ',
        'الدفع والتأكيد',
      ],
      checkInLabel: 'وقت الدخول (الوصول)',
      checkInValue: '4:00 عصراً (16:00)',
      checkOutLabel: 'وقت الخروج (المغادرة)',
      checkOutValue: '1:00 ظهراً (13:00)',
      apartmentCountLabel: 'عدد الشقق المطلوبة',
      apartmentSlotsTitle: 'اختيار أرقام الشقق',
      backBtn: 'رجوع',
      confirmBtn: 'موافق',
      totalLabel: 'إجمالي الشقق المختارة',
      payNowBtn: 'ادفع الآن',
      viaAlRajhi: 'عبر الراجحي',
      payingText: 'جاري تأكيد الدفع عبر مصرف الراجحي...',
      successTitle: 'تم الحجز بنجاح',
      successSubtitle: 'تم تأكيد حجزك في موج للشقق الفندقية بالدمام وتحديث تقويم التوفر.',
      newBookingBtn: 'حجز جديد',
      goHomeBtn: 'العودة للرئيسية',
    },
    footer: {
      tagline: 'موج للشقق الفندقية — ضيافة فاخرة في قلب الدمام بالأزرق الملكي والأبيض النقي.',
      rights: '© 2026 موج للشقق الفندقية (MOOJ) — الدمام، السعودية. جميع الحقوق محفوظة.',
      switchLang: 'English',
    },
  },
  en: {
    brandName: 'MOOJ',
    langLabel: 'English',
    nav: {
      home: 'Home',
      rooms: 'Apartments',
      gallery: 'Gallery',
      location: 'Location',
      about: 'About Us',
      contact: 'Contact Us',
    },
    bookNow: 'Book Stay',
    whatsappCta: 'WhatsApp Us',
    whatsappShort: 'WhatsApp',
    heroKicker: 'MOOJ Hotel Apartments · Dammam, Saudi Arabia',
    heroTitle: 'Refined Hotel Living in Dammam Shaped by Comfort and Hospitality',
    heroSubtitle:
      'Luxury serviced hotel apartments in central Dammam with elegant furnishings and decor, complete privacy, and 24-hour reception.',
    heroPrimaryCta: 'Explore Apartments',
    heroSecondaryCta: 'WhatsApp Us',
    searchBar: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      guests: 'Guests',
      guestSingular: 'Guest',
      guestPlural: 'Guests',
      checkAvailability: 'Check Availability',
      nightsSummary: (nights: number) =>
        `Showing rates for ${nights} ${nights === 1 ? 'night' : 'nights'}`,
    },
    roomsSection: {
      kicker: 'MOOJ Apartments · Dammam',
      title: 'MOOJ Hotel Apartments',
      subtitle:
        'Refined hotel apartments with modern, elegant interiors. Select your apartment to explore photos and details.',
      perNight: 'SAR / night',
      bookRoom: 'Details & Reserve',
      noRoomsForGuests:
        'No apartments match the selected guest count. Reset to view all 10 apartments.',
      resetFilter: 'Show All Apartments (1–10)',
    },
    facilitiesSection: {
      kicker: 'Hospitality Amenities',
      title: 'Spaces Crafted for Your Stay in Dammam',
      subtitle:
        'From our heated indoor pool and wellness spa suites to specialty coffee dining and executive boardrooms, every detail supports your comfort.',
      featuredTitle: 'MOOJ Lounge & Indoor Pool',
      featuredText: 'Calm urban sanctuary with curated daily dining for Dammam guests.',
    },
    aboutSection: {
      kicker: 'About Us · MOOJ Hotel Apartments',
      title: 'About MOOJ',
      introPrimary:
        'Located in Dammam, MOOJ Hotel Apartments offers serviced hotel apartments for your stay, with flexible options tailored to both short visits and extended stays.',
      comfortHeading: 'Your Comfort in Dammam',
      introSecondary:
        'We focus on providing an orderly and comfortable space, simplifying booking and stay procedures, and ensuring our guests have everything they need throughout their time with us.',
      whyKicker: 'Stay Highlights at MOOJ',
      whyTitle: 'Why Choose MOOJ?',
      reasons: [
        {
          num: '01',
          title: 'Prime Location',
          desc: 'Serviced hotel apartments in Dammam that make reaching your destination effortless.',
        },
        {
          num: '02',
          title: 'Diverse Stay Options',
          desc: 'Multiple apartment choices tailored to different guest needs and lengths of stay.',
        },
        {
          num: '03',
          title: 'Easy Booking',
          desc: 'Direct communication to inquire about available apartments and reserve with ease.',
        },
        {
          num: '04',
          title: 'Comfort & Privacy',
          desc: 'A calm residential setting designed for guests seeking greater comfort and privacy.',
        },
        {
          num: '05',
          title: 'Attention to Detail',
          desc: 'An organized and comfortable hospitality experience from booking through departure.',
        },
      ],
    },
    locationSection: {
      kicker: 'Our Location · Google Maps',
      title: 'MOOJ Serviced Apartments — Dammam',
      subtitle: 'Eastern Province · Saudi Arabia',
      highlights: [
        {
          label: 'Airport',
          value: '25 minutes from King Fahd International Airport',
        },
        {
          label: 'Parking',
          value: 'Complimentary private covered parking for guests',
        },
        {
          label: 'Arrival',
          value: '24/7 reception & arrival assistance',
        },
      ],
      bookCta: 'Reserve Your Stay',
      mapsCta: 'Open in Google Maps',
      mapCardTitle: 'MOOJ Serviced Apartments — Dammam',
      mapCardSubtitle: 'Eastern Province · Saudi Arabia',
      directionsCta: 'Directions on Google Maps',
      infoWindowDesc: 'MOOJ Serviced Apartments — Dammam, Saudi Arabia',
    },
    reviewsSection: {
      title: 'Verified Guest Experiences',
      subtitle: 'Measured hospitality outcomes and real stories from leisure and executive guests in Dammam.',
    },
    contactSection: {
      title: 'Customer Care & Direct Reservations',
      subtitle:
        'Our customer care team at MOOJ Serviced Apartments in Dammam is ready 24/7 to assist with your inquiries and reservations via phone, email, or WhatsApp.',
      phoneLabel: 'Direct Desk (24/7)',
      phoneValue: '+966 13 800 4420',
      emailLabel: 'Email',
      emailValue: 'reservations@mooj-hotel.com',
      hoursLabel: 'Check-in & Check-out',
      hoursValue: 'Check-in 3:00 PM · Check-out 12:00 PM',
      whatsappBoxLabel: 'Instant WhatsApp Customer Care (24/7)',
      cardTitle: 'Speak Directly With Customer Care',
      cardSubtitle: 'Prompt 24/7 assistance for bookings and stays in Dammam',
      bookCta: 'Reserve Your Stay',
    },
    bookSection: {
      kicker: 'Direct Reservation · MOOJ Hotel Apartments',
      title: 'Book Luxury MOOJ Apartments',
      subtitle: 'Select your apartments and dates, then complete your payment in three clear steps.',
      steps: [
        'Apartments & Times',
        'Availability Calendar',
        'Payment & Confirmation',
      ],
      checkInLabel: 'Check-in Time',
      checkInValue: '4:00 PM (16:00)',
      checkOutLabel: 'Check-out Time',
      checkOutValue: '1:00 PM (13:00)',
      apartmentCountLabel: 'Number of Apartments',
      apartmentSlotsTitle: 'Select Apartment Numbers',
      backBtn: 'Back',
      confirmBtn: 'Confirm',
      totalLabel: 'Total for Selected Apartments',
      payNowBtn: 'Pay Now',
      viaAlRajhi: 'via Al Rajhi',
      payingText: 'Processing payment via Al Rajhi Bank...',
      successTitle: 'Booking Confirmed Successfully',
      successSubtitle: 'Your stay at MOOJ Hotel Apartments in Dammam has been confirmed.',
      newBookingBtn: 'New Booking',
      goHomeBtn: 'Back to Home',
    },
    footer: {
      tagline: 'MOOJ Hotel Apartments — refined hospitality in Dammam in royal blue and pure white.',
      rights: '© 2026 MOOJ Hotel Apartments, Dammam. All rights reserved.',
      switchLang: 'العربية',
    },
  },
} as const;
