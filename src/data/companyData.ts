import { VehicleInfo, ServiceAreaCity, FleetCategoryId } from '../types';

// Canonical marketing website URL (distinct from webAppUrl which points to the driver portal app)
export const SITE_URL = 'https://warraichgoods.eu.cc/';

// Google Business Profile Review & Direct Profile URLs
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CY6xd_P6BqIYEAI/review';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/etdF6JWELNgFgLaN8';

// Canonical founding year & service tenure (single source of truth)
export const FOUNDED_YEAR = 2008;
export const YEARS_IN_SERVICE = 18;

// Canonical Samundri head-office coordinates (single source of truth)
export const SAMUNDRI_GEO_CENTER = {
  latitude: 31.0638,
  longitude: 72.9522,
} as const;

// Approved pickup cities (single source of truth). Public copy names these
// cities/towns; delivery is across Pakistan and backhaul/return load is
// available from anywhere in Pakistan to Samundri, Dijkot, Gojra,
// Tandlianwala and nearby cities. Faisalabad is a delivery/backhaul
// destination and district name only — not a pickup city.
export const PICKUP_CITY_IDS: string[] = [
  'samundri',
  'gojra',
  'tandlianwala',
  'dijkot',
  'rajana',
  'kamalia',
  'mamun-kanjan',
  'mureed-wala',
  'kanjwani',
  'khiderwala',
];

export const PICKUP_CITIES_EN =
  'Samundri, Gojra, Tandlianwala, Dijkot, Rajana, Kamalia, Mamun Kanjan, Mureedwala, Kanjwani and Khiderwala';
export const PICKUP_CITIES_UR =
  'سمندری، گوجرہ، تاندلیانوالہ، ڈجکوٹ، رجانہ، کمالیہ، ماموں کانجن، مرید والا، کنجوانی اور کھدر والا';
export const PICKUP_CITIES_SHORT_EN =
  'Samundri, Dijkot, Gojra, Tandlianwala and nearby cities';
export const PICKUP_CITIES_SHORT_UR =
  'سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ اور قریبی شہر';
export const BACKHAUL_DESTINATIONS_EN =
  'Samundri, Dijkot, Gojra, Tandlianwala and nearby cities';
export const BACKHAUL_DESTINATIONS_UR =
  'سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ اور قریبی شہر';

// Unified policy copy (single source of truth used on FAQ, Booking, Home, Services)
export const SERVICE_MODEL_EN =
  `Pickup from ${PICKUP_CITIES_EN}, delivery across Pakistan. Backhaul/return load from anywhere in Pakistan to ${BACKHAUL_DESTINATIONS_EN}. Dedicated full vehicle only — no part load, loose parcels or cargo mixing.`;
export const SERVICE_MODEL_UR =
  `لوڈنگ: ${PICKUP_CITIES_UR}۔ ڈلیوری پورے پاکستان میں۔ پاکستان کے کسی بھی شہر سے ${BACKHAUL_DESTINATIONS_UR} کے لیے بیک ہال/واپسی لوڈ۔ صرف مخصوص مکمل گاڑی — جزوی لوڈ، کھلے پارسل یا مال کی مکسنگ نہیں ہوتی۔`;

export const RATE_AND_LABOUR_POLICY_EN =
  'Rate is confirmed by our team after load details. Loading/unloading labour can be arranged on request and is quoted separately.';
export const RATE_AND_LABOUR_POLICY_UR =
  'کرایہ لوڈ کی تفصیلات دیکھنے کے بعد ہماری ٹیم کی جانب سے کنفرم کیا جاتا ہے۔ لوڈنگ/ان لوڈنگ لیبر درخواست پر دستیاب ہے اور اس کا خرچ علیحدہ بتایا جاتا ہے۔';

export const RESPONSE_TIME_EN =
  'Our dispatch team replies promptly on WhatsApp or phone during office hours (Mon–Sun, 9:00 AM–6:00 PM); WhatsApp booking inquiries are accepted 24/7.';
export const RESPONSE_TIME_UR =
  'ہماری ڈسپیچ ٹیم دفتری اوقات (پیر تا اتوار، صبح 9:00 تا شام 6:00 بجے) میں واٹس ایپ اور فون پر فوری جواب دیتی ہے؛ واٹس ایپ پر بکنگ پیغامات 24/7 وصول کیے جاتے ہیں۔';

export const COMPANY_INFO = {
  nameUrdu: 'وڑائچ گڈز ٹرانسپورٹ کمپنی',
  nameEnglish: 'Warraich Goods Transport Company',
  proprietorUrdu: 'زاہدان نصر وڑائچ',
  proprietorEnglish: 'Zahdan Nasar Warraich',
  proprietorRoleUrdu: 'پروپرائٹر و چیف ایگزیکٹو',
  proprietorRoleEnglish: 'Proprietor & Managing Director',
  phone1: '0300-5370443',
  phone2: '0300-5370443',
  phoneRaw1: '+923005370443',
  phoneRaw2: '+923005370443',
  whatsappNumber: '923005370443',
  email: 'warraichgoods43@gmail.com',
  addressUrdu: 'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300',
  addressEnglish: 'Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300',
  streetAddressEnglish: 'Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad',
  postalCode: '37300',
  cityUrdu: 'سمندری',
  cityEnglish: 'Samundri',
  ntn: '7779394-1',
  sinceLabel: `Serving since ${FOUNDED_YEAR}`,
  sinceLabelUrdu: `${FOUNDED_YEAR} سے خدمت میں`,
  officeHoursEnglish: 'Mon – Sun: 9:00 AM – 6:00 PM',
  officeHoursUrdu: 'پیر تا اتوار: صبح 9:00 تا شام 6:00 بجے',
  whatsappHoursEnglish: '24/7 WhatsApp booking inquiries accepted',
  whatsappHoursUrdu: 'واٹس ایپ پر بکنگ انکوائری 24/7 دستیاب ہے',
  youtubeHandle: '@warraichgoodstransportcompany',
  youtubeUrl: 'https://www.youtube.com/@warraichgoodstransportcompany',
  facebookUrl: 'https://www.facebook.com/Warraichgoodstransportcompany',
  instagramUrl: 'https://www.instagram.com/warraichgoods',
  threadsUrl: 'https://www.threads.com/@warraichgoods',
  xUrl: 'https://x.com/warraichgoods',
  linkedinUrl: 'https://www.linkedin.com/company/warraichgoodstransportcompany/',
  tiktokUrl: 'https://www.tiktok.com/@warraichgoodstransport',
  trustpilotUrl: 'https://www.trustpilot.com/review/warraichgoods.eu.cc',
  redditUrl: 'https://www.reddit.com/user/warraichgood/',
  bloggerUrl: 'https://warraichgoods.blogspot.com/',
  urduPointUrl: 'https://www.urdupoint.com/business/directory/detail/warraich-goods-transport-company-120462.html',
  cityHubListingUrl: 'https://cityhub92.pk/listing/warraich-goods-transport-company',
  cityHubBusinessUrl: 'https://b.cityhub92.pk/warraich-goods-transport-company',
  epagesUrl: 'https://epages.pk/business/warraich-goods-transport-company/',
  taglineUrdu: 'سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ اور قریبی شہروں سے لوڈنگ، پورے پاکستان میں محفوظ مال برداری اور گھریلو شفٹنگ۔',
  taglineEnglish: 'Pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities, dedicated full-truck delivery across Pakistan.',
  profileDescriptionUrdu: `وڑائچ گڈز ٹرانسپورٹ کمپنی ${FOUNDED_YEAR} سے سمندری (اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300) سے پورے پاکستان کے لیے محفوظ فل ٹرک لوڈ (FTL) مال برداری، گھریلو شفٹنگ اور دفتری منتقلی کی خدمات فراہم کر رہی ہے۔ ${SERVICE_MODEL_UR} ہمارے فلیٹ میں Shahzor، JAC، 12/14/16/18/20 فٹ Mazda، Bedford (22 ٹن) اور Sample (18 ٹن) ٹرکس شامل ہیں۔ ہر ٹرپ تحریری بلٹی، کمپیوٹرائزڈ کانٹا پرچی، واٹر پروف ترپال اور FBR NTN انوائسنگ (7779394-1) کے ساتھ روانہ ہوتا ہے۔`,
  profileDescriptionEnglish: `Warraich Goods Transport Company has provided dedicated full-truckload (FTL) goods transport, home shifting, and commercial cargo services from Samundri, District Faisalabad across Pakistan since ${FOUNDED_YEAR}. ${SERVICE_MODEL_EN} Our WhatsApp catalog fleet covers Shahzor, JAC, 12/14/16/18/20 ft Mazda trucks, Bedford Truck (22 Ton), and Sample Truck (18 Ton). Every load includes a written bilty receipt, computerized weighbridge slip, waterproof tarpaulin cover, and FBR-registered NTN invoicing (7779394-1). Office dispatch runs Mon – Sun, 9:00 AM to 6:00 PM, with WhatsApp booking inquiries accepted 24/7.`,
  subTaglineUrdu: 'گھریلو سامان شفٹنگ، دفتری منتقلی اور کمرشل مال برداری — صرف مکمل گاڑی۔',
  serviceScopeUrdu: 'مخصوص فل ٹرک مال برداری، گھریلو و دفتری شفٹنگ (پورا پاکستان)',
  webAppUrl: 'https://zahdan-443.github.io/warraichgoods43/',
};

