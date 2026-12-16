export type Lang = "ar" | "en";

export type SectorId =
  | "food"
  | "grocery"
  | "fashion"
  | "electronics"
  | "home"
  | "health"
  | "services"
  | "maintenance"
  | "digital"
  | "bookings";

export type CityId =
  | "khartoum"
  | "omdurman"
  | "bahri"
  | "portsudan"
  | "wadmadani"
  | "kassala";

export type Kind = "physical" | "digital" | "service";

export type Store = {
  id: string;
  nameAr: string;
  nameEn: string;
  sector: SectorId;
  city: CityId;
  rating: number;
  reviews: number;
  aboutAr: string;
  aboutEn: string;
  policyAr: string;
  policyEn: string;
};

export type Product = {
  id: string;
  storeId: string;
  sector: SectorId;
  nameAr: string;
  nameEn: string;
  blurbAr: string;
  blurbEn: string;
  price: number;
  stock: number;
  image: string;
  kind: Kind;
};

export const CITIES: { id: CityId; ar: string; en: string }[] = [
  { id: "khartoum", ar: "الخرطوم", en: "Khartoum" },
  { id: "omdurman", ar: "أم درمان", en: "Omdurman" },
  { id: "bahri", ar: "بحري", en: "Bahri" },
  { id: "portsudan", ar: "بورتسودان", en: "Port Sudan" },
  { id: "wadmadani", ar: "ود مدني", en: "Wad Madani" },
  { id: "kassala", ar: "كسلا", en: "Kassala" },
];

export const SECTORS: { id: SectorId; ar: string; en: string; image: string }[] = [
  { id: "food", ar: "المطاعم والأغذية", en: "Food", image: "/media/food-1.jpg" },
  { id: "grocery", ar: "السوبرماركت", en: "Grocery", image: "/media/grocery-1.jpg" },
  { id: "fashion", ar: "الأزياء", en: "Fashion", image: "/media/fashion-1.jpg" },
  { id: "electronics", ar: "الإلكترونيات", en: "Electronics", image: "/media/electro-1.jpg" },
  { id: "home", ar: "المنزل", en: "Home", image: "/media/home-1.jpg" },
  { id: "health", ar: "العناية والصحة", en: "Wellness", image: "/media/health-1.jpg" },
  { id: "services", ar: "الخدمات المهنية", en: "Services", image: "/media/service-1.jpg" },
  { id: "maintenance", ar: "الصيانة", en: "Maintenance", image: "/media/tools-1.jpg" },
  { id: "digital", ar: "المنتجات الرقمية", en: "Digital", image: "/media/digital-1.jpg" },
  { id: "bookings", ar: "الحجوزات", en: "Bookings", image: "/media/booking-1.jpg" },
];

const policy = {
  ar: "الإرجاع خلال ٧ أيام للمنتجات غير المستخدمة. الخدمات الرقمية لا تُسترد بعد التسليم.",
  en: "Unused goods can be returned within 7 days. Digital goods are final once delivered.",
};

