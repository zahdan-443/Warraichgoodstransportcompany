import { CORRIDOR_SEO_PAGES } from './corridorsData';

export const BASE_SITE_URL = 'https://warraichgoods.eu.cc';

export interface RouteSeoEntry {
  path: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  canonicalUrl: string;
  ogImage: string;
  ogImageType: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageAlt: string;
}

const IMAGE_META_BY_PATH: Record<string, { type: string; width: number; height: number }> = {
  'images/cargo-textile-industrial-supplies.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/why-dedicated-trucks-only.webp': { type: 'image/webp', width: 640, height: 357 },
  'images/fleet-shahzore-pickup.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/fleet-mazda-6-wheeler.webp': { type: 'image/webp', width: 840, height: 630 },
  'images/fleet-bedford-heavy.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/cargo-home-shifting-relocation.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/cargo-agricultural-produce-grains.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/fleet-sample-extended.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/cargo-heavy-machinery-steel.webp': { type: 'image/webp', width: 600, height: 450 },
  'images/corporate-factory-dispatch.webp': { type: 'image/webp', width: 720, height: 402 },
};

const CORE_SEO_ENTRIES: RouteSeoEntry[] = [
  {
    path: '/',
    titleEn: 'Warraich Goods | Goods Transport in Samundri & Pakistan',
    titleUr: 'وڑائچ گڈز ٹرانسپورٹ کمپنی | سمندری و قریبی شہر',
    descriptionEn:
      'Goods transport with pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities. Shahzor, JAC, Mazda, Bedford & Sample trucks across Pakistan. Call 0300-5370443.',
    descriptionUr:
      'سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ اور قریبی شہروں سے پورے پاکستان کے لیے محفوظ مال برداری۔ شہزور، مزدا، سیمپل اور بیڈفورڈ ٹرک بکنگ کے لیے 0300-5370443 پر رابطہ کریں۔',
    canonicalUrl: `${BASE_SITE_URL}/`,
    ogImage: `${BASE_SITE_URL}/images/hero-highway-background.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 1120,
    ogImageHeight: 625,
    ogImageAlt: 'Warraich Goods Transport commercial trucks on Pakistan highways',
  },
  {
    path: '/fleet',
    titleEn: 'Truck Rental in Samundri | Shahzor, Mazda & Bedford',
    titleUr: 'مزدا، شہزور اور بیڈفورڈ ٹرک بکنگ | وڑائچ گڈز',
    descriptionEn:
      '9 dedicated vehicles: Shahzor, JAC, 12–20 ft Mazda, Bedford (22 Ton) & Sample (18 Ton) trucks for shifting & commercial cargo. Call 0300-5370443.',
    descriptionUr:
      'شہزور پک اپ، مزدا 6 وہیلر، سیمپل ٹرک اور بیڈفورڈ ہیوی ٹرکس کے ذریعے پورے پاکستان میں محفوظ مال برداری اور گھریلو شفٹنگ۔ فون: 0300-5370443',
    canonicalUrl: `${BASE_SITE_URL}/fleet/`,
    ogImage: `${BASE_SITE_URL}/images/fleet-mazda-6-wheeler.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 840,
    ogImageHeight: 630,
    ogImageAlt: 'Mazda 6-Wheeler Commercial Freight Truck - Warraich Goods',
  },
  {
    path: '/services',
    titleEn: 'Goods Transport & Shifting Services | Warraich Goods',
    titleUr: 'گڈز ٹرانسپورٹ اور گھریلو شفٹنگ سروسز | وڑائچ گڈز',
    descriptionEn:
      'Dedicated truck transport, home shifting, and office moving services from Samundri and nearby pickup cities to all cities in Pakistan. NTN 7779394-1.',
    descriptionUr:
      'وڑائچ گڈز کی جانب سے سمندری اور قریبی لوڈنگ شہروں سے ملک بھر میں فل ٹرک لوڈ مال برداری، گھریلو و دفتری شفٹنگ اور کارپوریٹ انوائسنگ (NTN 7779394-1)۔',
    canonicalUrl: `${BASE_SITE_URL}/services/`,
    ogImage: `${BASE_SITE_URL}/images/corporate-factory-dispatch.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Commercial Factory Dispatch & Corporate Goods Transport',
  },
  {
    path: '/booking',
    titleEn: 'Goods Transport Rate & Booking | Warraich Goods',
    titleUr: 'گڈز ٹرانسپورٹ کرایہ و بکنگ | وڑائچ گڈز',
    descriptionEn:
      'Get a WhatsApp quote for Shahzor, JAC, Mazda, Bedford or Sample trucks. Home shifting, commercial cargo & return loads to Samundri. Call 0300-5370443.',
    descriptionUr:
      'پاکستان میں گڈز ٹرانسپورٹ کا کرایہ معلوم کرنے کے اصول سمجھیں اور سمندری اور قریبی لوڈنگ شہروں سے مکمل گاڑی بکنگ کے لیے 0300-5370443 پر رابطہ کریں۔',
    canonicalUrl: `${BASE_SITE_URL}/booking/`,
    ogImage: `${BASE_SITE_URL}/images/workflow-motorway-corridor.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Motorway Route Freight Booking & WhatsApp Quote',
  },
  {
    path: '/service-areas',
    titleEn: 'Service Areas Across Pakistan | Warraich Goods',
    titleUr: 'پاکستان بھر میں ٹرانسپورٹ سروس کے علاقے | وڑائچ گڈز',
    descriptionEn:
      'Pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities, dedicated FTL delivery across Pakistan, and return backhaul loads.',
    descriptionUr:
      'سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ اور قریبی شہروں سے لوڈنگ، پورے پاکستان میں ڈلیوری اور واپسی لوڈ (بیک ہال) کی سہولت۔',
    canonicalUrl: `${BASE_SITE_URL}/service-areas/`,
    ogImage: `${BASE_SITE_URL}/images/hero-highway-background.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 1120,
    ogImageHeight: 625,
    ogImageAlt: 'Warraich Goods Transport Nationwide Highway Service Network',
  },
  {
    path: '/faq',
    titleEn: 'Truck Transport Cost & FAQs | Warraich Goods',
    titleUr: 'ٹرک کرایہ اور بلٹی سوالات | وڑائچ گڈز',
    descriptionEn:
      'Answers to what is the cost of transporting goods by truck in Pakistan, Samundri & Gojra dispatch, bilty receipts, and FTL rules.',
    descriptionUr:
      'پاکستان میں ٹرک مال برداری کا کرایہ، سمندری و گوجرہ ڈسپیچ، واپسی لوڈ (بیک ہال)، ترپال اور بلٹی رسید سے متعلق عام سوالات کے جوابات۔',
    canonicalUrl: `${BASE_SITE_URL}/faq/`,
    ogImage: `${BASE_SITE_URL}/images/safety-waterproof-tarpaulin.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Waterproof Tarpaulin Cargo Protection & FAQs',
  },
  {
    path: '/about',
    titleEn: 'About Us & Contact Details | Warraich Goods',
    titleUr: 'تعارف اور سمندری دفتر کا پتہ | وڑائچ گڈز',
    descriptionEn:
      'Warraich Goods Transport Company, based at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, Faisalabad, serving Pakistan since 2008.',
    descriptionUr:
      'وڑائچ گڈز ٹرانسپورٹ کمپنی، دفتر اوکاڑہ - فیصل آباد روڈ نزد 466 چوک اشرف آباد، سمندری 37300۔ 2008 سے ملک بھر میں بااعتماد مال برداری کی خدمات۔',
    canonicalUrl: `${BASE_SITE_URL}/about/`,
    ogImage: `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 320,
    ogImageHeight: 427,
    ogImageAlt: 'Zahdan Nasar Warraich - Proprietor of Warraich Goods Transport Company',
  },
  {
    path: '/verify',
    titleEn: 'Bilty Verification | Warraich Goods',
    titleUr: 'آن لائن بلٹی تصدیق سروس | وڑائچ گڈز',
    descriptionEn:
      'Verify your official bilty receipt and consignment details online with Warraich Goods Transport Company. Phone: 0300-5370443.',
    descriptionUr:
      'وڑائچ گڈز ٹرانسپورٹ کمپنی کی جاری کردہ سرکاری بلٹی رسید اور سامان کی تفصیل آن لائن تصدیق کریں۔ فون: 0300-5370443',
    canonicalUrl: `${BASE_SITE_URL}/verify/`,
    ogImage: `${BASE_SITE_URL}/images/trip-3-scale-slip-signed-bilty.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 600,
    ogImageHeight: 450,
    ogImageAlt: 'Official Written Bilty & Computer Weighbridge Slip Verification',
  },
  {
    path: '/privacy-policy',
    titleEn: 'Privacy Policy | Warraich Goods',
    titleUr: 'پرائیویسی پالیسی | وڑائچ گڈز',
    descriptionEn:
      'Read how Warraich Goods Transport Company protects customer contact data, bilty privacy, and cookie preferences. NTN 7779394-1.',
    descriptionUr:
      'وڑائچ گڈز ٹرانسپورٹ کمپنی کی پرائیویسی پالیسی: گاہکوں کے رابطہ ڈیٹا، بلٹی رازداری اور کوکیز سیٹنگز کی مکمل تفصیلات۔',
    canonicalUrl: `${BASE_SITE_URL}/privacy-policy/`,
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Warraich Goods Transport Company Privacy Policy',
  },
  {
    path: '/terms',
    titleEn: 'Terms & Conditions | Warraich Goods',
    titleUr: 'شرائط و ضوابط | وڑائچ گڈز',
    descriptionEn:
      'Review Warraich Goods Transport Company terms for dedicated FTL truck booking, written bilty receipts, weighbridge slips, and invoices.',
    descriptionUr:
      'وڑائچ گڈز ٹرانسپورٹ کمپنی کی تجارتی شرائط و ضوابط: فل ٹرک لوڈ (FTL)، تحریری بلٹی، کانٹا پرچی اور ادائیگی کے قواعد۔',
    canonicalUrl: `${BASE_SITE_URL}/terms/`,
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Warraich Goods Transport Company Terms & Conditions',
  },
  {
    path: '/contact',
    titleEn: 'Contact Us | Warraich Goods Transport Samundri',
    titleUr: 'رابطہ کریں | وڑائچ گڈز ٹرانسپورٹ سمندری',
    descriptionEn:
      'Contact Warraich Goods Transport Company in Samundri: call, WhatsApp, email, office address and hours for dedicated full-truck booking across Pakistan.',
    descriptionUr:
      'وڑائچ گڈز ٹرانسپورٹ کمپنی سمندری سے رابطہ کریں: کال، واٹس ایپ، ای میل، دفتر کا پتہ اور اوقات۔',
    canonicalUrl: `${BASE_SITE_URL}/contact/`,
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Contact Warraich Goods Transport Company',
  },
  {
    path: '/motorway-road-conditions-pakistan',
    titleEn: 'Motorway & Road Conditions Pakistan | موٹروے صورتحال',
    titleUr: 'موٹروے اور سڑکوں کی صورتحال | وڑائچ گڈز',
    descriptionEn:
      'Motorway & road conditions Pakistan: official NHMP status, M-3/M-4 fog risk, news alerts and freight impact before dispatch. Helpline 130.',
    descriptionUr:
      'موٹروے اور سڑکوں کی صورتحال: NHMP سرکاری اپڈیٹ، M-3/M-4 دھند کا خطرہ، خبریں اور مال برداری پر اثر۔ ہیلپ لائن 130۔',
    canonicalUrl: `${BASE_SITE_URL}/motorway-road-conditions-pakistan/`,
    ogImage: `${BASE_SITE_URL}/images/workflow-motorway-corridor.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Motorway and road conditions in Pakistan for freight dispatch',
  },
];

const CORRIDOR_SEO_ENTRIES: RouteSeoEntry[] = CORRIDOR_SEO_PAGES.map((c) => {
  const imgMeta = IMAGE_META_BY_PATH[c.image] || {
    type: 'image/webp',
    width: 720,
    height: 402,
  };
  return {
    path: c.path,
    titleEn: c.metaTitle,
    titleUr: `${c.titleUr} | وڑائچ گڈز`,
    descriptionEn: c.metaDescription,
    descriptionUr: c.heroSummaryUr,
    canonicalUrl: `${BASE_SITE_URL}/${c.slug}/`,
    ogImage: `${BASE_SITE_URL}/${c.image}`,
    ogImageType: imgMeta.type,
    ogImageWidth: imgMeta.width,
    ogImageHeight: imgMeta.height,
    ogImageAlt: c.imageAltEn,
  };
});

export const ALL_SEO_ENTRIES: RouteSeoEntry[] = [
  ...CORE_SEO_ENTRIES,
  ...CORRIDOR_SEO_ENTRIES,
];

export const SEO_METADATA_MAP: Record<string, RouteSeoEntry> = Object.fromEntries(
  ALL_SEO_ENTRIES.map((entry) => [entry.path, entry])
);