export const OFFICIAL_SAME_AS_URLS: string[] = [
  COMPANY_INFO.facebookUrl,
  COMPANY_INFO.instagramUrl,
  COMPANY_INFO.threadsUrl,
  COMPANY_INFO.youtubeUrl,
  COMPANY_INFO.xUrl,
  COMPANY_INFO.linkedinUrl,
  COMPANY_INFO.tiktokUrl,
  COMPANY_INFO.trustpilotUrl,
  COMPANY_INFO.redditUrl,
  COMPANY_INFO.bloggerUrl,
  COMPANY_INFO.urduPointUrl,
  COMPANY_INFO.cityHubListingUrl,
  COMPANY_INFO.cityHubBusinessUrl,
  COMPANY_INFO.epagesUrl,
  GOOGLE_MAPS_URL,
];

export interface FleetCategoryMeta {
  id: 'all' | FleetCategoryId;
  labelEn: string;
  labelUr: string;
  image?: string;
  summaryEn?: string;
  summaryUr?: string;
}

export const FLEET_CATEGORIES: FleetCategoryMeta[] = [
  { id: 'all', labelEn: 'All', labelUr: 'تمام گاڑیاں' },
  {
    id: 'small-pickup',
    labelEn: 'Small Pickup',
    labelUr: 'چھوٹی پک اپ',
    image: './images/fleet-shahzore-pickup.webp',
    summaryEn: 'Shahzor & JAC compact pickups (9 ft body)',
    summaryUr: 'Shahzor اور JAC کمپیکٹ پک اپ (9 فٹ باڈی)',
  },
  {
    id: 'mazda',
    labelEn: 'Mazda',
    labelUr: 'مزدا',
    image: './images/fleet-mazda-6-wheeler.webp',
    summaryEn: '12 ft, 14 ft, 16 ft, 18 ft & 20 ft medium trucks',
    summaryUr: '12، 14، 16، 18 اور 20 فٹ درمیانے ٹرکس',
  },
  {
    id: 'bedford',
    labelEn: 'Bedford',
    labelUr: 'بیڈفورڈ',
    image: './images/fleet-bedford-heavy.webp',
    summaryEn: '14–16 ft heavy body · 22 Ton capacity',
    summaryUr: '14–16 فٹ ہیوی باڈی · 22 ٹن گنجائش',
  },
  {
    id: 'sample',
    labelEn: 'Sample',
    labelUr: 'سیمپل',
    image: './images/fleet-sample-extended.webp',
    summaryEn: '18 Ton medium-to-heavy extended truck',
    summaryUr: '18 ٹن درمیانے سے بھاری لوڈ کا ٹرک',
  },
];