export const STORES: Store[] = [
  {
    id: "matbakh-alnil",
    nameAr: "مطبخ النيل",
    nameEn: "Nile Kitchen",
    sector: "food",
    city: "khartoum",
    rating: 4.8,
    reviews: 126,
    aboutAr: "مائدة سودانية يومية من الخرطوم: كسرة، مشاوي، وشوربات.",
    aboutEn: "A Khartoum kitchen for kisra, grills, and soups.",
    policyAr: policy.ar,
    policyEn: policy.en,
  },
  {
    id: "souq-alnil",
    nameAr: "سوق النيل",
    nameEn: "Nile Market",
    sector: "grocery",
    city: "omdurman",
    rating: 4.6,
    reviews: 88,
    aboutAr: "خضار وحليب طازج من أم درمان، يُجهَّز في نفس اليوم.",
    aboutEn: "Same-day produce and milk from Omdurman.",
    policyAr: policy.ar,
    policyEn: policy.en,
  },
  {
    id: "atelier-sharaf",
    nameAr: "أتيليه شرف",
    nameEn: "Sharaf Atelier",
    sector: "fashion",
    city: "khartoum",
    rating: 4.7,
    reviews: 54,
    aboutAr: "قطن أساسي ووشاحات بقصّات هادئة.",
    aboutEn: "Quiet cotton basics and scarves.",
    policyAr: policy.ar,
    policyEn: policy.en,
  },
  {
    id: "blue-circuit",
    nameAr: "الدائرة الزرقاء",
    nameEn: "Blue Circuit",
    sector: "electronics",
    city: "bahri",
    rating: 4.8,
    reviews: 73,
    aboutAr: "إلكترونيات يومية مع ضمان استبدال ١٤ يوماً.",
    aboutEn: "Everyday electronics with a 14-day swap.",
    policyAr: "استبدال خلال ١٤ يوماً إذا كان الجهاز سليماً وبكامله.",
    policyEn: "Swap within 14 days if the device is complete and undamaged.",
  },
  {
    id: "bayt",
    nameAr: "بيت",
    nameEn: "Bayt Home",
    sector: "home",
    city: "wadmadani",
    rating: 4.5,
    reviews: 41,
    aboutAr: "قطع معيشة هادئة تُشحن من ود مدني.",
    aboutEn: "Calm living pieces shipped from Wad Madani.",
    policyAr: policy.ar,
    policyEn: policy.en,
  },
  {
    id: "carepoint",
    nameAr: "نقطة العناية",
    nameEn: "CarePoint",
    sector: "health",
    city: "portsudan",
    rating: 4.6,
    reviews: 39,
    aboutAr: "عناية شخصية عامة. ليست صيدلية وصفات.",
    aboutEn: "Everyday personal care. Not a prescription pharmacy.",
    policyAr: "منتجات العناية المفتوحة لا تُرجع.",
    policyEn: "Opened care products cannot be returned.",
  },
  {
    id: "mizan",
    nameAr: "ميزان للاستشارات",
    nameEn: "Mizan Advisory",
    sector: "services",
    city: "khartoum",
    rating: 4.9,
    reviews: 22,
    aboutAr: "محاسبة ومراجعة خطط للمنشآت الصغيرة.",
    aboutEn: "Accounting and plan reviews for small firms.",
    policyAr: "تُحدد الجلسة بعد الدفع، ويمكن إعادة جدولتها مرة واحدة.",
    policyEn: "Sessions are booked after payment and can be rescheduled once.",
  },
  {
    id: "sinaa",
    nameAr: "ورشة صِناع",
    nameEn: "Sinaa Workshop",
    sector: "maintenance",
    city: "kassala",
    rating: 4.4,
    reviews: 31,
    aboutAr: "زيارات صيانة وتركيب داخل كسلا.",
    aboutEn: "Repair and fitting visits inside Kassala.",
    policyAr: "تُعاد الزيارة مجاناً إذا لم يُنجز العمل المتفق عليه.",
    policyEn: "The visit is redone free if the agreed job is unfinished.",
  },
  {
    id: "cloud-shelf",
    nameAr: "رف السحاب",
    nameEn: "Cloud Shelf",
    sector: "digital",
    city: "khartoum",
    rating: 4.7,
    reviews: 18,
    aboutAr: "قوالب وتدريب رقمي يُسلَّم داخل حسابك.",
    aboutEn: "Templates and digital lessons delivered in your account.",
    policyAr: "لا استرداد بعد إتاحة الملف.",
    policyEn: "No refund once the file is unlocked.",
  },
  {
    id: "mawaeed",
    nameAr: "مواعيد",
    nameEn: "Mawaeed",
    sector: "bookings",
    city: "khartoum",
    rating: 4.8,
    reviews: 44,
    aboutAr: "مواعيد صالون في الخرطوم، بفترات محددة.",
    aboutEn: "Timed salon appointments in Khartoum.",
    policyAr: "الإلغاء قبل ٤ ساعات يعيد قيمة الموعد إلى رصيدك.",
    policyEn: "Cancel 4 hours ahead and the fee returns as credit.",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p-kisra",
    storeId: "matbakh-alnil",
    sector: "food",
    nameAr: "كسرة وملاح",
    nameEn: "Kisra and stew",
    blurbAr: "طبق كسرة مع ملاح وسلطة، جاهز للتوصيل.",
    blurbEn: "Kisra with stew and salad, packed for delivery.",
    price: 6500,
    stock: 40,
    image: "/media/food-2.jpg",
    kind: "physical",
  },
  {
    id: "p-grill",
    storeId: "matbakh-alnil",
    sector: "food",
    nameAr: "دجاجة مشوية",
    nameEn: "Grilled chicken",
    blurbAr: "نصف دجاجة متبّلة مع خضار مشوية.",
    blurbEn: "Seasoned half chicken with grilled vegetables.",
    price: 8900,
    stock: 25,
    image: "/media/food-1.jpg",
    kind: "physical",
  },
  {
    id: "p-soup",
    storeId: "matbakh-alnil",
    sector: "food",
    nameAr: "شوربة عدس",
    nameEn: "Lentil soup",
    blurbAr: "قدر صغير يكفي شخصين.",
    blurbEn: "A small pot for two.",
    price: 2800,
    stock: 50,
    image: "/media/food-2.jpg",
    kind: "physical",
  },
  {
    id: "p-produce",
    storeId: "souq-alnil",
    sector: "grocery",
    nameAr: "سلة خضار",
    nameEn: "Vegetable basket",
    blurbAr: "تشكيلة موسمية تُقطف في الصباح.",
    blurbEn: "A seasonal mix packed in the morning.",
    price: 4500,
    stock: 30,
    image: "/media/grocery-1.jpg",
    kind: "physical",
  },
  {
    id: "p-greens",
    storeId: "souq-alnil",
    sector: "grocery",
    nameAr: "خضار ورقية",
    nameEn: "Leafy greens",
    blurbAr: "حزمة أوراق مغسولة وجاهزة.",
    blurbEn: "A washed, ready bunch of leaves.",
    price: 2200,
    stock: 36,
    image: "/media/grocery-1.jpg",
    kind: "physical",
  },
  {
    id: "p-milk",
    storeId: "souq-alnil",
    sector: "grocery",
    nameAr: "حليب طازج",
    nameEn: "Fresh milk",
    blurbAr: "لتر واحد، يُحفظ بارداً حتى التسليم.",
    blurbEn: "One litre, kept cold until handover.",
    price: 2400,
    stock: 28,
    image: "/media/grocery-2.jpg",
    kind: "physical",
  },
  {
    id: "p-tee",
    storeId: "atelier-sharaf",
    sector: "fashion",
    nameAr: "قميص قطني",
    nameEn: "Cotton tee",
    blurbAr: "قطن يومي بقصة مستقيمة.",
    blurbEn: "Everyday cotton with a straight cut.",
    price: 18000,
    stock: 20,
    image: "/media/fashion-1.jpg",
    kind: "physical",
  },
  {
    id: "p-scarf",
    storeId: "atelier-sharaf",
    sector: "fashion",
    nameAr: "وشاح شتوي",
    nameEn: "Wool scarf",
    blurbAr: "وشاح منسوج بألوان هادئة.",
    blurbEn: "A woven scarf in quiet tones.",
    price: 14000,
    stock: 16,
    image: "/media/fashion-2.jpg",
    kind: "physical",
  },
  {
    id: "p-buds",
    storeId: "blue-circuit",
    sector: "electronics",
    nameAr: "سماعات لاسلكية",
    nameEn: "Wireless earbuds",
    blurbAr: "علبة شحن وسماعتان، ضمان ١٤ يوماً.",
    blurbEn: "Case and pair, with a 14-day swap.",
    price: 54000,
    stock: 18,
    image: "/media/electro-1.jpg",
    kind: "physical",
  },
  {
    id: "p-lamp",
    storeId: "blue-circuit",
    sector: "electronics",
    nameAr: "مصباح معدني",
    nameEn: "Metal lamp",
    blurbAr: "إضاءة مكتبية بمفصل ثابت.",
    blurbEn: "A desk lamp with a fixed joint.",
    price: 27000,
    stock: 11,
    image: "/media/electro-2.jpg",
    kind: "physical",
  },
  {
    id: "p-cushion",
    storeId: "bayt",
    sector: "home",
    nameAr: "طقم وسائد",
    nameEn: "Cushion set",
    blurbAr: "وسادتان للقعدة اليومية.",
    blurbEn: "Two cushions for an everyday seat.",
    price: 16000,
    stock: 14,
    image: "/media/home-1.jpg",
    kind: "physical",
  },
  {
    id: "p-table",
    storeId: "bayt",
    sector: "home",
    nameAr: "طاولة قهوة",
    nameEn: "Coffee table",
    blurbAr: "سطح حجري وأرجل خشب. التوصيل داخل المدينة.",
    blurbEn: "Stone top, wood legs. City delivery only.",
    price: 86000,
    stock: 4,
    image: "/media/home-1.jpg",
    kind: "physical",
  },
  {
    id: "p-soap",
    storeId: "carepoint",
    sector: "health",
    nameAr: "صابون عناية",
    nameEn: "Care soap",
    blurbAr: "قطعة عناية يومية. ليست علاجاً.",
    blurbEn: "A daily bar. Not a treatment.",
    price: 3500,
    stock: 40,
    image: "/media/health-1.jpg",
    kind: "physical",
  },
  {
    id: "p-soapset",
    storeId: "carepoint",
    sector: "health",
    nameAr: "طقم صابون",
    nameEn: "Soap set",
    blurbAr: "قطعتان للضيافة.",
    blurbEn: "Two bars for the guest shelf.",
    price: 6000,
    stock: 22,
    image: "/media/health-1.jpg",
    kind: "physical",
  },
  {
    id: "p-hour",
    storeId: "mizan",
    sector: "services",
    nameAr: "ساعة محاسبة",
    nameEn: "Accounting hour",
    blurbAr: "جلسة عن بُعد لمراجعة القيود والفواتير.",
    blurbEn: "A remote hour to review entries and invoices.",
    price: 35000,
    stock: 8,
    image: "/media/service-1.jpg",
    kind: "service",
  },
  {
    id: "p-plan",
    storeId: "mizan",
    sector: "services",
    nameAr: "مراجعة خطة عمل",
    nameEn: "Plan review",
    blurbAr: "قراءة مكتوبة لخطة منشأة صغيرة خلال خمسة أيام.",
    blurbEn: "A written read of a small-firm plan within five days.",
    price: 80000,
    stock: 5,
    image: "/media/service-1.jpg",
    kind: "service",
  },
  {
    id: "p-visit",
    storeId: "sinaa",
    sector: "maintenance",
    nameAr: "زيارة صيانة",
    nameEn: "Repair visit",
    blurbAr: "زيارة داخل كسلا لمعاينة عطل منزلي.",
    blurbEn: "An in-city Kassala visit for a household fault.",
    price: 15000,
    stock: 12,
    image: "/media/tools-1.jpg",
    kind: "service",
  },
  {
    id: "p-fit",
    storeId: "sinaa",
    sector: "maintenance",
    nameAr: "تركيب أثاث",
    nameEn: "Furniture fitting",
    blurbAr: "ساعتان لتركيب قطعة واحدة.",
    blurbEn: "Two hours to fit one piece.",
    price: 22000,
    stock: 9,
    image: "/media/tools-1.jpg",
    kind: "service",
  },
  {
    id: "p-board",
    storeId: "cloud-shelf",
    sector: "digital",
    nameAr: "قالب لوحة مؤشرات",
    nameEn: "Dashboard template",
    blurbAr: "ملف جداول لمتابعة المبيعات والمخزون.",
    blurbEn: "A spreadsheet for sales and stock.",
    price: 9000,
    stock: 200,
    image: "/media/digital-1.jpg",
    kind: "digital",
  },
  {
    id: "p-course",
    storeId: "cloud-shelf",
    sector: "digital",
    nameAr: "درس قراءة الأرقام",
    nameEn: "Reading the numbers",
    blurbAr: "درس قصير لأصحاب المتاجر عن هامش الربح.",
    blurbEn: "A short lesson on margin for shop owners.",
    price: 24000,
    stock: 200,
    image: "/media/digital-1.jpg",
    kind: "digital",
  },
  {
    id: "p-cut",
    storeId: "mawaeed",
    sector: "bookings",
    nameAr: "موعد قص",
    nameEn: "Cut appointment",
    blurbAr: "٤٥ دقيقة في الصالون. اختر اليوم عند الدفع.",
    blurbEn: "45 minutes in the salon. Pick the day at checkout.",
    price: 12000,
    stock: 10,
    image: "/media/booking-1.jpg",
    kind: "service",
  },
  {
    id: "p-color",
    storeId: "mawaeed",
    sector: "bookings",
    nameAr: "موعد عناية",
    nameEn: "Care appointment",
    blurbAr: "٧٥ دقيقة لعناية الشعر.",
    blurbEn: "75 minutes of hair care.",
    price: 22000,
    stock: 8,
    image: "/media/booking-1.jpg",
    kind: "service",
  },
];