// ============================================================================
// AUTHORITATIVE WHATSAPP CATALOG — EXACT 9 VEHICLES ACROSS 4 CATEGORIES
// Same-category vehicles intentionally share ONE image with unique copy.
// ============================================================================
export const FLEET_DATA: VehicleInfo[] = [
  // Category A — Small Pickup (same image: fleet-shahzore-pickup.webp)
  {
    id: 'shahzor',
    category: 'small-pickup',
    categoryLabelEn: 'Small Pickup',
    categoryLabelUr: 'چھوٹی پک اپ',
    nameEnglish: 'Shahzor',
    nameUrdu: 'Shahzor',
    subtitleEnglish: 'Compact pickup for small full loads and quick city runs.',
    subtitleUrdu: 'چھوٹے فل لوڈ، تیز شہری ڈلیوری، 1–2 کمروں کی شفٹنگ اور دکان کے سامان کے لیے موزوں کمپیکٹ پک اپ۔',
    sizeBadgeEn: '9 ft × 5.5 ft',
    sizeBadgeUr: '9 فٹ × 5.5 فٹ',
    bodySizeEn: '9 ft × 5.5 ft',
    bodySizeUr: '9 فٹ × 5.5 فٹ',
    widthEn: '5.5 ft',
    widthUr: '5.5 فٹ',
    capacity: '—',
    capacityUrdu: '—',
    dimensions: '9 ft long × 5.5 ft wide',
    dimensionsUrdu: '9 فٹ لمبائی × 5.5 فٹ چوڑائی',
    availability: 'main',
    bestForLineEn: 'Best for quick city deliveries, 1–2 room shifting, and shop stock.',
    bestForLineUr: 'بہترین برائے: تیز شہری ڈلیوری، 1–2 کمروں کی شفٹنگ اور دکان کا سامان۔',
    idealForEnglish: [
      'Small full loads inside Samundri & nearby cities',
      '1–2 room household shifting & essential furniture',
      'Shop stock, bakery, hardware & grocery cartons',
    ],
    idealForUrdu: [
      'سمندری اور قریبی شہروں میں چھوٹے فل لوڈ',
      '1–2 کمروں کی گھریلو شفٹنگ اور ضروری فرنیچر',
      'دکان کا اسٹاک، ہارڈ ویئر اور کارٹن لوڈ',
    ],
    image: './images/fleet-shahzore-pickup.webp',
    fallbackImage: './images/fleet-shahzore-pickup.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-emerald-600',
    altEnglish: 'Shahzor compact pickup truck (9 ft x 5.5 ft) - Warraich Goods Transport',
    altUrdu: 'Shahzor چھوٹی پک اپ (9 فٹ × 5.5 فٹ) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
    isPrimaryPreview: true,
  },
  {
    id: 'jac',
    category: 'small-pickup',
    categoryLabelEn: 'Small Pickup',
    categoryLabelUr: 'چھوٹی پک اپ',
    nameEnglish: 'JAC',
    nameUrdu: 'JAC',
    subtitleEnglish: 'Slightly wider compact pickup for small full loads where extra width helps.',
    subtitleUrdu: 'Shahzor سے قدرے چوڑی پک اپ جہاں اضافی چوڑائی درکار ہو، تیز شہری ڈلیوری اور ہلکے کمرشل مال کے لیے۔',
    sizeBadgeEn: '9 ft × approx. 6 ft',
    sizeBadgeUr: '9 فٹ × تقریباً 6 فٹ',
    bodySizeEn: '9 ft × approx. 6 ft',
    bodySizeUr: '9 فٹ × تقریباً 6 فٹ',
    widthEn: 'Approx. 6 ft',
    widthUr: 'تقریباً 6 فٹ',
    capacity: '—',
    capacityUrdu: '—',
    dimensions: '9 ft long × approx. 6 ft wide',
    dimensionsUrdu: '9 فٹ لمبائی × تقریباً 6 فٹ چوڑائی',
    availability: 'main',
    bestForLineEn: 'Best for wider light commercial goods and compact shifting loads.',
    bestForLineUr: 'بہترین برائے: قدرے چوڑا ہلکا کمرشل مال اور کمپیکٹ شفٹنگ۔',
    idealForEnglish: [
      'Small full loads needing extra deck width',
      'Quick city deliveries & wholesale market runs',
      'Light commercial goods & bulky household items',
    ],
    idealForUrdu: [
      'ایسے چھوٹے فل لوڈ جن میں اضافی چوڑائی مددگار ہو',
      'تیز شہری ڈلیوری اور ہول سیل مارکیٹ ٹرپس',
      'ہلکا کمرشل مال اور بڑے گھریلو آئٹمز',
    ],
    image: './images/fleet-shahzore-pickup.webp',
    fallbackImage: './images/fleet-shahzore-pickup.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-emerald-600',
    altEnglish: 'JAC compact pickup truck (9 ft x approx. 6 ft) - Warraich Goods Transport',
    altUrdu: 'JAC چھوٹی پک اپ (9 فٹ × تقریباً 6 فٹ) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
  },

  // Category B — Mazda / Medium Trucks (same image: fleet-mazda-6-wheeler.webp for ALL five)
  {
    id: 'mazda-12ft',
    category: 'mazda',
    categoryLabelEn: 'Mazda',
    categoryLabelUr: 'مزدا',
    nameEnglish: '12 Feet Mazda/JAC/Adam Trucks',
    nameUrdu: '12 Feet Mazda/JAC/Adam Trucks',
    subtitleEnglish: 'Compact 12 ft truck for small loads and city deliveries, arranged on requirement.',
    subtitleUrdu: 'چھوٹے لوڈ اور شہری ڈلیوری کے لیے 12 فٹ باڈی ٹرک، خاص ضرورت پر دستیاب۔',
    sizeBadgeEn: '12 ft body',
    sizeBadgeUr: '12 فٹ باڈی',
    bodySizeEn: '12 ft',
    bodySizeUr: '12 فٹ',
    widthEn: '—',
    widthUr: '—',
    capacity: '—',
    capacityUrdu: '—',
    dimensions: '12 ft body',
    dimensionsUrdu: '12 فٹ باڈی',
    availability: 'on-requirement',
    availabilityNoteEn: 'Available on requirement',
    availabilityNoteUr: 'ضرورت پر دستیاب',
    bestForLineEn: 'Best for small loads when customers specifically need a compact truck.',
    bestForLineUr: 'بہترین برائے: چھوٹے لوڈ جب گاہک خاص طور پر چھوٹا ٹرک چاہیں۔',
    idealForEnglish: [
      'Small full loads inside narrow streets & markets',
      'Local city deliveries and light wholesale stock',
      'Arranged on advance customer requirement',
    ],
    idealForUrdu: [
      'تنگ گلیوں اور مارکیٹوں میں چھوٹے فل لوڈ',
      'مقامی شہری ڈلیوری اور ہلکا ہول سیل سامان',
      'گاہک کی پیشگی ضرورت پر دستیاب',
    ],
    image: './images/fleet-mazda-6-wheeler.webp',
    fallbackImage: './images/fleet-mazda-6-wheeler.webp',
    badgeEnglish: 'Available on requirement',
    badgeUrdu: 'ضرورت پر دستیاب',
    tagColor: 'bg-slate-700',
    altEnglish: '12 Feet Mazda/JAC/Adam compact truck - Warraich Goods Transport',
    altUrdu: '12 Feet Mazda/JAC/Adam ٹرک (12 فٹ باڈی) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
  },
  {
    id: 'mazda-14ft',
    category: 'mazda',
    categoryLabelEn: 'Mazda',
    categoryLabelUr: 'مزدا',
    nameEnglish: '14 Feet Mazda/Adam/Fuso Trucks',
    nameUrdu: '14 Feet Mazda/Adam/Fuso Trucks',
    subtitleEnglish: 'Ideal for small to medium loads and household shifting, arranged on requirement.',
    subtitleUrdu: 'چھوٹے تا درمیانے لوڈ اور گھریلو شفٹنگ کے لیے موزوں 14 فٹ ٹرک، ضرورت پر دستیاب۔',
    sizeBadgeEn: '14 ft body',
    sizeBadgeUr: '14 فٹ باڈی',
    bodySizeEn: '14 ft',
    bodySizeUr: '14 فٹ',
    widthEn: '—',
    widthUr: '—',
    capacity: '—',
    capacityUrdu: '—',
    dimensions: '14 ft body',
    dimensionsUrdu: '14 فٹ باڈی',
    availability: 'on-requirement',
    availabilityNoteEn: 'Available on requirement',
    availabilityNoteUr: 'ضرورت پر دستیاب',
    bestForLineEn: 'Best for small-to-medium cargo and household shifting on request.',
    bestForLineUr: 'بہترین برائے: چھوٹے تا درمیانے کارگو اور گھریلو شفٹنگ (ضرورت پر)۔',
    idealForEnglish: [
      'Small to medium household shifting loads',
      'Distributor cartons & local commercial dispatches',
      'Arranged on advance customer requirement',
    ],
    idealForUrdu: [
      'چھوٹے تا درمیانے گھریلو شفٹنگ لوڈ',
      'ڈسٹری بیوٹر کارٹن اور کمرشل ترسیل',
      'گاہک کی پیشگی ضرورت پر دستیاب',
    ],
    image: './images/fleet-mazda-6-wheeler.webp',
    fallbackImage: './images/fleet-mazda-6-wheeler.webp',
    badgeEnglish: 'Available on requirement',
    badgeUrdu: 'ضرورت پر دستیاب',
    tagColor: 'bg-slate-700',
    altEnglish: '14 Feet Mazda/Adam/Fuso medium truck - Warraich Goods Transport',
    altUrdu: '14 Feet Mazda/Adam/Fuso ٹرک (14 فٹ باڈی) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
  },
  {
    id: 'mazda-16ft',
    category: 'mazda',
    categoryLabelEn: 'Mazda',
    categoryLabelUr: 'مزدا',
    nameEnglish: '16 Feet Mazda Truck',
    nameUrdu: '16 Feet Mazda Truck',
    subtitleEnglish: 'Standard 16 ft workhorse for home shifting, factory runs, and commercial full loads.',
    subtitleUrdu: 'گھریلو شفٹنگ، فیکٹری اور کمرشل فل لوڈ کے لیے معیاری 16 فٹ مزدا ٹرک۔',
    sizeBadgeEn: '16 ft • 12+ Ton',
    sizeBadgeUr: '16 فٹ • 12+ ٹن',
    bodySizeEn: '16 ft',
    bodySizeUr: '16 فٹ',
    widthEn: '82 in (6.8 ft)',
    widthUr: '82 انچ (6.8 فٹ)',
    capacity: '12+ Ton',
    capacityUrdu: '12+ ٹن',
    dimensions: '16 ft × 82 in (6.8 ft)',
    dimensionsUrdu: '16 فٹ × 82 انچ (6.8 فٹ)',
    availability: 'main',
    bestForLineEn: 'Best for standard home shifting, factory stock, and commercial full loads.',
    bestForLineUr: 'بہترین برائے: گھریلو شفٹنگ، فیکٹری اسٹاک اور کمرشل فل لوڈ۔',
    idealForEnglish: [
      'Full household furniture shifting across Pakistan',
      'Textile yarn, factory stock & wholesale goods',
      'Dedicated commercial full loads with zero mixing',
    ],
    idealForUrdu: [
      'پورے پاکستان میں مکمل گھریلو فرنیچر شفٹنگ',
      'ٹیکسٹائل دھاگہ، فیکٹری اسٹاک اور ہول سیل مال',
      'مکمل مخصوص کمرشل گاڑی، بغیر کسی مکسنگ کے',
    ],
    image: './images/fleet-mazda-6-wheeler.webp',
    fallbackImage: './images/fleet-mazda-6-wheeler.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-amber-600',
    altEnglish: '16 Feet Mazda Truck (82 in wide, 12+ Ton) - Warraich Goods Transport',
    altUrdu: '16 Feet Mazda Truck (82 انچ چوڑائی، 12+ ٹن) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
    isPrimaryPreview: true,
  },
  {
    id: 'mazda-18ft',
    category: 'mazda',
    categoryLabelEn: 'Mazda',
    categoryLabelUr: 'مزدا',
    nameEnglish: '18 Feet Mazda Truck',
    nameUrdu: '18 Feet Mazda Truck',
    subtitleEnglish: 'Famous all over Pakistan; specific units feature 7 ft width for tractor or egg loads.',
    subtitleUrdu: 'پورے پاکستان میں مشہور 18 فٹ مزدا ٹرک؛ مخصوص گاڑیوں میں ٹریکٹر/انڈوں کے لوڈ کے لیے 7 فٹ چوڑائی دستیاب۔',
    sizeBadgeEn: '18 ft • 12+ Ton',
    sizeBadgeUr: '18 فٹ • 12+ ٹن',
    bodySizeEn: '18 ft',
    bodySizeUr: '18 فٹ',
    widthEn: '78–82 in (6.5–6.8 ft) · 7 ft on select trucks',
    widthUr: '78–82 انچ (6.5–6.8 فٹ) · مخصوص گاڑیوں میں 7 فٹ',
    capacity: '12+ Ton',
    capacityUrdu: '12+ ٹن',
    dimensions: '18 ft × 78–82 in (6.5–6.8 ft)',
    dimensionsUrdu: '18 فٹ × 78–82 انچ (6.5–6.8 فٹ)',
    availability: 'main',
    bestForLineEn: 'Best for inter-city commercial freight, large shifting, and tractor/egg loads.',
    bestForLineUr: 'بہترین برائے: بین الصوبائی کمرشل مال، بڑی شفٹنگ اور ٹریکٹر/انڈوں کے لوڈ۔',
    idealForEnglish: [
      'Most-requested inter-city freight truck across Pakistan',
      'Select 7 ft wide bodies for tractor & egg loads',
      'Full mandi grain sacks, fabric & 3–4 bed shifting',
    ],
    idealForUrdu: [
      'پورے پاکستان میں سب سے زیادہ استعمال ہونے والا انٹرسٹی ٹرک',
      'ٹریکٹر اور انڈوں کے لوڈ کے لیے مخصوص 7 فٹ چوڑی باڈی',
      'غلہ منڈی کی بوریاں، کپڑا اور بڑے گھروں کی شفٹنگ',
    ],
    image: './images/fleet-mazda-6-wheeler.webp',
    fallbackImage: './images/fleet-mazda-6-wheeler.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-amber-600',
    altEnglish: '18 Feet Mazda Truck (78-82 in wide, 12+ Ton) - Warraich Goods Transport',
    altUrdu: '18 Feet Mazda Truck (78–82 انچ چوڑائی، 12+ ٹن) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
  },
  {
    id: 'mazda-20ft',
    category: 'mazda',
    categoryLabelEn: 'Mazda',
    categoryLabelUr: 'مزدا',
    nameEnglish: '20 Feet Mazda/JAC/Fuso Trucks',
    nameUrdu: '20 Feet Mazda/JAC/Fuso Trucks',
    subtitleEnglish: 'Longer 20 ft body built for bulky, high-volume full loads across Pakistan.',
    subtitleUrdu: 'بڑے حجم اور طویل کارگو فل لوڈ کے لیے 20 فٹ لمبی باڈی والا ٹرک۔',
    sizeBadgeEn: '20 ft • 10 Ton',
    sizeBadgeUr: '20 فٹ • 10 ٹن',
    bodySizeEn: '20 ft',
    bodySizeUr: '20 فٹ',
    widthEn: '82 in (6.8 ft)',
    widthUr: '82 انچ (6.8 فٹ)',
    capacity: '10 Ton',
    capacityUrdu: '10 ٹن',
    dimensions: '20 ft × 82 in (6.8 ft)',
    dimensionsUrdu: '20 فٹ × 82 انچ (6.8 فٹ)',
    availability: 'main',
    bestForLineEn: 'Best for bulky, high-volume cartons, foam, pipes, and long-item full loads.',
    bestForLineUr: 'بہترین برائے: بڑے حجم کے کارٹن، فوم، پائپ اور لمبے سامان کے فل لوڈ۔',
    idealForEnglish: [
      'High-volume lightweight cartons & packaging stock',
      'Long pipes, furniture sets & office relocation',
      'Dedicated inter-city routes requiring extra floor length',
    ],
    idealForUrdu: [
      'زیادہ حجم والے کارٹن اور پیکجنگ اسٹاک',
      'لمبے پائپ، فرنیچر سیٹ اور دفتری منتقلی',
      'ایسے انٹرسٹی روٹس جہاں لمبی باڈی درکار ہو',
    ],
    image: './images/fleet-mazda-6-wheeler.webp',
    fallbackImage: './images/fleet-mazda-6-wheeler.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-amber-600',
    altEnglish: '20 Feet Mazda/JAC/Fuso Truck (82 in wide, 10 Ton) - Warraich Goods Transport',
    altUrdu: '20 Feet Mazda/JAC/Fuso Truck (82 انچ چوڑائی، 10 ٹن) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
  },

  // Category C — Bedford Heavy (fleet-bedford-heavy.webp)
  {
    id: 'bedford',
    category: 'bedford',
    categoryLabelEn: 'Bedford',
    categoryLabelUr: 'بیڈفورڈ',
    nameEnglish: 'Bedford Truck',
    nameUrdu: 'Bedford Truck',
    subtitleEnglish: 'Heavy 22-ton truck available in 14 ft "Rakat Rocket" and 16 ft "Tralo" bodies.',
    subtitleUrdu: '14 فٹ "Rakat Rocket" اور 16 فٹ "Tralo" باڈی میں دستیاب 22 ٹن بھاری کمرشل ٹرک۔',
    sizeBadgeEn: '14–16 ft • 22 Ton',
    sizeBadgeUr: '14–16 فٹ • 22 ٹن',
    bodySizeEn: '14–16 ft (14 ft "Rakat Rocket", 16 ft "Tralo")',
    bodySizeUr: '14–16 فٹ (14 فٹ "Rakat Rocket"، 16 فٹ "Tralo")',
    widthEn: '—',
    widthUr: '—',
    capacity: '22 Ton',
    capacityUrdu: '22 ٹن',
    dimensions: '14 ft ("Rakat Rocket") / 16 ft ("Tralo")',
    dimensionsUrdu: '14 فٹ ("Rakat Rocket") / 16 فٹ ("Tralo")',
    availability: 'main',
    bestForLineEn: 'Best for heavy commercial loads across Pakistan up to 22 tons.',
    bestForLineUr: 'بہترین برائے: پورے پاکستان میں 22 ٹن تک بھاری کمرشل لوڈ۔',
    idealForEnglish: [
      'Heavy machinery, steel bars & construction material',
      '14 ft "Rakat Rocket" & 16 ft "Tralo" options',
      'Long-haul Karachi Port & inter-provincial freight',
    ],
    idealForUrdu: [
      'بھاری مشینری، سریا اور تعمیراتی میٹریل',
      '14 فٹ "Rakat Rocket" اور 16 فٹ "Tralo" باڈی آپشن',
      'کراچی پورٹ اور بین الصوبائی لانگ ہال مال برداری',
    ],
    image: './images/fleet-bedford-heavy.webp',
    fallbackImage: './images/fleet-bedford-heavy.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-blue-700',
    altEnglish: 'Bedford Truck (14-16 ft, 22 Ton) - Warraich Goods Transport',
    altUrdu: 'Bedford Truck (14–16 فٹ، 22 ٹن) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
    isPrimaryPreview: true,
  },

  // Category D — Sample (fleet-sample-extended.webp)
  {
    id: 'sample',
    category: 'sample',
    categoryLabelEn: 'Sample',
    categoryLabelUr: 'سیمپل',
    nameEnglish: 'Sample Truck',
    nameUrdu: 'Sample Truck',
    subtitleEnglish: 'Medium-to-heavy 18-ton truck—a popular Pakistani cargo truck sized between Mazda and Bedford.',
    subtitleUrdu: '18 ٹن درمیانے سے بھاری کمرشل لوڈ کے لیے — مزدا اور بیڈفورڈ کے درمیان کی مقبول پاکستانی کارگو گاڑی۔',
    sizeBadgeEn: '18 Ton',
    sizeBadgeUr: '18 ٹن',
    bodySizeEn: '—',
    bodySizeUr: '—',
    widthEn: '—',
    widthUr: '—',
    capacity: '18 Ton',
    capacityUrdu: '18 ٹن',
    dimensions: 'Standard Sample body (18 Ton)',
    dimensionsUrdu: 'معیاری سیمپل باڈی (18 ٹن)',
    availability: 'main',
    bestForLineEn: 'Best for medium-to-heavy commercial, factory, and mandi loads across Pakistan.',
    bestForLineUr: 'بہترین برائے: پورے پاکستان میں درمیانے سے بھاری فیکٹری، منڈی اور کمرشل لوڈ۔',
    idealForEnglish: [
      'Medium-to-heavy factory cargo, drums & bulk sacks',
      'Grain, feed, fertilizer & textile bales',
      'Direct non-stop inter-provincial transport',
    ],
    idealForUrdu: [
      'درمیانے سے بھاری فیکٹری مال، ڈرمز اور بوریاں',
      'غلہ، فیڈ، کھاد اور ٹیکسٹائل بیلز',
      'براہ راست بین الصوبائی نان اسٹاپ ترسیل',
    ],
    image: './images/fleet-sample-extended.webp',
    fallbackImage: './images/fleet-sample-extended.webp',
    badgeEnglish: 'Main Offered',
    badgeUrdu: 'بنیادی گاڑی',
    tagColor: 'bg-indigo-700',
    altEnglish: 'Sample Truck (18 Ton commercial cargo) - Warraich Goods Transport',
    altUrdu: 'Sample Truck (18 ٹن کمرشل کارگو) - وڑائچ گڈز ٹرانسپورٹ کمپنی',
    isPrimaryPreview: true,
  },
];

// ============================================================================
// SINGLE SOURCE OF TRUTH FOR PAKISTAN CITIES & SERVICE HUBS
// Standalone Islamabad & Rawalpindi (no duplicate Rawalpindi / Islamabad entry)
// ============================================================================
export type ServiceAreaRegion = 'near-samundri' | 'punjab' | 'rest-of-pakistan';

export interface MasterCityEntry {
  id: string;
  nameUrdu: string;
  nameEnglish: string;
  dropdownUrdu: string;
  dropdownEnglish: string;
  region: ServiceAreaRegion;
  isServiceAreaHub: boolean;
  serviceAreaOrder?: number;
}

export const MASTER_CITIES: MasterCityEntry[] = [
  // Near Samundri (pickup cities & District Faisalabad)
  { id: 'samundri', nameUrdu: 'سمندری', nameEnglish: 'Samundri', dropdownUrdu: 'سمندری', dropdownEnglish: 'Samundri', region: 'near-samundri', isServiceAreaHub: true, serviceAreaOrder: 1 },
  { id: 'dijkot', nameUrdu: 'ڈجکوٹ', nameEnglish: 'Dijkot', dropdownUrdu: 'ڈجکوٹ', dropdownEnglish: 'Dijkot', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'mureed-wala', nameUrdu: 'مرید والا', nameEnglish: 'Mureedwala', dropdownUrdu: 'مرید والا', dropdownEnglish: 'Mureedwala', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'khiderwala', nameUrdu: 'کھدر والا', nameEnglish: 'Khiderwala', dropdownUrdu: 'کھدر والا', dropdownEnglish: 'Khiderwala', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'rajana', nameUrdu: 'رجانہ', nameEnglish: 'Rajana', dropdownUrdu: 'رجانہ', dropdownEnglish: 'Rajana', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'mamun-kanjan', nameUrdu: 'ماموں کانجن', nameEnglish: 'Mamun Kanjan', dropdownUrdu: 'ماموں کانجن', dropdownEnglish: 'Mamun Kanjan', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'kanjwani', nameUrdu: 'کنجوانی', nameEnglish: 'Kanjwani', dropdownUrdu: 'کنجوانی', dropdownEnglish: 'Kanjwani', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'gojra', nameUrdu: 'گوجرہ', nameEnglish: 'Gojra', dropdownUrdu: 'گوجرہ', dropdownEnglish: 'Gojra', region: 'near-samundri', isServiceAreaHub: true, serviceAreaOrder: 2 },
  { id: 'tandlianwala', nameUrdu: 'تاندلیانوالہ', nameEnglish: 'Tandlianwala', dropdownUrdu: 'تاندلیانوالہ', dropdownEnglish: 'Tandlianwala', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'toba-tek-singh', nameUrdu: 'ٹوبہ ٹیک سنگھ', nameEnglish: 'Toba Tek Singh', dropdownUrdu: 'ٹوبہ ٹیک سنگھ', dropdownEnglish: 'Toba Tek Singh', region: 'near-samundri', isServiceAreaHub: true, serviceAreaOrder: 3 },
  { id: 'jaranwala', nameUrdu: 'جڑانوالہ', nameEnglish: 'Jaranwala', dropdownUrdu: 'جڑانوالہ', dropdownEnglish: 'Jaranwala', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'kamalia', nameUrdu: 'کمالیہ', nameEnglish: 'Kamalia', dropdownUrdu: 'کمالیہ', dropdownEnglish: 'Kamalia', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'faisalabad', nameUrdu: 'فیصل آباد', nameEnglish: 'Faisalabad', dropdownUrdu: 'فیصل آباد', dropdownEnglish: 'Faisalabad', region: 'near-samundri', isServiceAreaHub: true, serviceAreaOrder: 4 },
  { id: 'chiniot', nameUrdu: 'چنیوٹ', nameEnglish: 'Chiniot', dropdownUrdu: 'چنیوٹ', dropdownEnglish: 'Chiniot', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'jhang', nameUrdu: 'جھنگ', nameEnglish: 'Jhang', dropdownUrdu: 'جھنگ', dropdownEnglish: 'Jhang', region: 'near-samundri', isServiceAreaHub: true, serviceAreaOrder: 5 },
  { id: 'sahiwal', nameUrdu: 'ساہیوال', nameEnglish: 'Sahiwal', dropdownUrdu: 'ساہیوال', dropdownEnglish: 'Sahiwal', region: 'near-samundri', isServiceAreaHub: false },
  { id: 'okara', nameUrdu: 'اوکاڑہ', nameEnglish: 'Okara', dropdownUrdu: 'اوکاڑہ', dropdownEnglish: 'Okara', region: 'near-samundri', isServiceAreaHub: false },

  // Punjab
  { id: 'lahore', nameUrdu: 'لاہور', nameEnglish: 'Lahore', dropdownUrdu: 'لاہور', dropdownEnglish: 'Lahore', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 6 },
  { id: 'sheikhupura', nameUrdu: 'شیخوپورہ', nameEnglish: 'Sheikhupura', dropdownUrdu: 'شیخوپورہ', dropdownEnglish: 'Sheikhupura', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 7 },
  { id: 'gujranwala', nameUrdu: 'گوجرانوالہ', nameEnglish: 'Gujranwala', dropdownUrdu: 'گوجرانوالہ', dropdownEnglish: 'Gujranwala', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 8 },
  { id: 'sialkot', nameUrdu: 'سیالکوٹ', nameEnglish: 'Sialkot', dropdownUrdu: 'سیالکوٹ', dropdownEnglish: 'Sialkot', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 13 },
  { id: 'gujrat', nameUrdu: 'گجرات', nameEnglish: 'Gujrat', dropdownUrdu: 'گجرات', dropdownEnglish: 'Gujrat', region: 'punjab', isServiceAreaHub: false },
  { id: 'kasur', nameUrdu: 'قصور', nameEnglish: 'Kasur', dropdownUrdu: 'قصور', dropdownEnglish: 'Kasur', region: 'punjab', isServiceAreaHub: false },
  { id: 'hafizabad', nameUrdu: 'حافظ آباد', nameEnglish: 'Hafizabad', dropdownUrdu: 'حافظ آباد', dropdownEnglish: 'Hafizabad', region: 'punjab', isServiceAreaHub: false },
  { id: 'narowal', nameUrdu: 'نارووال', nameEnglish: 'Narowal', dropdownUrdu: 'نارووال', dropdownEnglish: 'Narowal', region: 'punjab', isServiceAreaHub: false },
  { id: 'wazirabad', nameUrdu: 'وزیرآباد', nameEnglish: 'Wazirabad', dropdownUrdu: 'وزیرآباد', dropdownEnglish: 'Wazirabad', region: 'punjab', isServiceAreaHub: false },
  { id: 'sargodha', nameUrdu: 'سرگودھا', nameEnglish: 'Sargodha', dropdownUrdu: 'سرگودھا', dropdownEnglish: 'Sargodha', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 9 },
  { id: 'multan', nameUrdu: 'ملتان', nameEnglish: 'Multan', dropdownUrdu: 'ملتان', dropdownEnglish: 'Multan', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 10 },
  { id: 'pakpattan', nameUrdu: 'پاکپتن', nameEnglish: 'Pakpattan', dropdownUrdu: 'پاکپتن', dropdownEnglish: 'Pakpattan', region: 'punjab', isServiceAreaHub: false },
  { id: 'vehari', nameUrdu: 'وہاڑی', nameEnglish: 'Vehari', dropdownUrdu: 'وہاڑی', dropdownEnglish: 'Vehari', region: 'punjab', isServiceAreaHub: false },
  { id: 'khanewal', nameUrdu: 'خانیوال', nameEnglish: 'Khanewal', dropdownUrdu: 'خانیوال', dropdownEnglish: 'Khanewal', region: 'punjab', isServiceAreaHub: false },
  { id: 'bahawalpur', nameUrdu: 'بہاولپور', nameEnglish: 'Bahawalpur', dropdownUrdu: 'بہاولپور', dropdownEnglish: 'Bahawalpur', region: 'punjab', isServiceAreaHub: false },
  { id: 'rahim-yar-khan', nameUrdu: 'رحیم یار خان', nameEnglish: 'Rahim Yar Khan', dropdownUrdu: 'رحیم یار خان', dropdownEnglish: 'Rahim Yar Khan', region: 'punjab', isServiceAreaHub: false },
  { id: 'dera-ghazi-khan', nameUrdu: 'ڈیرہ غازی خان', nameEnglish: 'Dera Ghazi Khan', dropdownUrdu: 'ڈیرہ غازی خان', dropdownEnglish: 'Dera Ghazi Khan', region: 'punjab', isServiceAreaHub: false },
  { id: 'muzaffargarh', nameUrdu: 'مظفرگڑھ', nameEnglish: 'Muzaffargarh', dropdownUrdu: 'مظفرگڑھ', dropdownEnglish: 'Muzaffargarh', region: 'punjab', isServiceAreaHub: false },
  { id: 'mianwali', nameUrdu: 'میانوالی', nameEnglish: 'Mianwali', dropdownUrdu: 'میانوالی', dropdownEnglish: 'Mianwali', region: 'punjab', isServiceAreaHub: false },
  { id: 'bhakkar', nameUrdu: 'بھکر', nameEnglish: 'Bhakkar', dropdownUrdu: 'بھکر', dropdownEnglish: 'Bhakkar', region: 'punjab', isServiceAreaHub: false },
  { id: 'jhelum', nameUrdu: 'جہلم', nameEnglish: 'Jhelum', dropdownUrdu: 'جہلم', dropdownEnglish: 'Jhelum', region: 'punjab', isServiceAreaHub: false },
  { id: 'attock', nameUrdu: 'اٹک', nameEnglish: 'Attock', dropdownUrdu: 'اٹک', dropdownEnglish: 'Attock', region: 'punjab', isServiceAreaHub: false },
  { id: 'rawalpindi', nameUrdu: 'راولپنڈی', nameEnglish: 'Rawalpindi', dropdownUrdu: 'راولپنڈی', dropdownEnglish: 'Rawalpindi', region: 'punjab', isServiceAreaHub: true, serviceAreaOrder: 11 },

  // Rest of Pakistan
  { id: 'islamabad', nameUrdu: 'اسلام آباد', nameEnglish: 'Islamabad', dropdownUrdu: 'اسلام آباد', dropdownEnglish: 'Islamabad', region: 'rest-of-pakistan', isServiceAreaHub: true, serviceAreaOrder: 12 },
  { id: 'karachi', nameUrdu: 'کراچی', nameEnglish: 'Karachi', dropdownUrdu: 'کراچی', dropdownEnglish: 'Karachi', region: 'rest-of-pakistan', isServiceAreaHub: true, serviceAreaOrder: 14 },
  { id: 'hyderabad', nameUrdu: 'حیدرآباد', nameEnglish: 'Hyderabad', dropdownUrdu: 'حیدرآباد', dropdownEnglish: 'Hyderabad', region: 'rest-of-pakistan', isServiceAreaHub: false },
  { id: 'sukkur', nameUrdu: 'سکھر', nameEnglish: 'Sukkur', dropdownUrdu: 'سکھر', dropdownEnglish: 'Sukkur', region: 'rest-of-pakistan', isServiceAreaHub: false },
  { id: 'peshawar', nameUrdu: 'پشاور', nameEnglish: 'Peshawar', dropdownUrdu: 'پشاور', dropdownEnglish: 'Peshawar', region: 'rest-of-pakistan', isServiceAreaHub: true, serviceAreaOrder: 15 },
  { id: 'mardan', nameUrdu: 'مردان', nameEnglish: 'Mardan', dropdownUrdu: 'مردان', dropdownEnglish: 'Mardan', region: 'rest-of-pakistan', isServiceAreaHub: false },
  { id: 'abbottabad', nameUrdu: 'ایبٹ آباد', nameEnglish: 'Abbottabad', dropdownUrdu: 'ایبٹ آباد', dropdownEnglish: 'Abbottabad', region: 'rest-of-pakistan', isServiceAreaHub: false },
  { id: 'quetta', nameUrdu: 'کوئٹہ', nameEnglish: 'Quetta', dropdownUrdu: 'کوئٹہ', dropdownEnglish: 'Quetta', region: 'rest-of-pakistan', isServiceAreaHub: false },
  { id: 'gilgit', nameUrdu: 'گلگت', nameEnglish: 'Gilgit', dropdownUrdu: 'گلگت و بلتستان', dropdownEnglish: 'Gilgit & Baltistan', region: 'rest-of-pakistan', isServiceAreaHub: false },
];