export const COMMISSION = 0.08;

export function cityName(id: CityId, lang: Lang) {
  const city = CITIES.find((c) => c.id === id);
  return city ? (lang === "ar" ? city.ar : city.en) : id;
}

export function sectorName(id: SectorId, lang: Lang) {
  const sector = SECTORS.find((s) => s.id === id);
  return sector ? (lang === "ar" ? sector.ar : sector.en) : id;
}

export function deliveryFee(storeCity: CityId, buyerCity: CityId, fulfillment: "delivery" | "pickup") {
  if (fulfillment === "pickup") return 0;
  return storeCity === buyerCity ? 2500 : 4500;
}

export type OwnStoreInput = {
  slug: string;
  nameAr: string;
  nameEn: string;
  sector: SectorId;
  city: CityId;
  aboutAr: string;
  phone: string;
  status: "pending" | "approved" | "rejected";
  note: string;
};

export type OwnProductInput = {
  id: string;
  nameAr: string;
  nameEn: string;
  blurbAr: string;
  blurbEn: string;
  price: number;
  stock: number;
  image: string;
  kind: Kind;
};

export function listStores(own: OwnStoreInput | null): Store[] {
  if (!own || own.status !== "approved") return STORES;
  return [
    ...STORES,
    {
      id: own.slug,
      nameAr: own.nameAr,
      nameEn: own.nameEn,
      sector: own.sector,
      city: own.city,
      rating: 0,
      reviews: 0,
      aboutAr: own.aboutAr,
      aboutEn: own.aboutAr,
      policyAr: policy.ar,
      policyEn: policy.en,
    },
  ];
}

export function listProducts(own: OwnStoreInput | null, products: OwnProductInput[]): Product[] {
  if (!own || own.status !== "approved") return PRODUCTS;
  const extra: Product[] = products.map((p) => ({
    id: p.id,
    storeId: own.slug,
    sector: own.sector,
    nameAr: p.nameAr,
    nameEn: p.nameEn || p.nameAr,
    blurbAr: p.blurbAr,
    blurbEn: p.blurbEn || p.blurbAr,
    price: p.price,
    stock: p.stock,
    image: p.image,
    kind: p.kind,
  }));
  return [...PRODUCTS, ...extra];
}

export function pick<T extends { nameAr: string; nameEn: string }>(item: T, lang: Lang) {
  return lang === "ar" ? item.nameAr : item.nameEn;
}