const RATE_CALCULATOR_CITY_IDS: string[] = [
  'samundri', 'kamalia', 'faisalabad', 'lahore', 'sheikhupura', 'karachi', 'islamabad',
  'rawalpindi', 'multan', 'gujranwala', 'sialkot', 'peshawar', 'quetta',
  'sargodha', 'sahiwal', 'okara', 'pakpattan', 'toba-tek-singh', 'gojra',
  'jaranwala', 'tandlianwala', 'dijkot', 'mureed-wala', 'khiderwala',
  'rajana', 'mamun-kanjan', 'kanjwani', 'chiniot', 'jhang', 'rahim-yar-khan',
  'bahawalpur', 'vehari', 'khanewal', 'dera-ghazi-khan', 'muzaffargarh',
  'mianwali', 'bhakkar', 'kasur', 'gujrat', 'hafizabad', 'narowal',
  'wazirabad', 'jhelum', 'attock', 'sukkur', 'hyderabad', 'abbottabad',
  'mardan', 'gilgit',
];

export const SERVICE_AREAS: ServiceAreaCity[] = MASTER_CITIES
  .filter((c) => c.isServiceAreaHub)
  .sort((a, b) => (a.serviceAreaOrder ?? 99) - (b.serviceAreaOrder ?? 99))
  .map((c) => ({
    id: c.id,
    nameUrdu: c.nameUrdu,
    nameEnglish: c.nameEnglish,
    descriptionUrdu: 'مال کی بکنگ اور ٹرانسپورٹ سروس دستیاب ہے',
    descriptionEnglish: 'Goods booking and transport service available',
    phone: COMPANY_INFO.phone1,
    phoneRaw: COMPANY_INFO.phoneRaw1,
    whatsappUrl: `https://wa.me/${COMPANY_INFO.whatsappNumber}`,
  }));

export const PAKISTAN_CITIES: { id: string; urdu: string; en: string }[] = RATE_CALCULATOR_CITY_IDS
  .map((id) => MASTER_CITIES.find((c) => c.id === id)!)
  .filter(Boolean)
  .map((c) => ({ id: c.id, urdu: c.dropdownUrdu, en: c.dropdownEnglish }));

export const PICKUP_CITIES: MasterCityEntry[] = PICKUP_CITY_IDS
  .map((id) => MASTER_CITIES.find((c) => c.id === id)!)
  .filter(Boolean);

export const OTHER_CITY_ID = 'other';

export function cityLabelById(id: string, isUrdu: boolean, otherName = ''): string {
  if (id === OTHER_CITY_ID) {
    return otherName.trim() || (isUrdu ? 'دیگر شہر' : 'Other city');
  }
  const city = MASTER_CITIES.find((c) => c.id === id);
  if (!city) return id;
  return isUrdu ? city.dropdownUrdu : city.dropdownEnglish;
}

export function isValidCityId(id: string | undefined | null): id is string {
  return Boolean(id) && (id === OTHER_CITY_ID || MASTER_CITIES.some((c) => c.id === id));
}

export function isValidVehicleId(id: string | undefined | null): id is string {
  return Boolean(id) && FLEET_DATA.some((v) => v.id === id);
}

export function isValidGoodsTypeId(id: string | undefined | null): id is string {
  return Boolean(id) && GOODS_TYPES.some((g) => g.id === id);
}

export const GOODS_TYPES = [
  { id: 'agri', urdu: 'زرعی اجناس (گندم، چاول، مکئی، کپاس، چارہ - فل گاڑی)', en: 'Agricultural Produce (Full Truckload)' },
  { id: 'industrial', urdu: 'صنعتی و ملز کا سامان (کپڑا، دھاگہ، فیکٹری مال - فل لوڈ)', en: 'Industrial & Mill Cargo (Dedicated FTL)' },
  { id: 'machinery', urdu: 'مشینری و ہیوی ہارڈ ویئر (مکمل ٹرک)', en: 'Heavy Machinery & Hardware (FTL)' },
  { id: 'construction', urdu: 'تعمیراتی سامان و لوہا/اسٹیل (بلک فل لوڈ)', en: 'Construction Materials & Steel (Full Load)' },
  { id: 'household', urdu: 'گھریلو سامان و فرنیچر (مخصوص وقف گاڑی)', en: 'Complete Household Shifting (Dedicated Truck)' },
  { id: 'office', urdu: 'دفتری منتقلی و فرنیچر (فل گاڑی)', en: 'Office Relocation (Dedicated Truck)' },
  { id: 'general', urdu: 'دیگر تجارتی مال (مکمل گاڑی بکنگ)', en: 'General Dedicated Freight (FTL Only)' },
];

export const CORPORATE_CREDENTIALS = {
  registeredName: 'Warraich Goods Transport Company',
  registeredNameUrdu: 'وڑائچ گڈز ٹرانسپورٹ کمپنی',
  ntn: '7779394-1',
  fbrStatus: 'Active Taxpayer / FBR Registered',
  fbrStatusUrdu: 'ایکٹو ٹیکس پیئر / ایف بی آر تصدیق شدہ',
  entityType: 'Commercial Goods Carrier & Fleet Hauler',
  entityTypeUrdu: 'رجسٹرڈ کمرشل گڈز فارورڈر و فلیٹ کیریئر',
  proprietor: 'Zahdan Nasar Warraich',
  proprietorUrdu: 'زاہدان نصر وڑائچ',
  officialEmail: 'warraichgoods43@gmail.com',
  officialPhones: ['0300-5370443'],
  serviceCoverage: `Office: Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, District Faisalabad. ${SERVICE_MODEL_EN}`,
  serviceCoverageUrdu: `دفتر: اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300، ضلع فیصل آباد۔ ${SERVICE_MODEL_UR}`,
  servicePhilosophy: `Careful handling, clear bilty records, fair confirmed rates, and reliable dispatch (Serving since ${FOUNDED_YEAR})`,
  servicePhilosophyUrdu: 'محفوظ ہینڈلنگ، شفاف بلٹی ریکارڈ، مناسب کنفرم ریٹ اور بروقت سروس',
  invoicingFeatures: [
    { titleEn: 'Official Tax Invoicing', titleUr: 'باقاعدہ ٹیکس انوائسنگ', descEn: 'Formal invoices with NTN: 7779394-1 for registered companies and withholding tax records.', descUr: 'کارپوریٹ ٹیکس قوانین کے مطابق رجسٹرڈ NTN کے ساتھ شفاف انوائس۔' },
    { titleEn: 'Computerized Weighbridge Slip', titleUr: 'کمپیوٹرائزڈ کانٹا پرچی', descEn: 'Computer scale weight slips provided right after loading to meet highway weight rules.', descUr: 'لوڈنگ کے فوری بعد سرکاری کانٹا پرچی اور ایکسل لوڈ قوانین کی پاسداری۔' },
    { titleEn: 'Official Bilti & Signed POD', titleUr: 'سرکاری بلٹی اور دستخط شدہ POD', descEn: 'Written bilty receipt and stamped Proof of Delivery (POD) returned for every load.', descUr: 'باقاعدہ ٹرانسپورٹ بلٹی اور منزل پر وصول کنندہ کی مہر و دستخط شدہ رسید۔' },
    { titleEn: 'Pre-Trip Vehicle Inspection', titleUr: 'روانگی سے قبل گاڑی کی جانچ', descEn: 'Truck condition, tires, and tie-downs are checked before each journey.', descUr: 'ہائی وے روانگی سے قبل ٹرک، ٹائرز اور ترپال کی مکمل جانچ۔' },
    { titleEn: 'Licensed Commercial Drivers', titleUr: 'لائسنس یافتہ تجربہ کار ڈرائیورز', descEn: 'Valid commercial driving license and years of experience on Pakistan highways.', descUr: 'کمرشل ڈرائیونگ لائسنس اور ہائی وے کا طویل تجربہ۔' },
    { titleEn: 'Waterproof Tarpaulins', titleUr: 'مضبوط واٹر پروف ترپال', descEn: 'Heavy waterproof covers protect your goods from rain and road dust.', descUr: 'بارش اور گرد و غبار سے بچاؤ کے لیے واٹر پروف ترپال۔' },
  ],
  corporateContractPerks: [
    { titleEn: 'Monthly & Yearly Rate Agreements', titleUr: 'سالانہ و ماہانہ ریٹ کنٹریکٹس', descEn: 'Steady agreed rates with priority truck booking even during busy harvest or mill seasons.', descUr: 'سیزنل تیزی کے دوران بھی گاڑیوں کی ترجیحی دستیابی اور متفقہ ریٹس۔' },
    { titleEn: 'Dedicated Truck Allocation', titleUr: 'مخصوص فلیٹ کی فراہمی', descEn: 'Dedicated Shahzor, JAC, Mazda (12–20 ft), Bedford (22 Ton), or Sample (18 Ton) trucks set aside for your regular routes.', descUr: 'آپ کے باقاعدہ روٹس کے لیے مخصوص گاڑیاں اور ڈرائیورز۔' },
    { titleEn: 'Direct Owner Contact', titleUr: 'مخصوص اکاؤنٹ مینیجر', descEn: 'Direct phone contact with proprietor Zahdan Nasar Warraich for quick decisions and scheduled dispatches.', descUr: 'براہ راست پروپرائٹر کے ساتھ فوری کوآرڈینیشن اور بروقت رسپانس۔' },
    { titleEn: 'Flexible Bank Payment Terms', titleUr: 'کارپوریٹ پیمنٹ و کریڈٹ ٹرمز', descEn: 'Bank transfer billing and agreed credit terms for regular registered companies.', descUr: 'رجسٹرڈ وینڈر کمپنیوں کے لیے باقاعدہ بینک ٹرانسفر اور منظور شدہ کریڈٹ شرائط۔' },
  ],
  corporateSectors: [
    { nameEn: 'Textile & Spinning Mills', nameUr: 'ٹیکسٹائل و اسپننگ ملز', detailsEn: 'Yarn cones, finished fabric, grey cloth & raw cotton across Faisalabad, Lahore, and Karachi Port.', detailsUr: 'دھاگہ، کپڑا، گرے کلوتھ اور کاٹن بیلز کی کراچی پورٹ اور ملکی منڈیوں میں ترسیل۔' },
    { nameEn: 'Agricultural Traders & Mandis', nameUr: 'زرعی غلہ منڈی و آڑھتی', detailsEn: 'Wheat, corn, rice, cottonseeds, and fodder moved dry under double waterproof tarpaulins.', detailsUr: 'گندم، مکئی، چاول اور کھاد کی بلک ترسیل پنجاب، سندھ، کے پی کے اور ملک بھر کے تمام روٹس پر۔' },
    { nameEn: 'Construction & Steel Infrastructure', nameUr: 'تعمیراتی میٹریل و اسٹیل', detailsEn: 'Steel bars, cement bags, PVC pipes, and marble slabs carried on heavy Bedford (22 Ton) and Sample (18 Ton) trucks.', detailsUr: 'سیمنٹ، سریا، پائپ اور صنعتی ہارڈ ویئر کی بھاری Bedford (22 ٹن) اور Sample (18 ٹن) ٹرکوں پر لوڈنگ۔' },
    { nameEn: 'Flour, Sugar & Food Processing Plants', nameUr: 'فلور، شوگر و فوڈ ملز', detailsEn: 'Sugar bags, flour sacks, cartons, and poultry feed moved cleanly in dedicated trucks.', detailsUr: 'چینی، آٹا، پیکجنگ گتے اور پولٹری فیڈ کی صاف ستھری اور محفوظ FTL ترسیل۔' },
  ],
};
