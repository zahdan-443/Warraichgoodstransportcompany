export type CorridorLayoutVariant =
  | 'hub-hq'
  | 'national-ftl'
  | 'long-haul'
  | 'express-corridor'
  | 'shifting-corridor';

export type CorridorVehicleId = 'shehzore' | 'mazda' | 'sample' | 'bedford';

export interface CorridorFaq {
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export interface CorridorSection {
  headingEn: string;
  headingUr: string;
  bodyEn: string[];
  bodyUr: string[];
}

export interface CorridorSeoEntry {
  slug: string;
  path: string;
  layoutVariant: CorridorLayoutVariant;
  leadVehicleId: CorridorVehicleId;
  titleEn: string;
  titleUr: string;
  metaTitle: string;
  metaDescription: string;
  badgeEn: string;
  badgeUr: string;
  h1En: string;
  h1Ur: string;
  heroSummaryEn: string;
  heroSummaryUr: string;
  originId: string;
  destinationId: string;
  highwayEn: string;
  highwayUr: string;
  transitEn: string;
  transitUr: string;
  distanceEn: string;
  distanceUr: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  shortLinkLabelEn: string;
  shortLinkLabelUr: string;
  highlightsTitleEn: string;
  highlightsTitleUr: string;
  highlightsEn: string[];
  highlightsUr: string[];
  cargoTitleEn: string;
  cargoTitleUr: string;
  cargoTagsEn: string[];
  cargoTagsUr: string[];
  checkpointsTitleEn: string;
  checkpointsTitleUr: string;
  checkpointsEn: string[];
  checkpointsUr: string[];
  twoWayNoteEn: string;
  twoWayNoteUr: string;
  specLabelEn: string;
  specLabelUr: string;
  fleetHeadingEn: string;
  fleetHeadingUr: string;
  sections: CorridorSection[];
  faqs: CorridorFaq[];
  relatedSlugs: string[];
  expectedText: string;
}

export const CORRIDOR_SEO_PAGES: CorridorSeoEntry[] = [
  {
    slug: 'goods-transport-faisalabad-samundri',
    path: '/goods-transport-faisalabad-samundri',
    layoutVariant: 'hub-hq',
    leadVehicleId: 'mazda',
    titleEn: 'Samundri & Faisalabad Transport',
    titleUr: 'سمندری اور فیصل آباد گڈز ٹرانسپورٹ',
    metaTitle: 'Goods Transport Samundri & Faisalabad | Warraich Goods',
    metaDescription:
      'Trusted goods transport in Samundri & Faisalabad since 2008. Book full Shahzore, Mazda, Sample & Bedford trucks near 466 Chowk. Call 0300-5370443.',
    badgeEn: 'Head Office Dispatch · Okara - Faisalabad Rd, 466 Chowk, Samundri · Since 2008',
    badgeUr: 'مرکزی دفتر سمندری · اوکاڑہ - فیصل آباد روڈ، 466 چوک · 2008 سے',
    h1En: 'Goods Transport in Samundri & Faisalabad',
    h1Ur: 'سمندری اور فیصل آباد میں بااعتماد گڈز ٹرانسپورٹ',
    heroSummaryEn:
      'Operating directly from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, Warraich Goods Transport Company dispatches dedicated Shahzore, Mazda, Sample, and Bedford trucks across Samundri and its 50 km belt — Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, Kanjwani, Gojra, and Tandlianwala — plus District Faisalabad and 42+ Pakistani cities.',
    heroSummaryUr:
      'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 میں واقع ہمارے مرکزی دفتر سے سمندری اور اس کے 50 کلومیٹر کے قریبی علاقوں — ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ اور تاندلیانوالہ — سمیت ضلع فیصل آباد اور ملک کے 42+ شہروں کے لیے شہزور، مزدا، سیمپل اور بیڈفورڈ فل ٹرک لوڈ سروس دستیاب ہے۔',
    originId: 'samundri',
    destinationId: 'faisalabad',
    highwayEn: 'Faisalabad-Samundri Road, Rajhana-Gojra Road, M-3 & M-4 Interchange',
    highwayUr: 'فیصل آباد سمندری روڈ، رجانہ گوجرہ روڈ، M-3 اور M-4 انٹرچینج',
    transitEn: '45 Mins – 1.5 Hrs (50 km Belt) / Same-Day Punjab',
    transitUr: '45 منٹ تا 1.5 گھنٹہ (50 کلومیٹر سرکل) / سیم ڈے پنجاب',
    distanceEn: '50 km Samundri–Faisalabad Belt',
    distanceUr: '50 کلومیٹر سمندری تا فیصل آباد کوریڈور',
    image: 'images/cargo-textile-industrial-supplies.webp',
    imageAltEn: 'Textile and industrial cargo loading in Samundri and Faisalabad by Warraich Goods',
    imageAltUr: 'سمندری اور فیصل آباد میں ٹیکسٹائل اور صنعتی کارگو لوڈنگ',
    shortLinkLabelEn: 'Samundri & Faisalabad',
    shortLinkLabelUr: 'سمندری و فیصل آباد',
    highlightsTitleEn: 'Samundri Head-Office Dispatch Standards',
    highlightsTitleUr: 'سمندری ہیڈ آفس ڈسپیچ کی نمایاں خصوصیات',
    highlightsEn: [
      'Walk-in dispatch desk at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 — direct vehicle inspection before departure',
      'Fast 50 km truck positioning across Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, Kanjwani, Gojra & Tandlianwala',
      'Direct factory loading in Khurrianwala, M-3 Industrial City, Sargodha Road, Small Industrial Estate & Ghalla Mandi',
      'Active FBR taxpayer (NTN 7779394-1) with numbered bilties, computer scale slips & zero parcel mixing',
    ],
    highlightsUr: [
      'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 میں باقاعدہ دفتر — روانگی سے قبل گاڑی کا خود معائنہ',
      '50 کلومیٹر کے دائرے میں ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ و تاندلیانوالہ میں فوری پک اپ',
      'کھرڑیانوالہ، M-3 انڈسٹریل سٹی، سرگودھا روڈ، اسمال انڈسٹریل اسٹیٹ اور غلہ منڈی سے براہِ راست لوڈنگ',
      'ایف بی آر رجسٹرڈ کیریئر (NTN 7779394-1) مع تحریری بلٹی، کانٹا پرچی اور پارسل مکسنگ سے پاک سروس',
    ],
    cargoTitleEn: 'Faisalabad & Samundri Cargo Specialties',
    cargoTitleUr: 'فیصل آباد اور سمندری کے اہم کارگو آئٹمز',
    cargoTagsEn: [
      'Cotton Bales & Yarn Cones',
      'Grey Cloth & Finished Textiles',
      'Wheat, Corn & Mandi Grains',
      'Flour, Sugar & Poultry Feed',
      'Home & Office Shifting',
      'Steel, Pipes & Hardware',
    ],
    cargoTagsUr: [
      'روئی کی گانٹھیں اور دھاگہ',
      'گرے کلوتھ اور تیار کپڑا',
      'گندم، مکئی اور زرعی اجناس',
      'آٹا، چینی اور پولٹری فیڈ',
      'گھریلو و دفتری سامان شفٹنگ',
      'لوہا، پائپ اور ہارڈ ویئر',
    ],
    checkpointsTitleEn: 'Samundri 50 km Radius & Faisalabad Loading Zones',
    checkpointsTitleUr: 'سمندری 50 کلومیٹر سرکل و ضلع فیصل آباد کے لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300',
      'Dijkot, Khiderwala & Tandlianwala Road Belt',
      'Mureed Wala (Mureedwala), Rajana (Rajhana) & Mamun Kanjan (Manukanjam)',
      'Kanjwani, Samundri Ghalla Mandi & Gojra Agri Hub',
      'Khurrianwala & M-3 Industrial City (FIEDMC)',
      'Sargodha Road, Small Industrial Estate & Makkuana Bypass',
    ],
    checkpointsUr: [
      'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300',
      'ڈجکوٹ، خدر والا اور تاندلیانوالہ روڈ بیلٹ',
      'مریدوالا، رجانہ اور ماموں کانجن (Mamun Kanjan / Manukanjam)',
      'کنجوانی، سمندری غلہ منڈی اور گوجرہ زرعی مرکز',
      'کھرڑیانوالہ اور M-3 انڈسٹریل سٹی (FIEDMC)',
      'سرگودھا روڈ، اسمال انڈسٹریل اسٹیٹ اور مکوانہ بائی پاس',
    ],
    twoWayNoteEn:
      'Direct pickups across Samundri, Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, Kanjwani & Faisalabad plus nationwide dispatch and return backhauls into 466 Chowk.',
    twoWayNoteUr:
      'سمندری، ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی اور فیصل آباد سے براہِ راست لوڈنگ کے ساتھ ملک بھر میں روانگی اور 466 چوک سمندری واپسی لوڈ کی مکمل سہولت۔',
    specLabelEn:
      'Physical office hours: Mon–Sun 9:00 AM – 6:00 PM · WhatsApp dispatch inquiries accepted 24/7 on 0300-5370443.',
    specLabelUr:
      'دفتری اوقات: پیر تا اتوار صبح 9:00 تا شام 6:00 بجے · 0300-5370443 پر واٹس ایپ انکوائری 24/7 دستیاب ہے۔',
    fleetHeadingEn: 'Samundri & Faisalabad Commercial Truck Lineup',
    fleetHeadingUr: 'سمندری اور فیصل آباد کے لیے ہماری 4 کمرشل گاڑیاں',
    sections: [
      {
        headingEn: '01. Walk-In Dispatch Desk at 466 Chowk & 50 km Samundri Belt',
        headingUr: '01. سمندری 466 چوک دفتر اور 50 کلومیٹر گردونواح کا ڈسپیچ نظام',
        bodyEn: [
          'Since 2008, traders, textile factories, grain brokers, and families in Samundri and Faisalabad have relied on Warraich Goods Transport Company for straightforward, punctual truck booking. Unlike remote brokers who forward calls without seeing the vehicle, our team operates physically from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 — allowing us to inspect tires, tie-downs, and tarpaulins face-to-face before departure.',
          'Directly connected within a 50 km radius to Dijkot, Mureed Wala (Mureedwala), Khiderwala, Rajana (Rajhana), Mamun Kanjan (Mamunkanjan / Manukanjam), Kanjwani, Gojra, and Tandlianwala—as well as Faisalabad’s industrial belt—our four dedicated truck classes cover short farm-to-factory runs and 1,200 km Karachi Port hauls with zero mixed parcels.',
        ],
        bodyUr: [
          '2008 سے سمندری اور فیصل آباد کے تاجر، ٹیکسٹائل ملز، غلہ منڈی کے آڑھتی اور گھریلو صارفین وڑائچ گڈز ٹرانسپورٹ کمپنی پر اعتماد کرتے ہیں۔ ہم اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 میں اپنے دفتر سے گاڑیاں خود چیک کر کے روانہ کرتے ہیں۔',
          'سمندری سے 50 کلومیٹر کے اندر براہِ راست منسلک شہروں ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ اور تاندلیانوالہ سمیت ضلع فیصل آباد کے صنعتی مراکز کے لیے ہماری چاروں گاڑیاں لوکل فیکٹری ٹرپس اور کراچی پورٹ تک کے لانگ ہال روٹس پر روزانہ دستیاب رہتی ہیں۔',
        ],
      },
      {
        headingEn: '02. Textile Mills, Industrial Estates & Neighboring Mandi Coverage',
        headingUr: '02. ٹیکسٹائل ملز، انڈسٹریل اسٹیٹس اور قریبی غلہ منڈیوں کی کوریج',
        bodyEn: [
          'Faisalabad’s export and domestic mills operate on strict gate-pass cut-offs. We deploy clean Mazda 6-Wheelers and Extended Sample bodies across Khurrianwala Industrial Zone, M-3 Industrial City (FIEDMC), Chak Jhumra, Sargodha Road, Jhang Road, Abdullahpur, and Makkuana Bypass.',
          'Across Samundri, Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, Kanjwani, Gojra, and Tandlianwala mandis, commodity traders and growers load wheat, maize, rice, cotton bales, fertilizer, and poultry feed onto tarpaulin-sealed trucks verified immediately on authorized computer weighbridges.',
        ],
        bodyUr: [
          'فیصل آباد کی ٹیکسٹائل انڈسٹری میں گیٹ پاس اور ٹائم کی پابندی نہایت اہم ہے۔ ہم کھرڑیانوالہ، M-3 انڈسٹریل سٹی، چک جھمرہ، سرگودھا روڈ، جھنگ روڈ اور مکوانہ بائی پاس سے بروقت لوڈنگ دیتے ہیں۔',
          'سمندری، ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ اور تاندلیانوالہ کی غلہ منڈیوں اور فارمز سے گندم، مکئی، کپاس، کھاد اور فیڈ کی لوڈنگ کے فوراً بعد کمپیوٹرائزڈ کانٹا پرچی حاصل کی جاتی ہے۔',
        ],
      },
      {
        headingEn: '03. Active FBR Tax Billing & Signed Proof of Delivery',
        headingUr: '03. ایف بی آر ٹیکس بلنگ اور دستخط شدہ رسید (POD)',
        bodyEn: [
          'Corporate procurement teams need compliant documentation for withholding tax and audit files. Operating as an active FBR taxpayer (NTN: 7779394-1), Warraich Goods issues numbered written bilties carrying verified driver CNIC, mobile contact, freight terms, and computer scale slips.',
          'Once unloaded at the destination godown or residence, stamped Proof of Delivery (POD) confirmation is shared via WhatsApp for complete peace of mind.',
        ],
        bodyUr: [
          'کارپوریٹ اداروں اور ملز کے لیے NTN 7779394-1 کے تحت باقاعدہ ٹیکس انوائس، ڈرائیور کا شناختی کارڈ و نمبر اور تحریری بلٹی جاری کی جاتی ہے۔',
          'منزل پر مال اترنے کے بعد وصول کنندہ کی مہر اور دستخط شدہ رسید (POD) واٹس ایپ پر بھیج دی جاتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Where is your goods transport office located in Samundri?',
        questionUr: 'سمندری میں آپ کا گڈز ٹرانسپورٹ دفتر کہاں واقع ہے؟',
        answerEn:
          'Our office is at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, District Faisalabad. Office hours are Monday to Sunday, 9:00 AM – 6:00 PM, and WhatsApp inquiries on 0300-5370443 are accepted 24/7.',
        answerUr:
          'ہمارا دفتر اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 ضلع فیصل آباد میں واقع ہے۔ دفتری اوقات پیر تا اتوار صبح 9:00 تا شام 6:00 بجے ہیں اور 0300-5370443 پر واٹس ایپ انکوائری 24/7 دستیاب ہے۔',
      },
      {
        questionEn: 'Do you pick up cargo and home shifting from Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, and Kanjwani?',
        questionUr: 'کیا آپ ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن اور کنجوانی سے بھی ٹرک پک اپ دیتے ہیں؟',
        answerEn:
          'Yes. Because all of these towns lie within a 20 to 50 km radius of our 466 Chowk office, we dispatch dedicated Shahzore, Mazda, Sample, and Bedford trucks directly to Dijkot, Mureed Wala (Mureedwala), Khiderwala, Rajana (Rajhana), Mamun Kanjan (Mamunkanjan / Manukanjam), Kanjwani, Gojra, and Tandlianwala for grain loads, factory cargo, and house shifting.',
        answerUr:
          'جی ہاں، ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ اور تاندلیانوالہ سمندری سے 20 تا 50 کلومیٹر کے اندر واقع ہیں، اس لیے ہم ان تمام قصبوں اور دیہات سے زرعی اجناس، تجارتی کارگو اور گھریلو شفٹنگ کے لیے براہِ راست مکمل گاڑی فراہم کرتے ہیں۔',
      },
      {
        questionEn: 'How quickly can a truck reach a Faisalabad factory or Samundri mandi?',
        questionUr: 'فیصل آباد فیکٹری یا سمندری کے قریبی علاقوں میں گاڑی کتنی دیر میں پہنچتی ہے؟',
        answerEn:
          'For Samundri, Dijkot, Khiderwala, Mureed Wala, Rajana, Mamun Kanjan, Kanjwani, Gojra, and Faisalabad industrial zones, Shahzore pickups and Mazda trucks are typically positioned within 1 to 3 hours depending on schedule.',
        answerUr:
          'سمندری، ڈجکوٹ، خدر والا، مریدوالا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ اور فیصل آباد کے صنعتی علاقوں میں شہزور اور مزدا گاڑیاں عموماً 1 سے 3 گھنٹوں میں لوڈنگ کے لیے پہنچ جاتی ہیں۔',
      },
      {
        questionEn: 'Do you provide FBR NTN invoices and weighbridge slips?',
        questionUr: 'کیا آپ ایف بی آر این ٹی این انوائس اور کانٹا پرچی دیتے ہیں؟',
        answerEn:
          'Yes. We provide official bilty receipts, NTN 7779394-1 billing details for registered firms, and computerized weighbridge slips immediately after loading.',
        answerUr:
          'جی ہاں، ہم رجسٹرڈ کمپنیوں کو NTN 7779394-1 بلنگ، تحریری بلٹی اور لوڈنگ کے فوری بعد کمپیوٹرائزڈ کانٹا پرچی فراہم کرتے ہیں۔',
      },
      {
        questionEn: 'Which truck sizes are available for Samundri goods transport?',
        questionUr: 'سمندری گڈز ٹرانسپورٹ کے لیے کون کون سی گاڑیاں دستیاب ہیں؟',
        answerEn:
          'We operate 4 truck categories: Shahzore Pickup (1–3.5 tons), Mazda 6-Wheeler (4–10 tons), Sample Extended (8–16 tons), and Bedford Heavy (15–28+ tons).',
        answerUr:
          'ہمارے پاس 4 گاڑیاں دستیاب ہیں: شہزور پک اپ (1 تا 3.5 ٹن)، مزدا 6 وہیلر (4 تا 10 ٹن)، سیمپل ٹرک (8 تا 16 ٹن) اور بیڈفورڈ ہیوی (15 تا 28+ ٹن)۔',
      },
    ],
    relatedSlugs: [
      'full-truckload-services-pakistan',
      'lahore-to-samundri',
      'karachi-to-samundri',
      'multan-to-samundri',
    ],
    expectedText: 'Goods Transport in Samundri & Faisalabad',
  },
  {
    slug: 'full-truckload-services-pakistan',
    path: '/full-truckload-services-pakistan',
    layoutVariant: 'national-ftl',
    leadVehicleId: 'sample',
    titleEn: 'Full Truckload & Backhaul Pakistan',
    titleUr: 'فل ٹرک لوڈ اور واپسی لوڈ سروس پاکستان',
    metaTitle: 'Full Truckload & Backhaul Pakistan | Warraich Goods',
    metaDescription:
      'Dedicated full truckload (FTL) & discounted backhaul trucks across Pakistan. Book Shahzore, Mazda, Sample & Bedford trucks. Call 0300-5370443.',
    badgeEn: 'Nationwide FTL Network · 42+ Pakistani Cities',
    badgeUr: 'ملک گیر فل ٹرک لوڈ نیٹ ورک · 42+ بڑے شہر',
    h1En: 'Full Truckload (FTL) & Backhaul Services Across Pakistan',
    h1Ur: 'پورے پاکستان میں فل ٹرک لوڈ (FTL) اور بیک ہال سروس',
    heroSummaryEn:
      'Reserve an entire Shahzore, Mazda, Sample, or Bedford truck exclusively for your cargo or household move across 42+ hubs, or cut return freight costs using our active backhaul fleet heading to Central Punjab.',
    heroSummaryUr:
      'اپنے کمرشل مال یا گھریلو سامان کے لیے مکمل شہزور، مزدا، سیمپل یا بیڈفورڈ گاڑی بک کریں، اور ملک کے بڑے شہروں سے وسطی پنجاب آنے والی واپسی گاڑیوں (بیک ہال) پر بچت حاصل کریں۔',
    originId: 'samundri',
    destinationId: 'karachi',
    highwayEn: 'M-1, M-2, M-3, M-4, M-5 & N-5 National Corridors',
    highwayUr: 'M-1، M-2، M-3، M-4، M-5 اور N-5 قومی شاہراہیں',
    transitEn: 'Direct Point-to-Point Dispatch',
    transitUr: 'بغیر کسی رکاوٹ کے براہِ راست ترسیل',
    distanceEn: '42+ Hubs Nationwide',
    distanceUr: 'ملک بھر کے 42+ شہر',
    image: 'images/why-dedicated-trucks-only.webp',
    imageAltEn: 'Dedicated full truckload freight service across Pakistan with Warraich Goods',
    imageAltUr: 'پورے پاکستان کے لیے وڑائچ گڈز کی مخصوص فل ٹرک لوڈ سروس',
    shortLinkLabelEn: 'FTL & Backhaul Pakistan',
    shortLinkLabelUr: 'فل ٹرک و واپسی لوڈ',
    highlightsTitleEn: 'Full Truckload vs. Shared Adda Operations',
    highlightsTitleUr: 'فل ٹرک لوڈ (FTL) اور عام اڈہ پارسل سروس کا فرق',
    highlightsEn: [
      'Exclusive single-party truck charter — your cartons, grain, or furniture never touch unrelated cargo',
      'Scheduled backhaul availability from Karachi, Lahore, Multan, Islamabad, Rawalpindi & Peshawar',
      'Four matched vehicle classes covering 1 ton up to 28+ tons without overloading fines',
      'Non-stop gate-to-gate driving with direct driver mobile contact & digital scale slips',
    ],
    highlightsUr: [
      '100% سنگل پارٹی گاڑی — آپ کے مال کے ساتھ کسی اور کا سامان ہرگز لوڈ نہیں ہوتا',
      'کراچی، لاہور، ملتان، اسلام آباد، راولپنڈی اور پشاور سے مستقل واپسی لوڈ (بیک ہال)',
      '1 ٹن سے 28+ ٹن تک چار موزوں گاڑیاں تاکہ اوور لوڈنگ جرمانے سے بچا جا سکے',
      'گیٹ تا گیٹ نان اسٹاپ سفر، ڈرائیور سے براہِ راست رابطہ اور کمپیوٹرائزڈ کانٹا پرچی',
    ],
    cargoTitleEn: 'Industries Served Nationwide',
    cargoTitleUr: 'ملک بھر میں زیرِ خدمت صنعتی و تجارتی شعبے',
    cargoTagsEn: [
      'Factory Raw Material & Stock',
      'Agricultural Commodities',
      'Heavy Industrial Machinery',
      'Full House & Office Shifting',
      'Construction & Steel Bars',
      'Return Backhaul Commercial Lots',
    ],
    cargoTagsUr: [
      'فیکٹری خام مال و تیار اسٹاک',
      'زرعی اجناس و غلہ منڈی لوڈ',
      'بھاری صنعتی مشینری',
      'مکمل گھر و دفتر کی شفٹنگ',
      'تعمیراتی سامان و اسٹیل',
      'واپسی لوڈ کمرشل کنسائنمنٹس',
    ],
    checkpointsTitleEn: 'Primary Backhaul & Outbound Network Hubs',
    checkpointsTitleUr: 'مرکزی بیک ہال اور آؤٹ باؤنڈ ٹرانسپورٹ حبز',
    checkpointsEn: [
      'Central Punjab Hub: Samundri, Faisalabad, Gojra & Toba Tek Singh',
      'Upper Punjab & Capital: Lahore, Gujranwala, Sialkot, Rawalpindi & Islamabad',
      'South Punjab Belt: Multan, Sahiwal, Okara, Bahawalpur & Rahim Yar Khan',
      'Port & Sindh Corridor: Karachi KPT, Port Qasim, Hyderabad & Sukkur',
      'Northern & KP Belt: Peshawar, Mardan, Abbottabad & Gilgit Link',
      'Balochistan Freight Route: Quetta & Southern Supply Corridors',
    ],
    checkpointsUr: [
      'وسطی پنجاب حب: سمندری، فیصل آباد، گوجرہ اور ٹوبہ ٹیک سنگھ',
      'بالائی پنجاب و دارالحکومت: لاہور، گوجرانوالہ، سیالکوٹ، راولپنڈی اور اسلام آباد',
      'جنوبی پنجاب: ملتان، ساہیوال، اوکاڑہ، بہاولپور اور رحیم یار خان',
      'سندھ و بندرگاہ: کراچی KPT، پورٹ قاسم، حیدرآباد اور سکھر',
      'کے پی کے و شمال: پشاور، مردان، ایبٹ آباد اور گلگت لنک',
      'بلوچستان کارگو روٹ: کوئٹہ اور سپلائی کوریڈورز',
    ],
    twoWayNoteEn:
      'Outbound dedicated dispatches from Samundri & Punjab paired with discounted backhaul return trucks from every provincial capital.',
    twoWayNoteUr:
      'سمندری و پنجاب سے روانگی کے ساتھ ملک کے ہر صوبائی دارالحکومت سے واپسی لوڈ (بیک ہال) کے خصوصی ریٹس۔',
    specLabelEn:
      'Written bilty under NTN 7779394-1 and pre-dispatch driver verification included on every route.',
    specLabelUr:
      'ہر روٹ پر NTN 7779394-1 تحریری بلٹی اور روانگی سے قبل ڈرائیور کی مکمل تصدیق شامل ہے۔',
    fleetHeadingEn: 'Compare Capacity Across All 4 Dedicated Truck Types',
    fleetHeadingUr: 'وزن اور حجم کے مطابق 4 کمرشل گاڑیوں کا موازنہ',
    sections: [
      {
        headingEn: '01. Why Full Truckload Beats Mixed Adda Parcel Shipping',
        headingUr: '01. مکس پارسل کے مقابلے میں فل ٹرک لوڈ (FTL) کیوں بہتر ہے؟',
        bodyEn: [
          'Traditional transport addas mix cartons, oil drums, and iron parts from ten customers inside one chassis, causing crushed packaging, cross-loading delays, and lost items at intermediate stops. At Warraich Goods Transport Company, every booking assigns one complete vehicle strictly to one client.',
          'Once loaded at your factory gate, mandi shop, or home, heavy ropes and double waterproof tarpaulins seal the cargo immediately so the vehicle drives non-stop to your destination.',
        ],
        bodyUr: [
          'عام اڈوں پر مختلف گاہکوں کا مال ایک ہی گاڑی میں مکس کر دیا جاتا ہے جس سے ٹوٹ پھوٹ اور تاخیر ہوتی ہے۔ وڑائچ گڈز ٹرانسپورٹ کمپنی میں ہر بکنگ صرف ایک ہی پارٹی کے لیے مکمل گاڑی کی صورت میں کی جاتی ہے۔',
          'آپ کے گودام یا گھر سے لوڈنگ مکمل ہوتے ہی ڈبل واٹر پروف ترپال اور مضبوط رسے باندھ کر گاڑی بغیر کسی رکنے کے براہِ راست منزل کی طرف روانہ ہوتی ہے۔',
        ],
      },
      {
        headingEn: '02. Two-Way Backhaul Economics Toward Samundri & Faisalabad',
        headingUr: '02. سمندری اور فیصل آباد واپسی لوڈ (بیک ہال) کی معاشی بچت',
        bodyEn: [
          'Because our fleet delivers grain, cotton, yarn, and finished textiles daily into Karachi, Lahore, Multan, Rawalpindi, Islamabad, and Peshawar, those same vetted trucks need return loads heading back toward Central Punjab.',
          'Importers, factory owners, and families bringing goods back into Samundri, Faisalabad, Gojra, or Toba Tek Singh lock in competitive backhaul pricing without sacrificing truck upkeep or FBR tax paperwork.',
        ],
        bodyUr: [
          'ہماری گاڑیاں روزانہ سمندری اور فیصل آباد سے لاہور، کراچی، ملتان، اسلام آباد، راولپنڈی اور پشاور مال لے کر جاتی ہیں۔ ان لوڈنگ کے بعد وہی گاڑیاں واپسی کے لیے دستیاب ہوتی ہیں۔',
          'تاجر حضرات اور فیکٹریاں ان واپسی گاڑیوں (Backhaul) پر اپنا خام مال یا مشینری عام یکطرفہ کرائے کے مقابلے میں کم ریٹ پر منگوا سکتے ہیں۔',
        ],
      },
      {
        headingEn: '03. Axle-Compliant Vehicle Matching (1 Ton to 28+ Tons)',
        headingUr: '03. ایکسل لوڈ کے مطابق 1 ٹن تا 28+ ٹن گاڑیوں کا انتخاب',
        bodyEn: [
          'Hiring a truck that is too large wastes budget, while overloading a light pickup risks motorway scale penalties. Our dispatchers match your exact tonnage and carton dimensions across Shahzore Pickups (1–3.5T), Mazda 6-Wheelers (4–10T), Sample Extended Trucks (8–16T), and Bedford Heavy Haulers (15–28+T).',
          'Every dispatch includes transparent PKR rates agreed upfront, driver mobile access, computerized scale slips, and signed POD confirmation.',
        ],
        bodyUr: [
          'ضرورت سے بڑی گاڑی کرایہ بڑھاتی ہے جبکہ اوور لوڈنگ موٹروے قوانین کے خلاف ہے۔ ہم آپ کے وزن کے مطابق شہزور (1–3.5 ٹن)، مزدا (4–10 ٹن)، سیمپل (8–16 ٹن) یا بیڈفورڈ (15–28+ ٹن) منتخب کرتے ہیں۔',
          'ہر سفر میں واضح پیشگی کرایہ، ڈرائیور کا نمبر، کمپیوٹرائزڈ کانٹا پرچی اور دستخط شدہ رسید (POD) شامل ہوتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What does Full Truckload (FTL) mean at Warraich Goods?',
        questionUr: 'وڑائچ گڈز میں فل ٹرک لوڈ (FTL) سروس سے کیا مراد ہے؟',
        answerEn:
          'FTL means you reserve an entire Shahzore, Mazda, Sample, or Bedford vehicle exclusively for your shipment with zero loose-parcel mixing.',
        answerUr:
          'فل ٹرک لوڈ کا مطلب ہے کہ پوری شہزور، مزدا، سیمپل یا بیڈفورڈ گاڑی صرف آپ کے مال کے لیے بک کی جاتی ہے اور کسی اور کا سامان ساتھ نہیں رکھا جاتا۔',
      },
      {
        questionEn: 'How can I book a discounted backhaul truck toward Samundri or Faisalabad?',
        questionUr: 'سمندری یا فیصل آباد واپسی لوڈ کے لیے مناسب کرایہ کیسے حاصل کریں؟',
        answerEn:
          'Call or WhatsApp 0300-5370443 with your pickup city, cargo weight, and loading date so we can assign a returning truck along that corridor.',
        answerUr:
          '0300-5370443 پر اپنے شہر، مال کے وزن اور تاریخ کی تفصیل بھیجیں تاکہ ہم اپنی واپسی پر آنے والی گاڑی آپ کے لیے ارینج کر سکیں۔',
      },
      {
        questionEn: 'Do drivers provide live updates during nationwide trips?',
        questionUr: 'سفر کے دوران گاڑی کی لوکیشن اور صورتحال کیسے معلوم ہوتی ہے؟',
        answerEn:
          'Yes. You receive the driver’s direct mobile number before dispatch for voice calls or WhatsApp location pins throughout the journey.',
        answerUr:
          'جی ہاں، روانگی سے قبل آپ کو ڈرائیور کا براہِ راست موبائل نمبر دیا جاتا ہے جس پر آپ کال یا واٹس ایپ کے ذریعے اپڈیٹ حاصل کر سکتے ہیں۔',
      },
      {
        questionEn: 'Which cities across Pakistan do your FTL trucks cover?',
        questionUr: 'آپ کی فل ٹرک لوڈ سروس پاکستان کے کن شہروں میں دستیاب ہے؟',
        answerEn:
          'We cover 42+ commercial hubs including Samundri, Faisalabad, Lahore, Multan, Rawalpindi, Islamabad, Gujranwala, Sialkot, Karachi, Hyderabad, Peshawar, Quetta, and Gilgit.',
        answerUr:
          'ہماری سروس سمندری، فیصل آباد، لاہور، ملتان، راولپنڈی، اسلام آباد، گوجرانوالہ، سیالکوٹ، کراچی، حیدرآباد، پشاور، کوئٹہ اور گلگت سمیت 42+ شہروں میں دستیاب ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-faisalabad-samundri',
      'lahore-to-samundri',
      'karachi-to-samundri',
      'islamabad-to-samundri',
    ],
    expectedText: 'Full Truckload (FTL) & Backhaul Services Across Pakistan',
  },
  {
    slug: 'lahore-to-samundri',
    path: '/lahore-to-samundri',
    layoutVariant: 'express-corridor',
    leadVehicleId: 'shehzore',
    titleEn: 'Lahore ↔ Samundri Transport',
    titleUr: 'لاہور تا سمندری و سمندری تا لاہور ٹرک سروس',
    metaTitle: 'Lahore to Samundri Truck & Backhaul | Warraich Goods',
    metaDescription:
      'Daily two-way M-3 Motorway trucks between Lahore & Samundri/Faisalabad. Book Shahzore, Mazda, Sample & Bedford trucks at fair rates. Call 0300-5370443.',
    badgeEn: 'M-3 Express Corridor · Two-Way Same-Day Trucks',
    badgeUr: 'M-3 موٹروے ایکسپریس · دونوں اطراف سیم ڈے گاڑیاں',
    h1En: 'Lahore ↔ Samundri Goods Transport & Same-Day Backhaul',
    h1Ur: 'لاہور تا سمندری اور سمندری تا لاہور گڈز ٹرانسپورٹ',
    heroSummaryEn:
      'Same-day M-3 Motorway truck booking in both directions between Samundri / Faisalabad and Lahore wholesale markets — Akbari Mandi, Shah Alam, Badami Bagh, Brandreth Road, Sundar & DHA.',
    heroSummaryUr:
      'سمندری / فیصل آباد اور لاہور کی ہول سیل منڈیوں (اکبری منڈی، شاہ عالم، بادامی باغ، برانڈرتھ روڈ، سندر اور ڈی ایچ اے) کے درمیان M-3 موٹروے پر دونوں اطراف روزانہ سیم ڈے ٹرک سروس۔',
    originId: 'lahore',
    destinationId: 'samundri',
    highwayEn: 'M-3 Motorway via Samundri / Tandlianwala Interchange',
    highwayUr: 'M-3 موٹروے براستہ سمندری / تاندلیانوالہ انٹرچینج',
    transitEn: '2.5 – 3.5 Hours Direct',
    transitUr: '2.5 تا 3.5 گھنٹے براہِ راست',
    distanceEn: '185 km M-3 Express',
    distanceUr: '185 کلومیٹر M-3 روٹ',
    image: 'images/fleet-shahzore-pickup.webp',
    imageAltEn: 'Shahzore commercial pickup for Lahore and Samundri same-day M-3 transport',
    imageAltUr: 'لاہور اور سمندری کے درمیان سیم ڈے ٹرانسپورٹ کے لیے شہزور پک اپ',
    shortLinkLabelEn: 'Lahore ↔ Samundri',
    shortLinkLabelUr: 'لاہور ↔ سمندری',
    highlightsTitleEn: 'Same-Day M-3 Corridor Advantages',
    highlightsTitleUr: 'لاہور M-3 ایکسپریس روٹ کی خصوصی سہولیات',
    highlightsEn: [
      'Direct M-3 Samundri Interchange routing reaches unloading gates in 2.5 to 3.5 hours',
      'Compact Shahzore pickups built for narrow Akbari Mandi, Brandreth & Shah Alam lanes',
      'Return backhaul rates for Lahore wholesale buyers and outbound dispatch from Samundri',
      'No 2–3 day Ravi Road truck adda waiting — straight loading to destination doorstep',
    ],
    highlightsUr: [
      'M-3 سمندری انٹرچینج کے ذریعے صرف 2.5 سے 3.5 گھنٹوں میں براہِ راست ڈلیوری',
      'اکبری منڈی، برانڈرتھ روڈ اور شاہ عالم کی تنگ گلیوں کے لیے شہزور پک اپ کی سہولت',
      'لاہور سے واپسی لوڈ اور سمندری سے لاہور روانگی دونوں کے لیے مناسب کرایہ',
      'راوی روڈ اڈے پر دو تین دن انتظار کے بغیر سیدھا لوڈنگ سے منزل تک ترسیل',
    ],
    cargoTitleEn: 'Frequent Lahore ↔ Samundri Cargo',
    cargoTitleUr: 'لاہور اور سمندری کے درمیان روزمرہ کارگو',
    cargoTagsEn: [
      'Hardware & Machinery Spares',
      'Akbari Mandi Spices & Tea',
      'FMCG Cartons & Groceries',
      'Agri Crops & Mill Dispatch',
      'Furniture & Home Shifting',
      'Packaging & Pharma Lots',
    ],
    cargoTagsUr: [
      'ہارڈ ویئر اور مشینری پرزہ جات',
      'اکبری منڈی کریانہ اور چائے',
      'فوڈ کارٹن اور پیکجنگ سامان',
      'زرعی اجناس و فیکٹری اسٹاک',
      'فرنیچر اور گھریلو سامان شفٹنگ',
      'پیکجنگ و فارماسیوٹیکل سامان',
    ],
    checkpointsTitleEn: 'Lahore Market Pickups & Unloading Gates',
    checkpointsTitleUr: 'لاہور کی اہم مارکیٹیں اور لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Badami Bagh Auto Market & Ravi Road',
      'Brandreth Road Hardware & Machinery',
      'Akbari Mandi, Shah Alam & Urdu Bazar',
      'Sundar Industrial Estate & Multan Road',
      'Kot Lakhpat Industrial Area & Raiwind',
      'DHA, Bahria Town & Johar Town Shifting',
    ],
    checkpointsUr: [
      'بادامی باغ آٹو مارکیٹ اور راوی روڈ',
      'برانڈرتھ روڈ ہارڈ ویئر و مشینری مارکیٹ',
      'اکبری منڈی، شاہ عالم اور اردو بازار',
      'سندر انڈسٹریل اسٹیٹ اور ملتان روڈ',
      'کوٹ لکھپت انڈسٹریل ایریا اور رائیونڈ',
      'ڈی ایچ اے، بحریہ ٹاؤن اور جوہر ٹاؤن شفٹنگ',
    ],
    twoWayNoteEn:
      'Morning outbound departures from Samundri to Lahore + afternoon/evening return trucks from Lahore wholesale hubs back to Samundri.',
    twoWayNoteUr:
      'صبح سمندری سے لاہور روانگی اور دوپہر/شام لاہور کی مارکیٹوں سے سمندری واپسی لوڈ کی روزانہ سروس۔',
    specLabelEn:
      'Compliant with Lahore no-entry market windows · Waterproof canvas tarpaulin & direct driver contact included.',
    specLabelUr:
      'لاہور نو انٹری اوقات کے مطابق بروقت پک اپ · واٹر پروف ترپال اور ڈرائیور سے براہِ راست رابطہ۔',
    fleetHeadingEn: 'Recommended Trucks for Lahore ↔ Samundri',
    fleetHeadingUr: 'لاہور اور سمندری روٹ کے لیے موزوں گاڑیاں',
    sections: [
      {
        headingEn: '01. Same-Day Two-Way Corridor via M-3 Motorway',
        headingUr: '01. M-3 موٹروے پر دونوں اطراف سیم ڈے سروس',
        bodyEn: [
          'Because M-3 Motorway joins Samundri Interchange directly to Lahore, our fleet runs this 185 km stretch every day—carrying crops, flour, and textile freight toward Lahore in the morning and returning with wholesale hardware, groceries, and household moves back home.',
          'Rather than parking cartons at Ravi Road addas for days waiting on a shared loader, traders and families book a dedicated Shahzore or Mazda and receive their shipment near 466 Chowk, Samundri, or their warehouse the very same day.',
        ],
        bodyUr: [
          'M-3 موٹروے کے سمندری انٹرچینج سے لاہور براہِ راست جڑنے کی وجہ سے ہماری گاڑیاں روزانہ یہ 185 کلومیٹر کا سفر طے کرتی ہیں۔ صبح سمندری سے زرعی و صنعتی مال لاہور جاتا ہے اور واپسی پر تجارتی اسٹاک سمندری آتا ہے۔',
          'راوی روڈ کے اڈوں پر دو تین دن انتظار کے بجائے آپ مخصوص شہزور یا مزدا بک کر کے اسی دن اپنا سامان سمندری یا لاہور پہنچا سکتے ہیں۔',
        ],
      },
      {
        headingEn: '02. Navigating Lahore’s Inner Wholesale Markets & Industrial Estates',
        headingUr: '02. لاہور کے پرہجوم بازاروں اور انڈسٹریل اسٹیٹس سے پک اپ',
        bodyEn: [
          'Inner Lahore hubs like Brandreth Road, Akbari Mandi, Shah Alam Market, and Urdu Bazar restrict heavy rigs during daytime hours. Our nimble 1–3.5 ton Shahzore pickups collect orders cleanly between tight lanes, while 4–10 ton Mazda 6-Wheelers and Sample bodies handle bulk factory loading at Sundar Industrial Estate, Kot Lakhpat, and Manga Mandi.',
          'For residential moves in DHA, Bahria Town, Model Town, or Johar Town, every truck carries clean mats and extra furniture ropes.',
        ],
        bodyUr: [
          'برانڈرتھ روڈ، اکبری منڈی اور شاہ عالم مارکیٹ جیسے تنگ علاقوں میں ہماری 1 تا 3.5 ٹن شہزور پک اپ آسانی سے داخل ہو کر مال لوڈ کرتی ہے، جبکہ سندر اسٹیٹ اور کوٹ لکھپت کے لیے مزدا و سیمپل ٹرک دستیاب ہیں۔',
          'ڈی ایچ اے، بحریہ ٹاؤن اور جوہر ٹاؤن سے گھریلو شفٹنگ کے لیے صاف باڈی اور اضافی رسیوں کا انتظام کیا جاتا ہے۔',
        ],
      },
      {
        headingEn: '03. Weatherproofing, Bilty Paperwork & Transparent PKR Rates',
        headingUr: '03. موسمی تحفظ، تحریری بلٹی اور شفاف کرایہ',
        bodyEn: [
          'Lahore runs carry sensitive spices, electronics, paper reels, medical cartons, and polished furniture. Double waterproof tarpaulins block motorway rain and dust from gate to gate.',
          'Every load carries a numbered written bilty under NTN 7779394-1, computerized scale slips when required, and direct driver mobile access until safe unloading.',
        ],
        bodyUr: [
          'الیکٹرانکس، کریانہ، میڈیکل کارٹن اور فرنیچر کی حفاظت کے لیے ڈبل واٹر پروف ترپال لازمی باندھی جاتی ہے۔',
          'ہر کھیپ کے ساتھ NTN 7779394-1 کے تحت تحریری بلٹی، ضرورت کے مطابق کانٹا پرچی اور ڈرائیور کا نمبر فراہم کیا جاتا ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does a truck take between Lahore and Samundri?',
        questionUr: 'لاہور اور سمندری کے درمیان گاڑی پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Via the M-3 Motorway, a dedicated Shahzore or Mazda truck normally completes the trip in 2.5 to 3.5 hours in either direction.',
        answerUr:
          'M-3 موٹروے کے ذریعے شہزور یا مزدا گاڑی عموماً 2.5 سے 3.5 گھنٹوں میں سمندری اور لاہور کے درمیان سفر مکمل کر لیتی ہے۔',
      },
      {
        questionEn: 'Can I book a truck both from Samundri to Lahore and back from Akbari Mandi?',
        questionUr: 'کیا سمندری سے لاہور اور اکبری منڈی سے واپسی دونوں کے لیے گاڑی ملتی ہے؟',
        answerEn:
          'Yes. We dispatch outbound loads daily from Samundri and regularly allocate returning trucks from Badami Bagh, Brandreth Road, Akbari Mandi, and Sundar back to Samundri.',
        answerUr:
          'جی ہاں، سمندری سے لاہور روانگی کے ساتھ بادامی باغ، برانڈرتھ روڈ، اکبری منڈی اور سندر سے واپسی گاڑیاں بھی روزانہ دستیاب رہتی ہیں۔',
      },
      {
        questionEn: 'Do you handle house shifting between Lahore and Samundri?',
        questionUr: 'کیا لاہور اور سمندری کے درمیان گھر کا سامان شفٹ کرنے کی گاڑی ملتی ہے؟',
        answerEn:
          'Yes. Dedicated Shahzore pickups suit 1–2 room setups and Mazda 6-wheelers carry full household furniture with waterproof tarpaulins.',
        answerUr:
          'جی ہاں، چھوٹے گھر کے لیے شہزور پک اپ اور مکمل گھر کے فرنیچر و سامان کے لیے واٹر پروف ترپال والی مزدا گاڑی بک کی جاتی ہے۔',
      },
      {
        questionEn: 'How do I check today’s Lahore ↔ Samundri freight rate?',
        questionUr: 'لاہور اور سمندری روٹ کا آج کا کرایہ کیسے معلوم کریں؟',
        answerEn:
          'Call or WhatsApp 0300-5370443 with your loading area and approximate tonnage for an instant firm quote.',
        answerUr:
          'فوری کرایہ معلوم کرنے کے لیے لوڈنگ ایریا اور مال کا وزن 0300-5370443 پر کال یا واٹس ایپ کریں۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-faisalabad-samundri',
      'full-truckload-services-pakistan',
      'islamabad-to-samundri',
      'multan-to-samundri',
    ],
    expectedText: 'Lahore ↔ Samundri Goods Transport & Same-Day Backhaul',
  },
  {
    slug: 'karachi-to-samundri',
    path: '/karachi-to-samundri',
    layoutVariant: 'long-haul',
    leadVehicleId: 'bedford',
    titleEn: 'Karachi ↔ Samundri Transport',
    titleUr: 'کراچی تا سمندری و سمندری تا کراچی ہیوی کارگو',
    metaTitle: 'Karachi to Samundri Truck Transport | Warraich Goods',
    metaDescription:
      'Long-haul trucks between Karachi KPT/Port Qasim & Samundri/Faisalabad. Book Bedford 28-ton, Sample & Mazda trucks at fair backhaul rates. Call 0300-5370443.',
    badgeEn: 'Long-Haul Port Corridor · 1,180 km Trunk Route',
    badgeUr: 'کراچی پورٹ لانگ ہال کوریڈور · 1,180 کلومیٹر',
    h1En: 'Karachi ↔ Samundri Heavy Freight & Port Backhaul',
    h1Ur: 'کراچی تا سمندری اور سمندری تا کراچی ہیوی ٹرک سروس',
    heroSummaryEn:
      'Heavy-duty Bedford (28+ ton), Sample Extended, and Mazda 6-wheeler dispatch connecting Samundri & Faisalabad mills with Karachi Port (KPT), Port Qasim, Mauripur, SITE, and Jodia Bazar in both directions.',
    heroSummaryUr:
      'سمندری و فیصل آباد کی ملز کو کراچی پورٹ (KPT)، پورٹ قاسم، ماڑی پور، سائٹ ایریا اور جوڑیا بازار سے ملانے والی دو طرفہ بیڈفورڈ (28+ ٹن)، سیمپل اور مزدا ہیوی کارگو سروس۔',
    originId: 'karachi',
    destinationId: 'samundri',
    highwayEn: 'N-5 National Highway, M-5 Sukkur-Multan & M-4 Motorway',
    highwayUr: 'N-5 نیشنل ہائی وے، M-5 سکھر ملتان اور M-4 موٹروے',
    transitEn: '24 – 30 Hours Long Haul',
    transitUr: '24 تا 30 گھنٹے لانگ ہال',
    distanceEn: '1,180 km Port Link',
    distanceUr: '1,180 کلومیٹر پورٹ روٹ',
    image: 'images/fleet-bedford-heavy.webp',
    imageAltEn: 'Bedford heavy hauler for Karachi and Samundri long-haul commercial freight',
    imageAltUr: 'کراچی اور سمندری کے درمیان ہیوی کارگو کے لیے بیڈفورڈ ٹرک',
    shortLinkLabelEn: 'Karachi ↔ Samundri',
    shortLinkLabelUr: 'کراچی ↔ سمندری',
    highlightsTitleEn: 'Port Clearance & Long-Haul Axle Compliance',
    highlightsTitleUr: 'کراچی پورٹ لوڈنگ اور ایکسل لوڈ قوانین کی پاسداری',
    highlightsEn: [
      'Heavy Bedford (15–28+ tons) & Sample Extended (8–16 tons) suited for containers, steel & plant cargo',
      'Direct pickups at Mauripur Truck Stand, KPT, Port Qasim, SITE, Korangi, Landhi & Jodia Bazar',
      'Mandatory computerized weighbridge slips complying strictly with NHA & M-5 axle limits',
      'Balanced two-way pricing: textile/grain outbound to Karachi & imported raw material return to Samundri',
    ],
    highlightsUr: [
      'بندرگاہ، اسٹیل اور مشینری کے وزنی مال کے لیے بیڈفورڈ ہیوی (15–28+ ٹن) اور سیمپل (8–16 ٹن)',
      'ماڑی پور، کے پی ٹی، پورٹ قاسم، سائٹ، کورنگی، لانڈھی اور جوڑیا بازار سے براہِ راست لوڈنگ',
      'نیشنل ہائی وے اور M-5 ایکسل لوڈ قوانین کے مطابق کمپیوٹرائزڈ کانٹا پرچی لازمی',
      'سمندری سے کراچی ٹیکسٹائل/اجناس روانگی اور کراچی سے واپسی امپورٹڈ مال کے لیے مناسب ریٹ',
    ],
    cargoTitleEn: 'Long-Haul Industrial & Port Freight',
    cargoTitleUr: 'لانگ ہال صنعتی اور بندرگاہی کارگو',
    cargoTagsEn: [
      'Imported Machinery & Plant Gear',
      'Steel Coils, Sheets & Girders',
      'Textile Dyes & Polymer Granules',
      'Jodia Bazar Tea & Wholesale Oil',
      'Outbound Yarn & Cotton Bales',
      'Port-Cleared Bulk Palletized Lots',
    ],
    cargoTagsUr: [
      'امپورٹڈ مشینری و پلانٹ آلات',
      'اسٹیل کوائلز، چادریں اور گارڈرز',
      'ٹیکسٹائل کیمیکلز، رنگ و پلاسٹک دانہ',
      'جوڑیا بازار چائے اور کوکنگ آئل',
      'سمندری سے روئی و ٹیکسٹائل کھیپ',
      'بندرگاہ سے کلیئر شدہ بلک کارگو',
    ],
    checkpointsTitleEn: 'Karachi Port & Industrial Pickup Terminals',
    checkpointsTitleUr: 'کراچی کے پورٹ اور صنعتی لوڈنگ ٹرمینلز',
    checkpointsEn: [
      'Karachi Port (KPT East/West Wharf) & Mauripur',
      'Port Qasim & Bin Qasim Industrial Zones',
      'SITE Industrial Area & Shershah Scrap/Steel',
      'Jodia Bazar, Bolton Market & Timber Market',
      'Korangi & Landhi Industrial Corridors',
      'N-5 / M-5 Highway Weighbridge Checkpoints',
    ],
    checkpointsUr: [
      'کراچی پورٹ (KPT) اور ماڑی پور ٹرک اسٹینڈ',
      'پورٹ قاسم اور بن قاسم انڈسٹریل زونز',
      'سائٹ انڈسٹریل ایریا اور شیر شاہ اسٹیل مارکیٹ',
      'جوڑیا بازار، بولٹن مارکیٹ اور ٹمبر مارکیٹ',
      'کورنگی اور لانڈھی انڈسٹریل کوریڈورز',
      'N-5 اور M-5 ہائی وے کانٹا چیک پوسٹس',
    ],
    twoWayNoteEn:
      'Two-way trunk service: export textiles & mandi produce down to Karachi Port, plus port-cleared imports back to Samundri & Faisalabad.',
    twoWayNoteUr:
      'دو طرفہ سروس: سمندری/فیصل آباد سے کراچی ایکسپورٹ مال روانگی اور کراچی پورٹ سے واپسی امپورٹڈ خام مال کی ترسیل۔',
    specLabelEn:
      'NHA axle-load verification, coastal moisture tarpaulin sealing & Sukkur-Multan M-5 highway coordination.',
    specLabelUr:
      'NHA ایکسل لوڈ تصدیق، سمندری نمی سے بچاؤ کے لیے ڈبل ترپال اور سکھر ملتان M-5 رابطہ۔',
    fleetHeadingEn: 'Heavy Fleet Lineup for the 1,180 km Karachi Corridor',
    fleetHeadingUr: '1,180 کلومیٹر کراچی روٹ کے لیے ہیوی کمرشل فلیٹ',
    sections: [
      {
        headingEn: '01. Heavy-Duty Freight Across 1,180 km Between Karachi & Samundri',
        headingUr: '01. کراچی اور سمندری کے درمیان 1,180 کلومیٹر ہیوی مال برداری',
        bodyEn: [
          'Hauling industrial tonnage nearly 1,200 kilometers across Sindh and Punjab demands heavy-chassis frames and seasoned highway drivers. Warraich Goods dispatches 15–28+ ton Bedford trucks, 8–16 ton Sample Extended rigs, and 4–10 ton Mazda 6-Wheelers cleanly along N-5, M-5, and M-4 between Karachi and Samundri/Faisalabad.',
          'Our Karachi dispatch covers Mauripur, Hawke’s Bay, KPT, Port Qasim, SITE, Korangi, Landhi, Jodia Bazar, and Shershah Steel Market. Covered securely against coastal humidity and desert dust, your truck never mixes outside cargo.',
        ],
        bodyUr: [
          'کراچی اور پنجاب کے درمیان تقریباً 1,200 کلومیٹر کے طویل سفر کے لیے مضبوط ہیوی ٹرک اور تجربہ کار ڈرائیورز ضروری ہیں۔ وڑائچ گڈز ماڑی پور، کے پی ٹی، پورٹ قاسم، سائٹ، کورنگی، لانڈھی، جوڑیا بازار اور شیر شاہ سے سمندری و فیصل آباد تک بیڈفورڈ، سیمپل اور مزدا ٹرک چلاتا ہے۔',
          'سمندری نمی اور ہائی وے گرد سے بچاؤ کے لیے ڈبل ترپال باندھنے کے بعد گاڑی بغیر مکسنگ کے سیدھی منزل تک پہنچتی ہے۔',
        ],
      },
      {
        headingEn: '02. Matching Outbound Mill Runs With Port Backhaul Savings',
        headingUr: '02. ایکسپورٹ مال کے بعد پورٹ بیک ہال کرائے میں بچت',
        bodyEn: [
          'Faisalabad and Samundri textile mills, flour processors, and cotton ginners send steady freight down to Karachi every week. Rather than bringing trucks north empty, we pair those returning Bedford and Sample haulers with importers hauling plastic granules, textile chemicals, tea, and steel coils back into Central Punjab.',
          'You save compared to one-off Karachi spot brokers while dealing directly with our local Samundri office at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300.',
        ],
        bodyUr: [
          'سمندری اور فیصل آباد کی ملز سے کپڑا، دھاگہ اور زرعی اجناس لے کر ہماری گاڑیاں کراچی جاتی ہیں، اور واپسی پر پلاسٹک دانہ، کیمیکلز، لوہا اور چائے لانے والے امپورٹرز کو مناسب بیک ہال ریٹ پر دستیاب ہوتی ہیں۔',
          'اس طرح آپ غیر یقینی بروکرز کے بجائے براہِ راست اپنے علاقے کی کمپنی (466 چوک، سمندری) کے ساتھ کام کر سکتے ہیں۔',
        ],
      },
      {
        headingEn: '03. Axle-Weight Compliance & 24–30 Hour Motorway Tracking',
        headingUr: '03. ایکسل لوڈ پابندی اور 24 تا 30 گھنٹے سفر کی نگرانی',
        bodyEn: [
          'Highway weigh stations along N-5 and M-5 enforce strict axle limits. Our team plans safe load weight per truck and furnishes verified computerized scale slips right after leaving Karachi or Samundri, avoiding roadside penalties.',
          'Throughout the 24 to 30 hour run via Sukkur and Multan, you keep direct mobile contact with the driver, backed by NTN 7779394-1 written bilty records and stamped POD.',
        ],
        bodyUr: [
          'N-5 اور M-5 موٹروے پر ایکسل لوڈ قوانین پر سختی سے عمل ہوتا ہے۔ ہم گاڑی کی گنجائش کے مطابق لوڈنگ اور فوری کمپیوٹرائزڈ کانٹا پرچی یقینی بناتے ہیں تاکہ راستے میں کوئی رکاوٹ نہ آئے۔',
          'سکھر اور ملتان کے راستے 24 تا 30 گھنٹوں کے سفر میں ڈرائیور سے براہِ راست فون رابطہ اور وصولی پر POD فراہم کی جاتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does a heavy truck take between Karachi and Samundri?',
        questionUr: 'کراچی اور سمندری کے درمیان ہیوی ٹرک کو کتنا وقت لگتا ہے؟',
        answerEn:
          'A dedicated Mazda, Sample, or Bedford truck typically completes the Karachi ↔ Samundri run via N-5, M-5, and M-4 in 24 to 30 hours depending on load weight.',
        answerUr:
          'مزدا، سیمپل یا بیڈفورڈ ٹرک N-5، M-5 اور M-4 کے راستے کراچی اور سمندری کا سفر تقریباً 24 سے 30 گھنٹوں میں مکمل کرتا ہے۔',
      },
      {
        questionEn: 'Can you load port-cleared cargo directly from KPT, Port Qasim, or Mauripur?',
        questionUr: 'کیا کے پی ٹی، پورٹ قاسم یا ماڑی پور سے بندرگاہ کا مال لوڈ ہو سکتا ہے؟',
        answerEn:
          'Yes. We book dedicated full-body Mazda, Sample, and Bedford trucks directly at Mauripur, KPT, Port Qasim, SITE, Korangi, and Jodia Bazar.',
        answerUr:
          'جی ہاں، ماڑی پور، کے پی ٹی، پورٹ قاسم، سائٹ، کورنگی اور جوڑیا بازار سے مکمل گاڑیاں براہِ راست لوڈنگ کے لیے دستیاب ہیں۔',
      },
      {
        questionEn: 'Are computerized weighbridge slips mandatory on the Karachi route?',
        questionUr: 'کیا کراچی روٹ پر کمپیوٹرائزڈ کانٹا پرچی دی جاتی ہے؟',
        answerEn:
          'Yes. Computer scale slips are issued right after loading so every vehicle meets National Highway and Motorway weight limits safely.',
        answerUr:
          'جی ہاں، لوڈنگ کے فوراً بعد کمپیوٹرائزڈ کانٹا پرچی حاصل کی جاتی ہے تاکہ موٹروے اور ہائی وے وزن کے قوانین پر پورا اترا جا سکے۔',
      },
      {
        questionEn: 'Which truck is best for 20+ tons of steel or machinery from Karachi?',
        questionUr: 'کراچی سے 20+ ٹن لوہے یا مشینری کے لیے کون سی گاڑی بہتر ہے؟',
        answerEn:
          'Our Bedford Heavy Hauler (15 to 28+ tons) is built specifically for heavy steel coils, plant machinery, and bulk port freight.',
        answerUr:
          '20 ٹن یا اس سے زائد وزنی لوہے، گارڈرز اور مشینری کے لیے ہمارا بیڈفورڈ ہیوی ٹرک (15 تا 28+ ٹن) سب سے بہترین انتخاب ہے۔',
      },
    ],
    relatedSlugs: [
      'full-truckload-services-pakistan',
      'goods-transport-faisalabad-samundri',
      'multan-to-samundri',
      'lahore-to-samundri',
    ],
    expectedText: 'Karachi ↔ Samundri Heavy Freight & Port Backhaul',
  },
  {
    slug: 'islamabad-to-samundri',
    path: '/islamabad-to-samundri',
    layoutVariant: 'shifting-corridor',
    leadVehicleId: 'mazda',
    titleEn: 'Islamabad ↔ Samundri Transport',
    titleUr: 'اسلام آباد تا سمندری و سمندری تا اسلام آباد ٹرک سروس',
    metaTitle: 'Islamabad to Samundri Truck Booking | Warraich Goods',
    metaDescription:
      'Safe home shifting & cargo transport between Islamabad & Samundri via M-2 & M-4 Motorways. Book Shahzore, Mazda & heavy trucks. Call 0300-5370443.',
    badgeEn: 'M-2 & M-4 All-Motorway · Home Shifting & Commercial',
    badgeUr: 'M-2 و M-4 موٹروے · گھریلو شفٹنگ و کمرشل',
    h1En: 'Islamabad ↔ Samundri Home Shifting & Truck Booking',
    h1Ur: 'اسلام آباد تا سمندری گھریلو شفٹنگ اور کمرشل ٹرک بکنگ',
    heroSummaryEn:
      'Smooth, rain-sealed M-2 and M-4 Motorway shifting and industrial freight connecting Samundri & Faisalabad with Islamabad sectors F, G, H, I, DHA, Bahria Town, and I-9/I-10 industrial blocks.',
    heroSummaryUr:
      'سمندری و فیصل آباد اور اسلام آباد کے سیکٹرز F، G، H، I، ڈی ایچ اے، بحریہ ٹاؤن اور I-9/I-10 انڈسٹریل زونز کے درمیان M-2 و M-4 موٹروے پر محفوظ گھریلو شفٹنگ اور کمرشل مال برداری۔',
    originId: 'islamabad',
    destinationId: 'samundri',
    highwayEn: 'M-2 Islamabad-Pindi Bhattian & M-4 Motorway',
    highwayUr: 'M-2 اسلام آباد تا پنڈی بھٹیاں اور M-4 موٹروے',
    transitEn: '4.5 – 5.5 Hours All-Motorway',
    transitUr: '4.5 تا 5.5 گھنٹے مکمل موٹروے',
    distanceEn: '345 km Motorway Link',
    distanceUr: '345 کلومیٹر موٹروے روٹ',
    image: 'images/cargo-home-shifting-relocation.webp',
    imageAltEn: 'Safe household shifting and commercial freight between Islamabad and Samundri',
    imageAltUr: 'اسلام آباد اور سمندری کے درمیان گھریلو سامان شفٹنگ اور مال برداری',
    shortLinkLabelEn: 'Islamabad ↔ Samundri',
    shortLinkLabelUr: 'اسلام آباد ↔ سمندری',
    highlightsTitleEn: 'Motorway Household & Sector I-9/I-10 Dispatch Highlights',
    highlightsTitleUr: 'اسلام آباد موٹروے شفٹنگ اور I-9/I-10 کمرشل سہولیات',
    highlightsEn: [
      'Direct pickups across F, G, H, I sectors, E-11, DHA, Bahria Enclave & Bahria Town',
      'All-motorway route via Kallar Kahar & Pindi Bhattian protects fragile furniture & electronics',
      'Commercial loading inside Sector I-9, I-10 & Humak flour/steel/marble factories',
      'Double waterproof tarpaulins tied tight before Salt Range highway climbs',
    ],
    highlightsUr: [
      'سیکٹر F، G، H، I، E-11، ڈی ایچ اے، بحریہ انکلیو اور بحریہ ٹاؤن سے براہِ راست پک اپ',
      'کلر کہار اور پنڈی بھٹیاں کے راستے ہموار موٹروے سفر جس سے شیشے و فرنیچر کو جھٹکے نہیں لگتے',
      'سیکٹر I-9، I-10 اور ہمک انڈسٹریل ایریا سے آٹا، اسٹیل اور ماربل کا کمرشل لوڈ',
      'سالٹ رینج کے موسم کے پیش نظر ڈبل واٹر پروف ترپال اور مضبوط رسیوں کا اہتمام',
    ],
    cargoTitleEn: 'Household & Capital Freight Moved',
    cargoTitleUr: 'اسلام آباد روٹ پر منتقل ہونے والا سامان',
    cargoTagsEn: [
      'Complete Home Furniture Moves',
      'Office Desks, IT & Archives',
      'I-9 / I-10 Steel, Marble & Flour',
      'Solar Panels & Inverters',
      'NGO & Project Equipment',
      'Electronics & Sealed Cartons',
    ],
    cargoTagsUr: [
      'مکمل گھر کا فرنیچر اور سامان',
      'دفتری میز، کمپیوٹر اور فائلیں',
      'I-9 اور I-10 فیکٹری و آٹا مل کا مال',
      'سولر پینلز اور انورٹرز',
      'ادارہ جاتی و پروجیکٹ سامان',
      'الیکٹرانکس اور پیکجنگ کارٹن',
    ],
    checkpointsTitleEn: 'Islamabad Sectors & Industrial Zones Covered',
    checkpointsTitleUr: 'اسلام آباد کے سیکٹرز اور صنعتی علاقے',
    checkpointsEn: [
      'Sector F-6 to F-11 & G-6 to G-13 Residentials',
      'Sector I-9, I-10 & Industrial Flour/Steel Mills',
      'DHA Islamabad & Bahria Town / Bahria Enclave',
      'E-11, B-17 Multi Gardens & Chak Shahzad',
      'Humak Industrial Zone & Kahuta Triangle',
      'M-2 Zero Point Toll to M-4 Gojra/Samundri',
    ],
    checkpointsUr: [
      'سیکٹر F-6 تا F-11 اور G-6 تا G-13 رہائشی علاقے',
      'سیکٹر I-9، I-10 انڈسٹریل اسٹیٹ و فلور ملز',
      'ڈی ایچ اے اسلام آباد، بحریہ ٹاؤن و بحریہ انکلیو',
      'E-11، B-17 ملٹی گارڈنز اور چک شہزاد',
      'ہمک انڈسٹریل زون اور کہوٹہ ٹرائی اینگل',
      'M-2 زیرو پوائنٹ تا M-4 گوجرہ / سمندری',
    ],
    twoWayNoteEn:
      'Clean household shifting & commercial dispatch both ways between Samundri/Faisalabad and Islamabad capital zones.',
    twoWayNoteUr:
      'سمندری/فیصل آباد سے اسلام آباد شفٹنگ اور اسلام آباد کے سیکٹرز سے واپسی سمندری دونوں اطراف محفوظ سروس۔',
    specLabelEn:
      'Room-matched vehicles (Shahzore 1–2 rooms / Mazda 3+ rooms) · Salt Range rain-shield tarpaulins standard.',
    specLabelUr:
      'گھر کے سائز کے مطابق گاڑی (شہزور 1–2 کمرے / مزدا مکمل گھر) · ڈبل واٹر پروف ترپال شامل ہے۔',
    fleetHeadingEn: 'Household & Commercial Trucks for Islamabad ↔ Samundri',
    fleetHeadingUr: 'اسلام آباد شفٹنگ اور کمرشل کارگو کے لیے گاڑیاں',
    sections: [
      {
        headingEn: '01. Smooth All-Motorway House Shifting (M-2 & M-4)',
        headingUr: '01. M-2 اور M-4 موٹروے پر جھٹکوں سے پاک گھریلو شفٹنگ',
        bodyEn: [
          'Relocating a family residence or corporate office between Samundri/Faisalabad and Islamabad calls for clean trucks, punctual loading crews, and zero rough GT Road vibrations. Driving via M-2 and M-4 Motorways through Kallar Kahar and Pindi Bhattian keeps wardrobes, glass tops, LED TVs, and appliances safe across 345 km.',
          'A Shahzore pickup handles 1–2 room flats neatly, while a 14–18 ft Mazda 6-Wheeler carries an entire 5-marla to 1-kanal home on one trip.',
        ],
        bodyUr: [
          'سمندری یا فیصل آباد اور اسلام آباد کے درمیان گھر یا دفتر شفٹ کرتے وقت صاف گاڑی اور ہموار راستہ سب سے اہم ہوتا ہے۔ M-2 اور M-4 موٹروے پر کلر کہار اور پنڈی بھٹیاں کے راستے 345 کلومیٹر کا سفر بغیر جھٹکوں کے طے ہوتا ہے۔',
          '1 سے 2 کمروں کے فلیٹ کے لیے شہزور پک اپ اور 5 مرلہ تا کنال گھر کے مکمل سامان کے لیے مزدا 6 وہیلر ایک ہی چکر میں کافی رہتی ہے۔',
        ],
      },
      {
        headingEn: '02. Industrial Dispatch from Sector I-9, I-10 & Humak',
        headingUr: '02. سیکٹر I-9، I-10 اور ہمک انڈسٹریل ایریا سے کمرشل لوڈ',
        bodyEn: [
          'Islamabad’s I-9 and I-10 industrial blocks house steel fabricators, flour mills, marble yards, and pharmaceutical distributors shipping stock toward Central Punjab. Warraich Goods regularly pairs outbound Punjab agricultural dispatches with return Mazda and Sample Extended trucks back to Samundri, Gojra, and Faisalabad.',
          'Every truck stays locked exclusively to one customer without mixed adda cargo.',
        ],
        bodyUr: [
          'اسلام آباد کے I-9، I-10 اور ہمک انڈسٹریل ایریا میں قائم اسٹیل، فلور ملز، ماربل اور فارما ادارے وسطی پنجاب مال بھیجنے کے لیے ہماری مزدا اور سیمپل گاڑیاں بک کرتے ہیں۔',
          'سنگل پارٹی بکنگ کے باعث آپ کا کمرشل سامان کسی دوسرے لوڈ کے ساتھ مکس نہیں کیا جاتا۔',
        ],
      },
      {
        headingEn: '03. Salt Range Weather Protection & Upfront Freight Clarity',
        headingUr: '03. کلر کہار موسمی تحفظ اور طے شدہ پیشگی کرایہ',
        bodyEn: [
          'Sudden Salt Range rain showers around Kallar Kahar require proper sealing. Every truck installs thick double waterproof tarpaulins and strong nylon ropes so furniture, solar panels, and commercial cartons remain dry.',
          'Rates are finalized upfront with zero hidden highway toll surprises, accompanied by driver phone access and official NTN 7779394-1 bilty paperwork.',
        ],
        bodyUr: [
          'کلر کہار اور موٹروے پر اچانک بارش سے بچاؤ کے لیے ہر گاڑی پر موٹی ڈبل واٹر پروف ترپال اور مضبوط رسے باندھے جاتے ہیں۔',
          'کرایہ روانگی سے قبل طے کیا جاتا ہے، جبکہ ڈرائیور کا نمبر اور تحریری بلٹی (NTN 7779394-1) فراہم کی جاتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How many hours does home shifting take between Islamabad and Samundri?',
        questionUr: 'اسلام آباد اور سمندری کے درمیان گھر کا سامان پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Driving via M-2 and M-4 Motorways takes around 4.5 to 5.5 hours once loaded, so morning departures typically unload the same afternoon or evening.',
        answerUr:
          'M-2 اور M-4 موٹروے کے ذریعے سفر 4.5 سے 5.5 گھنٹوں میں طے ہوتا ہے، اس لیے صبح لوڈ ہونے والا سامان اسی شام پہنچ جاتا ہے۔',
      },
      {
        questionEn: 'Which truck suits a 3-bedroom house move from Islamabad?',
        questionUr: 'اسلام آباد سے 3 بیڈروم گھر شفٹ کرنے کے لیے کون سی گاڑی بہتر ہے؟',
        answerEn:
          'A Mazda 6-Wheeler (14–18 ft body) fits standard 3-bedroom furniture, appliances, and cartons comfortably on one trip; smaller flats use a Shahzore pickup.',
        answerUr:
          '3 بیڈروم گھر کے مکمل فرنیچر اور سامان کے لیے مزدا 6 وہیلر (14 تا 18 فٹ باڈی) بہترین رہتی ہے جبکہ مختصر سامان شہزور میں آ جاتا ہے۔',
      },
      {
        questionEn: 'Can you collect commercial cargo from Sector I-9 or I-10 factories?',
        questionUr: 'کیا سیکٹر I-9 یا I-10 فیکٹری سے کمرشل مال اٹھایا جا سکتا ہے؟',
        answerEn:
          'Yes. We collect full commercial loads from I-9, I-10, Humak, and Rawat industrial zones for direct delivery to Samundri and Faisalabad.',
        answerUr:
          'جی ہاں، ہم I-9، I-10، ہمک اور روات انڈسٹریل ایریا سے کمرشل فل لوڈ براہِ راست سمندری اور فیصل آباد لانے کے لیے گاڑیاں فراہم کرتے ہیں۔',
      },
      {
        questionEn: 'Is furniture protected from rain near Kallar Kahar on M-2?',
        questionUr: 'کیا کلر کہار اور موٹروے پر بارش سے فرنیچر کی حفاظت کا انتظام ہوتا ہے؟',
        answerEn:
          'Yes. Every truck carries thick double waterproof tarpaulins tied securely around the entire load before entering the motorway.',
        answerUr:
          'جی ہاں، موٹروے پر نکلنے سے پہلے ہر گاڑی پر موٹی ڈبل واٹر پروف ترپال اچھی طرح باندھ کر سامان محفوظ کیا جاتا ہے۔',
      },
    ],
    relatedSlugs: [
      'rawalpindi-to-samundri',
      'lahore-to-samundri',
      'peshawar-to-samundri',
      'full-truckload-services-pakistan',
    ],
    expectedText: 'Islamabad ↔ Samundri Home Shifting & Truck Booking',
  },
  {
    slug: 'multan-to-samundri',
    path: '/multan-to-samundri',
    layoutVariant: 'express-corridor',
    leadVehicleId: 'sample',
    titleEn: 'Multan ↔ Samundri Transport',
    titleUr: 'ملتان تا سمندری و سمندری تا ملتان ٹرانسپورٹ',
    metaTitle: 'Multan to Samundri Goods Transport | Warraich Goods',
    metaDescription:
      'Daily M-4 Motorway trucks between Multan, South Punjab & Samundri/Faisalabad. Book Shahzore, Mazda, Sample & Bedford trucks. Call 0300-5370443.',
    badgeEn: 'M-4 Direct Link · Agricultural & Industrial Fleet',
    badgeUr: 'براہِ راست M-4 روٹ · زرعی و صنعتی کارگو',
    h1En: 'Multan ↔ Samundri Agricultural & Industrial Transport',
    h1Ur: 'ملتان تا سمندری اور سمندری تا ملتان زرعی و تجارتی کارگو',
    heroSummaryEn:
      'Fast 4-hour M-4 Motorway dispatch linking Samundri, Gojra, and Faisalabad mandis with Multan Industrial Estate, Dry Port, Vehari Chowk, and South Punjab fertilizer/cotton corridors.',
    heroSummaryUr:
      'سمندری، گوجرہ اور فیصل آباد کی منڈیوں کو ملتان انڈسٹریل اسٹیٹ، ڈرائی پورٹ، وہاڑی چوک اور جنوبی پنجاب کے زرعی و صنعتی بیلٹ سے جوڑنے والی تیز رفتار M-4 موٹروے ٹرک سروس۔',
    originId: 'multan',
    destinationId: 'samundri',
    highwayEn: 'M-4 Multan-Khanewal-Gojra Motorway via Toba / Samundri',
    highwayUr: 'M-4 موٹروے براستہ خانیوال، ٹوبہ ٹیک سنگھ و سمندری',
    transitEn: '3.5 – 4.5 Hours Direct',
    transitUr: '3.5 تا 4.5 گھنٹے براہِ راست',
    distanceEn: '235 km South-Central Belt',
    distanceUr: '235 کلومیٹر براہِ راست کوریڈور',
    image: 'images/cargo-agricultural-produce-grains.webp',
    imageAltEn: 'Agricultural grains, fertilizer, and industrial freight between Multan and Samundri',
    imageAltUr: 'ملتان اور سمندری کے درمیان زرعی اجناس، کھاد اور کمرشل کارگو کی ترسیل',
    shortLinkLabelEn: 'Multan ↔ Samundri',
    shortLinkLabelUr: 'ملتان ↔ سمندری',
    highlightsTitleEn: 'South-Central Punjab M-4 Corridor Highlights',
    highlightsTitleUr: 'ملتان تا سمندری M-4 کوریڈور کی خصوصیات',
    highlightsEn: [
      'Direct M-4 access linking Multan Dry Port & Industrial Estate with Gojra/Samundri exits',
      'Sized cleanly for fertilizer bags, cotton bales, pesticides, animal feed & grain harvests',
      'Returning Mazda, Sample & Bedford trucks serving weekly South Punjab agricultural cycles',
      'Computerized scale slip & FBR bilty compliance included on every mandi or factory run',
    ],
    highlightsUr: [
      'ملتان ڈرائی پورٹ اور انڈسٹریل اسٹیٹ سے M-4 کے ذریعے سمندری و گوجرہ تک براہِ راست رسائی',
      'کھاد، روئی کی گانٹھیں، زرعی ادویات، فیڈ اور سیزنل فصلوں کے لیے موزوں',
      'جنوبی پنجاب سے واپسی مزدا، سیمپل اور بیڈفورڈ گاڑیوں کی باقاعدہ دستیابی',
      'ہر منڈی و فیکٹری کھیپ پر کمپیوٹرائزڈ کانٹا پرچی اور تحریری بلٹی ریکارڈ',
    ],
    cargoTitleEn: 'Agri & Industrial Loads Between Multan & Samundri',
    cargoTitleUr: 'ملتان اور سمندری کے درمیان اہم کارگو',
    cargoTagsEn: [
      'Fertilizer Bags & Agri Inputs',
      'Cotton Lint & Ginning Bales',
      'Wheat, Maize & Seasonal Crops',
      'Multan Industrial Machinery',
      'Flour, Oil & FMCG Cartons',
      'Household & Office Shifting',
    ],
    cargoTagsUr: [
      'کھاد کے تھیلے اور زرعی مداخل',
      'روئی کی گانٹھیں اور کاٹن بیلز',
      'گندم، مکئی اور سیزنل اجناس',
      'ملتان انڈسٹریل اسٹیٹ کا مال',
      'آٹا، آئل اور روزمرہ کمرشل سامان',
      'گھریلو و دفتری سامان شفٹنگ',
    ],
    checkpointsTitleEn: 'Multan & South Punjab Loading Hubs',
    checkpointsTitleUr: 'ملتان اور جنوبی پنجاب کے لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Multan Industrial Estate & Sher Shah Road',
      'Multan Dry Port & Vehari Chowk Yards',
      'Khanewal, Kabirwala & Bahawalpur Belts',
      'M-4 Abdul Hakim & Gojra Interchange',
      'Samundri, Tandlianwala & Kamalia Mandis',
      'Faisalabad Textile & Flour Mill Gates',
    ],
    checkpointsUr: [
      'ملتان انڈسٹریل اسٹیٹ اور شیر شاہ روڈ',
      'ملتان ڈرائی پورٹ اور وہاڑی چوک یارڈز',
      'خانیوال، کبیروالہ اور بہاولپور بیلٹ',
      'M-4 عبدالحکیم اور گوجرہ انٹرچینج',
      'سمندری، تاندلیانوالہ اور کمالیہ غلہ منڈیاں',
      'فیصل آباد ٹیکسٹائل و فلور ملز گیٹس',
    ],
    twoWayNoteEn:
      'Same-day two-way coverage carrying crops & industrial inputs between Multan Dry Port and Central Punjab mandis.',
    twoWayNoteUr:
      'ملتان ڈرائی پورٹ و انڈسٹریل اسٹیٹ اور وسطی پنجاب کی غلہ منڈیوں کے درمیان دونوں اطراف سیم ڈے سروس۔',
    specLabelEn:
      'Contamination-free dedicated sacks/grain loading · Double waterproof tarpaulins against Punjab heat & rain.',
    specLabelUr:
      'کھاد و اجناس کے لیے صاف مخصوص گاڑی · پنجاب کی گرمی و بارش سے بچاؤ کے لیے ڈبل ترپال۔',
    fleetHeadingEn: 'Matched Tonnage Trucks for Multan ↔ Samundri',
    fleetHeadingUr: 'ملتان اور سمندری روٹ کے لیے کمرشل فلیٹ',
    sections: [
      {
        headingEn: '01. Direct 4-Hour M-4 Link Between Multan & Samundri',
        headingUr: '01. ملتان اور سمندری کے درمیان M-4 موٹروے پر 4 گھنٹے کا رابطہ',
        bodyEn: [
          'The M-4 Motorway turns Multan and Samundri into close commercial neighbors. Whether cargo leaves Multan Industrial Estate, Sher Shah, Vehari Chowk, or nearby Kabirwala/Khanewal belts, trucks enter M-4 and reach Gojra and Samundri exits in roughly four hours.',
          'Operating from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, our drivers know every mandi gate, cold storage, flour mill, and ginning factory along the Multan–Samundri–Faisalabad corridor.',
        ],
        bodyUr: [
          'M-4 موٹروے نے ملتان اور سمندری کے تجارتی فاصلے کو انتہائی کم کر دیا ہے۔ ملتان انڈسٹریل اسٹیٹ، شیر شاہ اور وہاڑی چوک سے گاڑیاں تقریباً 4 گھنٹوں میں سمندری اور گوجرہ پہنچ جاتی ہیں۔',
          'چونکہ ہمارا دفتر سمندری میں ہے، ہمارے ڈرائیورز جنوبی و وسطی پنجاب کی تمام منڈیوں، کولڈ اسٹوریج اور جننگ ملز کے راستوں سے بخوبی واقف ہیں۔',
        ],
      },
      {
        headingEn: '02. Dedicated Tonnage for Fertilizer, Cotton & Grain Chains',
        headingUr: '02. کھاد، کپاس اور اجناس کی سپلائی کے لیے مخصوص ٹرک',
        bodyEn: [
          'South Punjab’s agricultural trade moves heavy tonnage in fertilizer, seed bags, pesticides, cotton bales, and poultry feed into Samundri, Tandlianwala, Kamalia, and Faisalabad. We serve bulk weights cleanly on 8–16 ton Extended Sample trucks and 15–28+ ton Bedfords, alongside Mazda 6-Wheelers and Shahzore pickups for faster retail stock.',
          'Every vehicle carries one customer’s load alone so edible grains, seeds, and fertilizer sacks never risk contamination.',
        ],
        bodyUr: [
          'جنوبی پنجاب سے کھاد، بیج، زرعی ادویات، روئی اور پولٹری فیڈ کی بڑی کھیپ سمندری، تاندلیانوالہ اور فیصل آباد آتی ہے، جس کے لیے ہمارے پاس سیمپل (8–16 ٹن) اور بیڈفورڈ (15–28+ ٹن) جبکہ درمیانے لوڈ کے لیے مزدا و شہزور دستیاب ہیں۔',
          'سنگل پارٹی بکنگ کے تحت آپ کے بیج، کھاد یا فوڈ آئٹمز کے ساتھ کسی دوسرے کا سامان شامل نہیں کیا جاتا۔',
        ],
      },
      {
        headingEn: '03. Weather Sealing, Weighbridge Accuracy & Direct Contact',
        headingUr: '03. موسمی تحفظ، درست کانٹا پرچی اور براہِ راست رابطہ',
        bodyEn: [
          'Intense South Punjab sun and sudden monsoon downpours demand reliable waterproof coverage. Double PVC tarpaulins and tight side ropes protect every sack from Multan to Samundri.',
          'Computerized scale slips, written bilty under NTN 7779394-1, and direct driver mobile numbers are shared immediately so mandi or factory teams prepare unloading labor on time.',
        ],
        bodyUr: [
          'ملتان کی گرمی اور بارش میں بوریوں اور کارٹن کی حفاظت کے لیے ہر گاڑی پر ڈبل واٹر پروف ترپال باندھی جاتی ہے۔',
          'روانگی پر کمپیوٹرائزڈ کانٹا پرچی، تحریری بلٹی (NTN 7779394-1) اور ڈرائیور کا نمبر فوری فراہم کیا جاتا ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does it take to haul cargo between Multan and Samundri?',
        questionUr: 'ملتان اور سمندری کے درمیان مال پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Via the M-4 Motorway, a full Shahzore, Mazda, or Sample truck usually completes the trip in 3.5 to 4.5 hours.',
        answerUr:
          'M-4 موٹروے کے راستے ملتان اور سمندری کے درمیان گاڑی پہنچنے میں عموماً 3.5 سے 4.5 گھنٹے لگتے ہیں۔',
      },
      {
        questionEn: 'Do you carry bulk fertilizer and cotton bales between Multan and Samundri?',
        questionUr: 'کیا ملتان اور سمندری کے درمیان کھاد اور روئی کی گانٹھوں کا فل لوڈ کیا جاتا ہے؟',
        answerEn:
          'Yes. Dedicated Mazda, Sample, and Bedford trucks haul fertilizer bags, cotton bales, seed, and grain covered with waterproof tarpaulins.',
        answerUr:
          'جی ہاں، کھاد، روئی کی گانٹھوں، بیج اور غلہ کے لیے واٹر پروف ترپال والے مزدا، سیمپل اور بیڈفورڈ ٹرک دستیاب ہیں۔',
      },
      {
        questionEn: 'Can I book a return truck from Multan Industrial Estate or Bahawalpur Road?',
        questionUr: 'کیا ملتان انڈسٹریل اسٹیٹ یا بہاولپور روڈ سے واپسی گاڑی مل سکتی ہے؟',
        answerEn:
          'Yes. Our trucks regularly deliver into Multan and neighboring districts and are available for backhaul loading straight to Samundri and Faisalabad.',
        answerUr:
          'جی ہاں، ملتان اور قریبی اضلاع میں مال اتارنے والی ہماری گاڑیاں سمندری اور فیصل آباد واپسی لوڈ کے لیے بک کی جا سکتی ہیں۔',
      },
      {
        questionEn: 'How do I get a freight rate for Multan ↔ Samundri?',
        questionUr: 'ملتان تا سمندری کرایہ معلوم کرنے کا طریقہ کیا ہے؟',
        answerEn:
          'Call or WhatsApp 0300-5370443 or select Multan and Samundri in our online rate inquiry form.',
        answerUr:
          '0300-5370443 پر کال یا واٹس ایپ کریں یا ہمارے آن لائن بکنگ کیلکولیٹر میں ملتان اور سمندری منتخب کر کے کرایہ پوچھیں۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-faisalabad-samundri',
      'karachi-to-samundri',
      'lahore-to-samundri',
      'full-truckload-services-pakistan',
    ],
    expectedText: 'Multan ↔ Samundri Agricultural & Industrial Transport',
  },
  {
    slug: 'rawalpindi-to-samundri',
    path: '/rawalpindi-to-samundri',
    layoutVariant: 'shifting-corridor',
    leadVehicleId: 'shehzore',
    titleEn: 'Rawalpindi ↔ Samundri Transport',
    titleUr: 'راولپنڈی تا سمندری و سمندری تا راولپنڈی ٹرک سروس',
    metaTitle: 'Rawalpindi to Samundri Truck Loads | Warraich Goods',
    metaDescription:
      'Two-way trucks between Rawalpindi markets, Saddar & Chakri and Samundri via M-2 & M-4. Book Shahzore, Mazda, Sample & Bedford trucks. Call 0300-5370443.',
    badgeEn: 'Potohar & Central Punjab · M-2 / M-4 Corridor',
    badgeUr: 'راولپنڈی و سمندری روٹ · M-2 و M-4 موٹروے',
    h1En: 'Rawalpindi ↔ Samundri Commercial Cargo & Shifting',
    h1Ur: 'راولپنڈی تا سمندری اور سمندری تا راولپنڈی کارگو و شفٹنگ',
    heroSummaryEn:
      'Two-way dedicated truck dispatch via Thalian & Chakri interchanges linking Samundri & Faisalabad with Rawalpindi Raja Bazar, Pirwadhai, Ganjmandi, Saddar, Chaklala, and Bahria Town.',
    heroSummaryUr:
      'ٹھلیاں اور چکری انٹرچینج کے ذریعے سمندری و فیصل آباد کو راولپنڈی کے راجہ بازار، پیر ودہائی، گنج منڈی، صدر، چکلالہ اور بحریہ ٹاؤن سے ملانے والی دو طرفہ ٹرک بکنگ اور شفٹنگ سروس۔',
    originId: 'rawalpindi',
    destinationId: 'samundri',
    highwayEn: 'Thalian / Chakri Interchange via M-2 & M-4 Motorway',
    highwayUr: 'ٹھلیاں / چکری انٹرچینج براستہ M-2 اور M-4 موٹروے',
    transitEn: '4.5 – 5.5 Hours Motorway',
    transitUr: '4.5 تا 5.5 گھنٹے موٹروے',
    distanceEn: '340 km Potohar Route',
    distanceUr: '340 کلومیٹر پوٹھوہار کوریڈور',
    image: 'images/fleet-sample-extended.webp',
    imageAltEn: 'Commercial freight and shifting trucks between Rawalpindi and Samundri',
    imageAltUr: 'راولپنڈی اور سمندری کے درمیان تجارتی کارگو اور گھریلو شفٹنگ ٹرک',
    shortLinkLabelEn: 'Rawalpindi ↔ Samundri',
    shortLinkLabelUr: 'راولپنڈی ↔ سمندری',
    highlightsTitleEn: 'Rawalpindi Wholesale & Family Transfer Capabilities',
    highlightsTitleUr: 'راولپنڈی مارکیٹس اور فیملی شفٹنگ کی سہولیات',
    highlightsEn: [
      'Pickups near Pirwadhai, IJP Road, Ganjmandi, Raja Bazar, Rawat, Chakri & Bahria Phases',
      'Clean full-truck solutions for commercial stock, military/government family transfers & machinery',
      'Regular M-2 return slots bypassing slow GT Road bottlenecks at Gujar Khan & Jhelum',
      'Firm PKR pricing, driver mobile number & written bilty under NTN 7779394-1',
    ],
    highlightsUr: [
      'پیر ودہائی، آئی جے پی روڈ، گنج منڈی، راجہ بازار، روات، چکری اور بحریہ ٹاؤن سے پک اپ',
      'تجارتی اسٹاک، فیملی و سرکاری ٹرانسفرز اور مشینری کے لیے صاف مخصوص گاڑیاں',
      'جی ٹی روڈ کے ٹریفک جام سے بچتے ہوئے ٹھلیاں یا چکری کے ذریعے براہِ راست موٹروے سفر',
      'طے شدہ کرایہ، ڈرائیور موبائل نمبر اور NTN 7779394-1 کے تحت تحریری بلٹی',
    ],
    cargoTitleEn: 'Potohar Trade & Relocation Shipments',
    cargoTitleUr: 'راولپنڈی کوریڈور کا اہم سامان',
    cargoTagsEn: [
      'Ganjmandi Wholesale Groceries',
      'Family & Armed Forces Transfers',
      'Auto Parts & Hardware Cartons',
      'Machinery & Power Generators',
      'Sanitary Ware & Building Stock',
      'Grain, Flour & Timber Lots',
    ],
    cargoTagsUr: [
      'گنج منڈی ہول سیل راشن و گھی',
      'فیملی اور سرکاری ملازمین کی شفٹنگ',
      'آٹو پارٹس اور ہارڈ ویئر کارٹن',
      'کمرشل مشینری اور جنریٹرز',
      'سینیٹری و تعمیراتی سامان',
      'غلہ، آٹا اور لکڑی کا مال',
    ],
    checkpointsTitleEn: 'Rawalpindi Pickups & Interchange Gates',
    checkpointsTitleUr: 'راولپنڈی کے پک اپ اور انٹرچینج پوائنٹس',
    checkpointsEn: [
      'Pirwadhai & IJP Road Logistics Strip',
      'Ganjmandi, Raja Bazar & City Saddar Road',
      'Chaklala Scheme III, Saddar & Askari Sectors',
      'Bahria Town Phases 1–8 & DHA Rawalpindi',
      'Rawat Industrial Estate & Chakri Road Yards',
      'Thalian & Chakri M-2 Motorway Entry',
    ],
    checkpointsUr: [
      'پیر ودہائی اور آئی جے پی روڈ ٹرانسپورٹ حب',
      'گنج منڈی، راجہ بازار اور سٹی صدر روڈ',
      'چکلالہ اسکیم 3، صدر اور عسکری سیکٹرز',
      'بحریہ ٹاؤن فیز 1 تا 8 اور ڈی ایچ اے راولپنڈی',
      'روات انڈسٹریل اسٹیٹ اور چکری روڈ یارڈز',
      'ٹھلیاں اور چکری M-2 موٹروے انٹری',
    ],
    twoWayNoteEn:
      'Outbound agricultural & textile loads from Samundri to Rawalpindi plus daily return trucks for Ganjmandi traders and relocating families.',
    twoWayNoteUr:
      'سمندری سے راولپنڈی زرعی و تجارتی لوڈ روانگی اور گنج منڈی کے تاجروں و فیملیز کے لیے روزانہ واپسی گاڑیاں۔',
    specLabelEn:
      'Raja Bazar compact pickup routing · Military/Govt transfer bilty receipts under NTN 7779394-1.',
    specLabelUr:
      'راجہ بازار کے لیے شہزور پک اپ کی سہولت · سرکاری و فیملی ٹرانسفرز کے لیے NTN 7779394-1 بلٹی۔',
    fleetHeadingEn: 'Fleet Options for Rawalpindi ↔ Samundri',
    fleetHeadingUr: 'راولپنڈی اور سمندری روٹ کے لیے کمرشل فلیٹ',
    sections: [
      {
        headingEn: '01. Connecting Potohar Markets & Cantonment Transfers With Samundri',
        headingUr: '01. پوٹھوہار مارکیٹس اور فیملی ٹرانسفرز کا سمندری سے رابطہ',
        bodyEn: [
          'Rawalpindi bridges Northern Punjab, Azad Kashmir, and Potohar trade with Central Punjab. Wholesalers in Ganjmandi, Raja Bazar, Pirwadhai, and Rawat ship supplies south regularly, while transferring households in Chaklala, Askari, Saddar, and Bahria Town relocate cleanly back to Samundri, Gojra, and Faisalabad.',
          'Entering M-2 at Chakri or Thalian avoids congested GT Road bottlenecks through Gujar Khan and Jhelum, keeping transit fast and predictable.',
        ],
        bodyUr: [
          'راولپنڈی شمالی پنجاب، کشمیر اور پوٹھوہار کو وسطی پنجاب سے جوڑتا ہے۔ گنج منڈی، راجہ بازار، پیر ودہائی اور روات سے تاجر مال بھیجتے ہیں جبکہ چکلالہ، صدر، عسکری اور بحریہ ٹاؤن سے فیملیز سمندری و فیصل آباد شفٹ ہوتی ہیں۔',
          'چکری یا ٹھلیاں انٹرچینج کے ذریعے جی ٹی روڈ کے رش سے بچتے ہوئے موٹروے پر تیز اور محفوظ سفر ممکن ہوتا ہے۔',
        ],
      },
      {
        headingEn: '02. Agile Shahzore Pickups for Old Bazar Lanes & Larger Rigs for IJP/Rawat',
        headingUr: '02. تنگ بازاروں کے لیے شہزور اور بڑے گوداموں کے لیے مزدا و سیمپل',
        bodyEn: [
          'Dense wholesale streets around Raja Bazar, Bohar Bazar, and City Saddar leave narrow windows for commercial loading. Our 1–3.5 ton Shahzore pickups handle compact shop and flat collections effortlessly, while 4–10 ton Mazda 6-Wheelers and 8–16 ton Sample Extended rigs load at spacious IJP Road, Pirwadhai, Chakri, and Rawat godowns.',
          'Your sealed cargo stays aboard one single vehicle from pickup gate to doorstep—never repacked at any intermediate stand.',
        ],
        bodyUr: [
          'راجہ بازار اور بوہر بازار جیسے پرہجوم علاقوں میں لوڈنگ کے لیے ہماری 1 تا 3.5 ٹن شہزور پک اپ آسانی سے پہنچ جاتی ہے، جبکہ آئی جے پی روڈ، پیر ودہائی، چکری اور روات کے بڑے گوداموں کے لیے مزدا و سیمپل ٹرک دستیاب ہیں۔',
          'آپ کا سامان راستے میں کسی دوسرے اڈے پر اتارا یا بدلا نہیں جاتا۔',
        ],
      },
      {
        headingEn: '03. M-2 Return Backhaul Value & Official Transfer Receipts',
        headingUr: '03. M-2 واپسی کرایہ اور سرکاری ٹرانسفر بلٹی رسید',
        bodyEn: [
          'Because Samundri trucks haul wheat, flour, and textile lots to twin-city wholesale yards weekly, return slots regularly open up at fair backhaul pricing rather than double one-way local truck rates.',
          'Official bilty paperwork (NTN: 7779394-1) for transfer reimbursement, double waterproof tarpaulins, and direct driver mobile contact come standard.',
        ],
        bodyUr: [
          'سمندری سے غلہ، آٹا اور ٹیکسٹائل لے کر جانے والی گاڑیاں راولپنڈی سے واپسی پر مناسب بیک ہال ریٹ میں دستیاب ہوتی ہیں۔',
          'سرکاری ٹرانسفر کلیم کے لیے NTN 7779394-1 تحریری بلٹی، ڈبل واٹر پروف ترپال اور ڈرائیور کا نمبر ہر بکنگ میں شامل ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can you dispatch a truck from Pirwadhai or Raja Bazar to Samundri?',
        questionUr: 'کیا پیر ودہائی یا راجہ بازار سے سمندری کے لیے گاڑی مل سکتی ہے؟',
        answerEn:
          'Yes. We regularly dispatch Shahzore pickups and Mazda trucks for commercial lots around Pirwadhai, IJP Road, Ganjmandi, Raja Bazar, and Rawat.',
        answerUr:
          'جی ہاں، پیر ودہائی، آئی جے پی روڈ، گنج منڈی، راجہ بازار اور روات سے سمندری کے لیے شہزور اور مزدا گاڑیاں باقاعدگی سے بک کی جاتی ہیں۔',
      },
      {
        questionEn: 'How much time does a truck take between Rawalpindi and Samundri?',
        questionUr: 'راولپنڈی اور سمندری کے درمیان گاڑی پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Entering via Thalian or Chakri Interchange onto M-2 and M-4 normally brings your dedicated truck between Rawalpindi and Samundri in 4.5 to 5.5 hours.',
        answerUr:
          'ٹھلیاں یا چکری انٹرچینج کے ذریعے M-2 اور M-4 موٹروے پر سفر عموماً 4.5 سے 5.5 گھنٹوں میں مکمل ہو جاتا ہے۔',
      },
      {
        questionEn: 'Do you support military or government family shifting from Rawalpindi?',
        questionUr: 'کیا راولپنڈی سے سرکاری یا فیملی شفٹنگ کے لیے ٹرک سروس دستیاب ہے؟',
        answerEn:
          'Yes. We provide clean tarpaulin-covered Shahzore and Mazda trucks with official bilty receipts for household transfers between Rawalpindi and Samundri.',
        answerUr:
          'جی ہاں، چکلالہ، صدر، بحریہ ٹاؤن اور ڈی ایچ اے سے سمندری و فیصل آباد فیملی شفٹنگ کے لیے صاف گاڑیاں مع باقاعدہ بلٹی دستیاب ہیں۔',
      },
      {
        questionEn: 'How can I book a Rawalpindi ↔ Samundri load today?',
        questionUr: 'راولپنڈی اور سمندری کا لوڈ آج بک کرنے کا طریقہ کیا ہے؟',
        answerEn:
          'Call or WhatsApp 0300-5370443 with your loading location, estimated tonnage, and preferred timing for an immediate quote.',
        answerUr:
          'لوڈنگ لوکیشن، اندازاً وزن اور وقت 0300-5370443 پر کال یا واٹس ایپ کر کے فوری کرایہ اور گاڑی کنفرم کریں۔',
      },
    ],
    relatedSlugs: [
      'islamabad-to-samundri',
      'peshawar-to-samundri',
      'lahore-to-samundri',
      'full-truckload-services-pakistan',
    ],
    expectedText: 'Rawalpindi ↔ Samundri Commercial Cargo & Shifting',
  },
  {
    slug: 'peshawar-to-samundri',
    path: '/peshawar-to-samundri',
    layoutVariant: 'long-haul',
    leadVehicleId: 'sample',
    titleEn: 'Peshawar ↔ Samundri Transport',
    titleUr: 'پشاور تا سمندری و سمندری تا پشاور گڈز ٹرانسپورٹ',
    metaTitle: 'Peshawar to Samundri Truck Transport | Warraich Goods',
    metaDescription:
      'Inter-provincial cargo & shifting between Peshawar & Samundri via M-1, M-2 & M-4 Motorways. Book Mazda, Sample & Bedford trucks. Call 0300-5370443.',
    badgeEn: 'KP ↔ Punjab Corridor · M-1, M-2 & M-4 Motorways',
    badgeUr: 'خیبرپختونخوا تا پنجاب · M-1، M-2 اور M-4',
    h1En: 'Peshawar ↔ Samundri Inter-Provincial Truck Freight',
    h1Ur: 'پشاور تا سمندری اور سمندری تا پشاور بین الصوبائی ٹرانسپورٹ',
    heroSummaryEn:
      'Direct inter-provincial M-1, M-2, and M-4 Motorway truck service between Samundri & Faisalabad mills/mandis and Peshawar Ring Road, Hayatabad Industrial Estate, Chamkani, Mardan, and Nowshera.',
    heroSummaryUr:
      'سمندری و فیصل آباد اور پشاور رنگ روڈ، حیات آباد انڈسٹریل اسٹیٹ، چمکنی، مردان و نوشہرہ کے درمیان M-1، M-2 اور M-4 موٹروے پر براہِ راست بین الصوبائی فل ٹرک لوڈ سروس۔',
    originId: 'peshawar',
    destinationId: 'samundri',
    highwayEn: 'M-1 Peshawar-Islamabad, M-2 & M-4 Motorways',
    highwayUr: 'M-1 پشاور موٹروے، M-2 اور M-4 موٹروے',
    transitEn: '7 – 8.5 Hours Express Motorway',
    transitUr: '7 تا 8.5 گھنٹے موٹروے ایکسپریس',
    distanceEn: '505 km Inter-Provincial',
    distanceUr: '505 کلومیٹر بین الصوبائی روٹ',
    image: 'images/cargo-heavy-machinery-steel.webp',
    imageAltEn: 'Heavy machinery, marble, and wholesale freight between Peshawar and Samundri',
    imageAltUr: 'پشاور اور سمندری کے درمیان ہیوی مشینری، ماربل اور تجارتی کارگو',
    shortLinkLabelEn: 'Peshawar ↔ Samundri',
    shortLinkLabelUr: 'پشاور ↔ سمندری',
    highlightsTitleEn: 'KP–Punjab Inter-Provincial Checkpoint & Motorway Standards',
    highlightsTitleUr: 'خیبرپختونخوا تا پنجاب چیک پوسٹ اور موٹروے معیارات',
    highlightsEn: [
      'Unbroken M-1, M-2 & M-4 motorway corridor straight between Peshawar and Central Punjab',
      'Loading at Ring Road Truck Adda, Hayatabad Industrial Estate, Chamkani, Board & Karkhano',
      'Outbound flour, sugar, corn & yarn to KP paired with return marble, timber & factory backhauls',
      'Verified NTN 7779394-1 bilty paperwork ready for Attock & motorway checkpoint inspections',
    ],
    highlightsUr: [
      'پشاور سے وسطی پنجاب تک مسلسل M-1، M-2 اور M-4 موٹروے کا محفوظ اور تیز ترین راستہ',
      'رنگ روڈ، حیات آباد انڈسٹریل اسٹیٹ، چمکنی، بورڈ اور کارخانوں مارکیٹ سے لوڈنگ',
      'سمندری سے آٹا، چینی، مکئی اور دھاگہ روانگی اور پشاور سے واپسی ماربل و لکڑی کا بیک ہال',
      'اٹک اور موٹروے چیک پوسٹس کی کلیئرنس کے لیے NTN 7779394-1 کے تحت مکمل بلٹی کاغذات',
    ],
    cargoTitleEn: 'Inter-Provincial Freight Between KP & Punjab',
    cargoTitleUr: 'کے پی کے اور پنجاب کا بین الصوبائی کارگو',
    cargoTagsEn: [
      'Hayatabad Marble, Footwear & Plastics',
      'Tobacco, Dry Fruit & Seasonal Produce',
      'Timber, Hardware & Glass Sheets',
      'Punjab Flour, Corn & Poultry Feed',
      'Industrial Plant & Commercial Stock',
      'Household Moves KP ↔ Punjab',
    ],
    cargoTagsUr: [
      'حیات آباد ماربل، پلاسٹک و جوتا فیکٹری مال',
      'تمباکو، خشک میوہ جات اور موسمی پھل',
      'لکڑی، ہارڈ ویئر اور شیشہ کی چادریں',
      'پنجاب سے آٹا، مکئی و پولٹری فیڈ',
      'صنعتی پلانٹ و کمرشل اسٹاک',
      'کے پی کے تا پنجاب گھریلو شفٹنگ',
    ],
    checkpointsTitleEn: 'Peshawar, Mardan & Highway Checkpoints Covered',
    checkpointsTitleUr: 'پشاور، مردان اور موٹروے چیک پوائنٹس',
    checkpointsEn: [
      'Hayatabad Industrial Estate & Jamrud Road',
      'Peshawar Ring Road & GT Road Chamkani',
      'Tarnab Farm, Charsadda Road & Board Bazar',
      'Nearby Mardan & Nowshera Industrial Hubs',
      'M-1 Attock Bridge & Swabi Interchange',
      'M-2 & M-4 Direct Descent to Samundri',
    ],
    checkpointsUr: [
      'حیات آباد انڈسٹریل اسٹیٹ اور جمرود روڈ',
      'پشاور رنگ روڈ اور جی ٹی روڈ چمکنی',
      'ترناب فارم، چارسدہ روڈ اور بورڈ بازار',
      'قریبی مردان اور نوشہرہ انڈسٹریل مراکز',
      'M-1 اٹک پل اور صوابی انٹرچینج',
      'M-2 اور M-4 کے ذریعے سمندری ڈسپیچ',
    ],
    twoWayNoteEn:
      'Regular KP supply runs carrying Punjab flour, corn & textiles north plus backhaul trucks hauling Hayatabad goods back to Samundri.',
    twoWayNoteUr:
      'سمندری سے پشاور آٹا، مکئی و کپڑا سپلائی اور واپسی پر حیات آباد و پشاور سے مال لانے کے لیے ہفتہ وار بیک ہال گاڑیاں۔',
    specLabelEn:
      'Attock & M-1 checkpoint bilty readiness · Double tarpaulin weather protection through Salt Range.',
    specLabelUr:
      'اٹک اور M-1 چیک پوسٹ کے لیے مکمل کاغذات · سالٹ رینج کے موسم کے لیے ڈبل ترپال کی حفاظت۔',
    fleetHeadingEn: 'Inter-Provincial Fleet for Peshawar ↔ Samundri',
    fleetHeadingUr: 'پشاور اور سمندری روٹ کے لیے بین الصوبائی فلیٹ',
    sections: [
      {
        headingEn: '01. Direct KP–Punjab Motorway Corridor (7 to 8.5 Hours)',
        headingUr: '01. خیبرپختونخوا تا پنجاب براہِ راست موٹروے کوریڈور (7 تا 8.5 گھنٹے)',
        bodyEn: [
          'Moving commercial cargo between Khyber Pakhtunkhwa and Central Punjab requires experienced drivers accustomed to Attock crossings, highway toll corridors, and clean inter-provincial documentation. Warraich Goods runs Mazda 6-Wheelers, Sample Extended rigs, Bedford haulers, and Shahzore pickups nonstop via M-1, M-2, and M-4.',
          'Rather than cross-loading shipments onto unfamiliar local trucks at Attock or Rawalpindi, your cargo rides untouched inside one booked vehicle between Peshawar and Samundri/Faisalabad.',
        ],
        bodyUr: [
          'پشاور اور وسطی پنجاب کے درمیان بین الصوبائی سفر کے لیے اٹک پل، چیک پوسٹس اور موٹروے کاغذات کی درستگی بے حد اہم ہے۔ وڑائچ گڈز مزدا، سیمپل، بیڈفورڈ اور شہزور گاڑیوں کے ذریعے M-1، M-2 اور M-4 پر نان اسٹاپ سروس فراہم کرتا ہے۔',
          'راستے میں دوسری گاڑی میں مال بدلنے کے بجائے آپ کا سامان اسی گاڑی میں 7 تا 8.5 گھنٹوں میں منزل پر پہنچتا ہے۔',
        ],
      },
      {
        headingEn: '02. Hayatabad Industrial Estate, Ring Road & Mardan Pickups',
        headingUr: '02. حیات آباد انڈسٹریل اسٹیٹ، رنگ روڈ اور مردان سے لوڈنگ',
        bodyEn: [
          'We dispatch directly across Hayatabad Industrial Estate, Peshawar Ring Road, Tarnab Farm, Charsadda Road, GT Road Chamkani, and neighboring Mardan or Nowshera routes. Factories transport marble slabs, plastic pipes, pharmaceutical cartons, and footwear, while dealers move tobacco, dry fruits, and timber south.',
          'Outbound Samundri and Faisalabad trade houses continuously ship wheat flour, corn, poultry feed, sugar, and textiles to KP—creating dependable weekly return capacity back toward Central Punjab.',
        ],
        bodyUr: [
          'ہم حیات آباد انڈسٹریل اسٹیٹ، پشاور رنگ روڈ، ترناب فارم، چارسدہ روڈ، چمکنی اور مردان و نوشہرہ سے کمرشل لوڈنگ کرتے ہیں جہاں سے ماربل، پلاسٹک، تمباکو، لکڑی اور خشک میوہ جات پنجاب لائے جاتے ہیں۔',
          'سمندری سے پشاور آٹا، مکئی، فیڈ اور کپڑا لے کر جانے والی گاڑیاں واپسی پر مناسب بیک ہال ریٹ میں دستیاب رہتی ہیں۔',
        ],
      },
      {
        headingEn: '03. Checkpoint-Ready Bilty, Weighbridge Verification & Tarpaulins',
        headingUr: '03. چیک پوسٹ کلیئرنس بلٹی، کانٹا پرچی اور ڈبل ترپال',
        bodyEn: [
          'Inter-provincial transport involves routine document verification at highway checkpoints along M-1 and M-2. Every truck carries a stamped written bilty under NTN 7779394-1, full shipper/consignee contacts, driver CNIC record, and computerized weighbridge slips.',
          'Heavy double waterproof tarpaulins and side ropes lock down timber, tobacco, electronics, and family furniture against wind and rain.',
        ],
        bodyUr: [
          'M-1 اور M-2 موٹروے پر چیکنگ کے لیے ہماری ہر گاڑی کے پاس NTN 7779394-1 کے تحت مہر شدہ تحریری بلٹی، ڈرائیور شناختی ریکارڈ اور کمپیوٹرائزڈ کانٹا پرچی موجود ہوتی ہے۔',
          'بارش اور تیز ہوا سے بچاؤ کے لیے ڈبل واٹر پروف ترپال اور مضبوط رسیوں کے ساتھ سامان مکمل طور پر محفوظ رہتا ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does a truck take between Peshawar and Samundri?',
        questionUr: 'پشاور اور سمندری کے درمیان گاڑی پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Via M-1, M-2, and M-4 Motorways, a dedicated truck typically completes the trip in 7 to 8.5 hours.',
        answerUr:
          'M-1، M-2 اور M-4 موٹروے کے راستے پشاور اور سمندری کے درمیان گاڑی عموماً 7 سے 8.5 گھنٹوں میں پہنچ جاتی ہے۔',
      },
      {
        questionEn: 'Can you pick up cargo from Hayatabad Industrial Estate or Ring Road?',
        questionUr: 'کیا حیات آباد انڈسٹریل اسٹیٹ یا رنگ روڈ سے مال لوڈ کیا جا سکتا ہے؟',
        answerEn:
          'Yes. We pick up dedicated truckloads from Hayatabad Industrial Estate, Ring Road, Chamkani, and neighboring Mardan/Nowshera routes.',
        answerUr:
          'جی ہاں، حیات آباد انڈسٹریل اسٹیٹ، رنگ روڈ، چمکنی اور مردان و نوشہرہ سے براہِ راست مکمل گاڑی لوڈ کروائی جا سکتی ہے۔',
      },
      {
        questionEn: 'What paperwork is provided for KP to Punjab highway checks?',
        questionUr: 'خیبرپختونخوا تا پنجاب سفر کے لیے کون سے کاغذات دیے جاتے ہیں؟',
        answerEn:
          'Every dispatch includes an official written bilty under NTN 7779394-1, driver verification details, and computerized weighbridge slips.',
        answerUr:
          'ہر گاڑی کو NTN 7779394-1 کے تحت باقاعدہ تحریری بلٹی، ڈرائیور کی تفصیل اور کمپیوٹرائزڈ کانٹا پرچی فراہم کی جاتی ہے۔',
      },
      {
        questionEn: 'Do you book home shifting between Peshawar and Samundri?',
        questionUr: 'کیا پشاور اور سمندری کے درمیان گھر کا سامان شفٹ کرنے کی سروس دستیاب ہے؟',
        answerEn:
          'Yes. Dedicated Shahzore pickups and Mazda 6-Wheelers covered with double waterproof tarpaulins are available via 0300-5370443 (office 9 AM – 6 PM, WhatsApp 24/7).',
        answerUr:
          'جی ہاں، گھریلو سامان کی محفوظ شفٹنگ کے لیے ڈبل ترپال والی شہزور یا مزدا گاڑی 0300-5370443 پر بک کی جا سکتی ہے (دفتر 9 تا 6، واٹس ایپ 24/7)۔',
      },
    ],
    relatedSlugs: [
      'islamabad-to-samundri',
      'rawalpindi-to-samundri',
      'full-truckload-services-pakistan',
      'goods-transport-faisalabad-samundri',
    ],
    expectedText: 'Peshawar ↔ Samundri Inter-Provincial Truck Freight',
  },
  {
    slug: 'goods-transport-gojra',
    path: '/goods-transport-gojra',
    layoutVariant: 'express-corridor',
    leadVehicleId: 'mazda',
    titleEn: 'Gojra Goods Transport & Shifting',
    titleUr: 'گوجرہ گڈز ٹرانسپورٹ اور شفٹنگ',
    metaTitle: 'Goods Transport & Truck Booking Gojra | Warraich Goods',
    metaDescription:
      'Dedicated full-truckload goods transport and home shifting in Gojra across Pakistan. Book Shahzore, Mazda, Sample & Bedford via M-4. Call 0300-5370443.',
    badgeEn: 'Gojra & M-4 Interchange · Dispatched from Samundri HQ · Since 2008',
    badgeUr: 'گوجرہ و M-4 انٹرچینج · مرکزی دفتر سمندری ڈسپیچ · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Gojra',
    h1Ur: 'گوجرہ میں بااعتماد گڈز ٹرانسپورٹ اور گھریلو شفٹنگ',
    heroSummaryEn:
      'Located just 25–30 km from our 466 Chowk, Samundri head office, Warraich Goods Transport Company provides fast Shahzore, Mazda, Sample, and Bedford truck positioning across Gojra Ghalla Mandi, M-4 Interchange, and residential colonies for nationwide FTL freight and home shifting.',
    heroSummaryUr:
      'سمندری 466 چوک ہیڈ آفس سے محض 25 تا 30 کلومیٹر کی مسافت پر وڑائچ گڈز ٹرانسپورٹ کمپنی گوجرہ غلہ منڈی، شوگر ملز، M-4 انٹرچینج اور رہائشی کالونیوں سے پورے پاکستان کے لیے مکمل گاڑی (FTL) اور گھریلو شفٹنگ کی تیز رفتار سروس فراہم کرتی ہے۔',
    originId: 'gojra',
    destinationId: 'samundri',
    highwayEn: 'Samundri–Gojra Road & M-4 Motorway Interchange',
    highwayUr: 'سمندری گوجرہ روڈ اور M-4 موٹروے انٹرچینج',
    transitEn: '30 – 45 Mins Truck Positioning',
    transitUr: '30 تا 45 منٹ میں گاڑی پہنچ',
    distanceEn: '28 km from Samundri HQ · All Pakistan',
    distanceUr: 'سمندری ہیڈ آفس سے 28 کلومیٹر · ملک بھر',
    image: 'images/cargo-agricultural-produce-grains.webp',
    imageAltEn: 'Commercial grain and industrial freight loading in Gojra by Warraich Goods',
    imageAltUr: 'گوجرہ غلہ منڈی اور صنعتی کارگو لوڈنگ - وڑائچ گڈز ٹرانسپورٹ کمپنی',
    shortLinkLabelEn: 'Gojra Transport',
    shortLinkLabelUr: 'گوجرہ ٹرانسپورٹ',
    highlightsTitleEn: 'Gojra & M-4 Dispatch Capabilities',
    highlightsTitleUr: 'گوجرہ اور M-4 انٹرچینج ٹرانسپورٹ خصوصیات',
    highlightsEn: [
      'Rapid 30–45 minute truck arrival in Gojra from our verified 466 Chowk, Samundri head office',
      'Direct M-4 Motorway access for fast shipments toward Lahore, Multan, Islamabad & Karachi',
      'Full-truckload agricultural grain, sugar, flour, and poultry feed transport with waterproof tarpaulins',
      'Dedicated family home shifting and office relocation with FBR NTN 7779394-1 official bilty',
    ],
    highlightsUr: [
      'سمندری 466 چوک ہیڈ آفس سے گوجرہ میں 30 تا 45 منٹ میں گاڑی کی فوری آمد',
      'لاہور، ملتان، اسلام آباد اور کراچی کے لیے M-4 موٹروے انٹرچینج تک براہِ راست رسائی',
      'غلہ منڈی، چینی، آٹا اور پولٹری فیڈ کی ڈبل واٹر پروف ترپال کے ساتھ مکمل گاڑی لوڈنگ',
      'گھریلو سامان کی محفوظ شفٹنگ اور کارپوریٹ مال کے لیے NTN 7779394-1 آفیشل بلٹی',
    ],
    cargoTitleEn: 'Common Gojra Commercial & Household Loads',
    cargoTitleUr: 'گوجرہ سے عام لوڈ ہونے والا سامان',
    cargoTagsEn: [
      'Wheat & Corn Sacks',
      'Sugar & Flour Mill Stock',
      'Poultry Feed & Chicks Supplies',
      'Home Furniture Shifting',
      'Cotton & Agro Hardware',
      'Shop & Wholesale Inventory',
    ],
    cargoTagsUr: [
      'گندم، مکئی اور اجناس',
      'چینی و آٹا ملز اسٹاک',
      'پولٹری فیڈ و فارم سپلائز',
      'گھریلو فرنیچر شفٹنگ',
      'کپاس و زرعی آلات',
      'دکانوں کا تھوک سامان',
    ],
    checkpointsTitleEn: 'Gojra Loading Zones & Landmarks',
    checkpointsTitleUr: 'گوجرہ کے اہم لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Gojra Ghalla Mandi',
      'M-4 Gojra Motorway Interchange',
      'Samundri–Gojra Road',
      'Jhang Road & Pensra Belt',
      'Toba Road Industrial Units',
      'Housing & Model Town Colonies',
    ],
    checkpointsUr: [
      'گوجرہ غلہ منڈی',
      'M-4 گوجرہ موٹروے انٹرچینج',
      'سمندری گوجرہ روڈ',
      'جھنگ روڈ و پینسرہ بیلٹ',
      'ٹوبہ روڈ ملز ایریا',
      'ماڈل ٹاؤن و رہائشی کالونیاں',
    ],
    twoWayNoteEn:
      'Direct outbound full truckloads from Gojra across Pakistan and discounted return backhauls from Karachi, Lahore & Islamabad to Gojra.',
    twoWayNoteUr:
      'گوجرہ سے پورے پاکستان کے لیے براہِ راست فل ٹرک لوڈ اور کراچی، لاہور و اسلام آباد سے گوجرہ واپسی بیک ہال کی سہولت۔',
    specLabelEn:
      'Dispatched from verified Samundri Google Maps HQ · Written bilty, computer scale slip & double tarpaulins.',
    specLabelUr:
      'مصدقہ سمندری گوگل میپس ہیڈ آفس سے ڈسپیچ · تحریری بلٹی، کمپیوٹر کانٹا پرچی اور ڈبل ترپال۔',
    fleetHeadingEn: 'Trucks Available for Gojra FTL & Shifting',
    fleetHeadingUr: 'گوجرہ کے لیے دستیاب کمرشل اور شفٹنگ گاڑیاں',
    sections: [
      {
        headingEn: '01. Fast Dispatch from Samundri HQ to Gojra Mandis & Mills',
        headingUr: '01. سمندری ہیڈ آفس سے گوجرہ منڈیوں اور ملز کے لیے فوری ڈسپیچ',
        bodyEn: [
          'Because Gojra lies roughly 28 km west of our 466 Chowk, Samundri yard along the direct Samundri–Gojra Road, we position empty Shahzore, Mazda, Sample, and Bedford trucks quickly without middleman delays.',
          'Grain commission agents in Gojra Ghalla Mandi, flour millers, and poultry feed suppliers rely on our single-party full truckload policy so crops and mill stock never mix with unknown parcels.',
        ],
        bodyUr: [
          'گوجرہ، 466 چوک سمندری سے سمندری گوجرہ روڈ پر محض 28 کلومیٹر کے فاصلے پر واقع ہے۔ اسی وجہ سے ہم بغیر کسی بروکر تاخیر کے شہزور، مزدا، سیمپل اور بیڈفورڈ گاڑیاں فوری پہنچا دیتے ہیں۔',
          'گوجرہ غلہ منڈی کے آڑھتی، فلور ملز اور پولٹری فیڈ ڈیلرز ہماری سنگل پارٹی فل لوڈ پالیسی پر اعتماد کرتے ہیں تاکہ مال کسی دوسرے پارسل کے ساتھ مکس نہ ہو۔',
        ],
      },
      {
        headingEn: '02. Dedicated Home & Office Shifting from Gojra Nationwide',
        headingUr: '02. گوجرہ سے پورے پاکستان میں گھریلو اور دفتری شفٹنگ',
        bodyEn: [
          'Families moving between Gojra and Lahore, Islamabad, Rawalpindi, Multan, or Karachi can book a dedicated 10–12 ft Shahzore pickup for 1–2 room flats or a 14–18 ft Mazda 6-Wheeler for full 5-Marla to 1-Kanal houses.',
          'Every shifting vehicle arrives clean with heavy waterproof tarpaulins, verified driver contact details, and direct door-to-door unloading without intermediate stand transfers.',
        ],
        bodyUr: [
          'گوجرہ سے لاہور، اسلام آباد، راولپنڈی، ملتان یا کراچی منتقل ہونے والے خاندان 1 تا 2 کمروں کے لیے شہزور پک اپ اور پورے گھر کے فرنیچر کے لیے 14 تا 18 فٹ مزدا 6 وہیلر بک کر سکتے ہیں۔',
          'ہر شفٹنگ گاڑی صاف ستھری باڈی، مضبوط واٹر پروف ترپال اور ڈرائیور کے ذاتی موبائل نمبر کے ساتھ دروازے سے دروازے تک براہِ راست ڈلیوری فراہم کرتی ہے۔',
        ],
      },
      {
        headingEn: '03. M-4 Motorway Connectivity & Return Backhaul Savings',
        headingUr: '03. M-4 موٹروے کنیکٹیویٹی اور واپسی لوڈ (بیک ہال) بچت',
        bodyEn: [
          'With the M-4 Gojra Interchange linking directly to Faisalabad, Multan, M-2 Islamabad, and M-5/N-5 Karachi corridors, freight moves smoothly on schedule with computerized weighbridge slips.',
          'Businesses importing raw materials or machinery back into Gojra also save on freight through our active return backhaul trucks managed directly via 0300-5370443.',
        ],
        bodyUr: [
          'M-4 گوجرہ انٹرچینج کی بدولت فیصل آباد، ملتان، M-2 اسلام آباد اور کراچی کوریڈور تک سفر تیز اور بروقت رہتا ہے، اور کمپیوٹرائزڈ کانٹا پرچی فوری فراہم کی جاتی ہے۔',
          'دیگر شہروں سے گوجرہ خام مال یا مشینری منگوانے والے کاروباری حضرات 0300-5370443 پر واپسی بیک ہال گاڑیوں سے کرایہ میں واضح بچت حاصل کر سکتے ہیں۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How quickly can a truck reach Gojra after booking?',
        questionUr: 'بکنگ کے بعد گوجرہ میں گاڑی کتنی دیر میں پہنچ جاتی ہے؟',
        answerEn:
          'Since our Samundri dispatch yard is about 28 km away, matched Shahzore and Mazda trucks usually reach Gojra within 30 to 45 minutes.',
        answerUr:
          'ہمارا سمندری دفتر گوجرہ سے تقریباً 28 کلومیٹر کے فاصلے پر ہے، اس لیے شہزور یا مزدا گاڑی عموماً 30 سے 45 منٹ میں لوڈنگ پوائنٹ پر پہنچ جاتی ہے۔',
      },
      {
        questionEn: 'Do you provide home shifting from Gojra to Islamabad or Lahore?',
        questionUr: 'کیا گوجرہ سے اسلام آباد یا لاہور گھر شفٹ کرنے کے لیے گاڑی مل جاتی ہے؟',
        answerEn:
          'Yes. We provide dedicated Shahzore and Mazda trucks via the M-4 Motorway for direct door-to-door household shifting from Gojra to Lahore, Islamabad, Rawalpindi, Multan, and Karachi.',
        answerUr:
          'جی ہاں، گوجرہ سے لاہور، اسلام آباد، راولپنڈی، ملتان اور کراچی کے لیے M-4 موٹروے کے ذریعے مخصوص شہزور اور مزدا گاڑیاں دستیاب ہیں۔',
      },
      {
        questionEn: 'Is FBR NTN invoicing available for Gojra mills and traders?',
        questionUr: 'کیا گوجرہ کی ملز اور تاجروں کے لیے ایف بی آر بلٹی اور انوائس ملتی ہے؟',
        answerEn:
          'Yes. Warraich Goods Transport Company operates as an active FBR taxpayer (NTN 7779394-1) with written bilties, computer scale slips, and signed PODs.',
        answerUr:
          'جی ہاں، وڑائچ گڈز ٹرانسپورٹ کمپنی ایف بی آر رجسٹرڈ (NTN 7779394-1) ہے اور تحریری بلٹی، کانٹا پرچی و دستخط شدہ POD فراہم کرتی ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-toba-tek-singh',
      'goods-transport-faisalabad-samundri',
      'lahore-to-samundri',
      'karachi-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Gojra',
  },
  {
    slug: 'goods-transport-toba-tek-singh',
    path: '/goods-transport-toba-tek-singh',
    layoutVariant: 'shifting-corridor',
    leadVehicleId: 'mazda',
    titleEn: 'Toba Tek Singh Goods Transport',
    titleUr: 'ٹوبہ ٹیک سنگھ گڈز ٹرانسپورٹ',
    metaTitle: 'Goods Transport Toba Tek Singh | Warraich Goods',
    metaDescription:
      'Reliable truck booking & home shifting in Toba Tek Singh across Pakistan. Shahzore, Mazda, Sample & Bedford via M-4 & Rajana Road. Call 0300-5370443.',
    badgeEn: 'Toba Tek Singh & Rajana Belt · Samundri HQ Dispatch · Since 2008',
    badgeUr: 'ٹوبہ ٹیک سنگھ و رجانہ روڈ · مرکزی دفتر سمندری ڈسپیچ · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Toba Tek Singh',
    h1Ur: 'ٹوبہ ٹیک سنگھ میں گڈز ٹرانسپورٹ اور گھریلو شفٹنگ',
    heroSummaryEn:
      'Serving Toba Tek Singh, Rajana, and the M-4 Motorway corridor directly from our Samundri head office (Okara - Faisalabad Rd, near 466 Chowk), Warraich Goods provides dedicated full-truckload cargo transport and family home shifting anywhere in Pakistan.',
    heroSummaryUr:
      'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک سمندری ہیڈ آفس سے ٹوبہ ٹیک سنگھ، رجانہ اور M-4 موٹروے کوریڈور کے لیے پورے پاکستان میں مکمل کمرشل گاڑی (FTL) اور بااعتماد گھریلو شفٹنگ کی سہولت۔',
    originId: 'toba-tek-singh',
    destinationId: 'samundri',
    highwayEn: 'Samundri–Rajana–TTS Road & M-4 Motorway',
    highwayUr: 'سمندری رجانہ ٹوبہ روڈ اور M-4 موٹروے',
    transitEn: '45 – 60 Mins Truck Positioning',
    transitUr: '45 تا 60 منٹ میں گاڑی پہنچ',
    distanceEn: '56 km via Rajana · Nationwide FTL',
    distanceUr: 'سمندری سے 56 کلومیٹر براستہ رجانہ · ملک بھر',
    image: 'images/cargo-home-shifting-relocation.webp',
    imageAltEn: 'Dedicated household shifting and commercial truck transport in Toba Tek Singh',
    imageAltUr: 'ٹوبہ ٹیک سنگھ میں گھریلو شفٹنگ اور کمرشل ٹرک ٹرانسپورٹ',
    shortLinkLabelEn: 'Toba Tek Singh',
    shortLinkLabelUr: 'ٹوبہ ٹیک سنگھ',
    highlightsTitleEn: 'Toba Tek Singh Dispatch Standards',
    highlightsTitleUr: 'ٹوبہ ٹیک سنگھ ڈسپیچ کی خصوصیات',
    highlightsEn: [
      'Direct dispatch via dualized Samundri–Rajana–Toba Tek Singh Road in 45–60 minutes',
      'Full household & office shifting with clean dedicated Mazda 6-Wheeler and Shahzore pickups',
      'Agricultural grains, citrus/produce packaging, textile stock, and poultry supplies across Pakistan',
      'Central verified booking at 0300-5370443 with written bilty (NTN 7779394-1) and scale slip',
    ],
    highlightsUr: [
      'سمندری رجانہ ٹوبہ دو رویہ روڈ کے ذریعے 45 تا 60 منٹ میں گاڑی کی فوری دستیابی',
      'مکمل گھر اور دفتر شفٹنگ کے لیے صاف ستھری مزدا 6 وہیلر اور شہزور گاڑیاں',
      'زرعی اجناس، کینو/پھل پیکجنگ، ٹیکسٹائل اور پولٹری سپلائز کی ملک گیر ترسیل',
      'مرکزی دفتر نمبر 0300-5370443 پر فوری بکنگ مع تحریری بلٹی و کانٹا پرچی',
    ],
    cargoTitleEn: 'Cargo & Shifting Handled in Toba Tek Singh',
    cargoTitleUr: 'ٹوبہ ٹیک سنگھ سے اہم کارگو و شفٹنگ کیٹیگریز',
    cargoTagsEn: [
      'Household Furniture',
      'Office Relocation',
      'Wheat & Maize Sacks',
      'Citrus & Packaging Cartons',
      'Poultry & Dairy Feed',
      'Cotton & Textile Yarn',
    ],
    cargoTagsUr: [
      'گھریلو فرنیچر و سامان',
      'دفتری منتقلی',
      'گندم و مکئی کی بوریاں',
      'پھل و پیکجنگ کارٹن',
      'پولٹری و ڈیری فیڈ',
      'کپاس و ٹیکسٹائل دھاگہ',
    ],
    checkpointsTitleEn: 'Toba Tek Singh Coverage Zones',
    checkpointsTitleUr: 'ٹوبہ ٹیک سنگھ کے کوریج ایریاز',
    checkpointsEn: [
      'Toba Tek Singh Ghalla Mandi',
      'M-4 Toba Tek Singh Interchange',
      'Rajana & Adda Rajana',
      'Shorkot & Gojra Link Roads',
      'Housing Societies & Canal View',
      'District Courts & Govt Offices',
    ],
    checkpointsUr: [
      'ٹوبہ ٹیک سنگھ غلہ منڈی',
      'M-4 ٹوبہ ٹیک سنگھ انٹرچینج',
      'رجانہ اور اڈہ رجانہ',
      'شورکوٹ و گوجرہ لنک روڈز',
      'ہاؤسنگ سوسائٹیز و کینال ویو',
      'کچہری و سرکاری دفاتر ایریا',
    ],
    twoWayNoteEn:
      'Full two-way transport linking Toba Tek Singh & Rajana with Lahore, Islamabad, Multan, Peshawar, and Karachi Port.',
    twoWayNoteUr:
      'ٹوبہ ٹیک سنگھ اور رجانہ سے لاہور، اسلام آباد، ملتان، پشاور اور کراچی پورٹ کے درمیان دو طرفہ ٹرانسپورٹ۔',
    specLabelEn:
      'Central Samundri Google Maps HQ verification · Direct driver phone & double waterproof tarpaulins.',
    specLabelUr:
      'مصدقہ سمندری گوگل میپس ہیڈ آفس سے نگرانی · ڈرائیور کا نمبر اور ڈبل واٹر پروف ترپال۔',
    fleetHeadingEn: 'Fleet Options for Toba Tek Singh Routes',
    fleetHeadingUr: 'ٹوبہ ٹیک سنگھ کے روٹس کے لیے گاڑیوں کی تفصیل',
    sections: [
      {
        headingEn: '01. Express Samundri–Rajana–Toba Tek Singh Dispatch',
        headingUr: '01. سمندری رجانہ ٹوبہ ٹیک سنگھ ایکسپریس سروس',
        bodyEn: [
          'Connected by the upgraded Samundri–Rajana–Toba Tek Singh highway and the M-4 Motorway Interchange, our trucks move seamlessly between our 466 Chowk Samundri yard and every commercial mandi or residential neighborhood in Toba Tek Singh.',
          'Whether you are dispatching bulk grain sacks from Ghalla Mandi or shifting household belongings for a government or private job transfer, every vehicle is reserved strictly for one customer.',
        ],
        bodyUr: [
          'سمندری، رجانہ اور ٹوبہ ٹیک سنگھ کی دو رویہ شاہراہ اور M-4 انٹرچینج کی بدولت ہماری گاڑیاں 466 چوک سمندری سے ٹوبہ ٹیک سنگھ کی ہر منڈی اور رہائشی کالونی میں تیزی سے پہنچتی ہیں۔',
          'چاہے غلہ منڈی سے اجناس کی بلک ترسیل ہو یا سرکاری و پرائیویٹ تبادلے پر گھر کی شفٹنگ، پوری گاڑی صرف ایک ہی گاہک کے لیے مخصوص رہتی ہے۔',
        ],
      },
      {
        headingEn: '02. Safe Family & Office Shifting Across Pakistan',
        headingUr: '02. ٹوبہ ٹیک سنگھ سے ملک بھر میں محفوظ فیملی و آفس شفٹنگ',
        bodyEn: [
          'We match your home or office inventory to the exact truck size — Shahzore pickups for compact 1–2 room moves, Mazda 6-Wheelers for 5-Marla to 1-Kanal residences, and Sample extended trucks for larger commercial or institutional moves.',
          'Double waterproof PVC tarpaulins protect furniture, mattresses, and electronics against highway dust and sudden rain from loading gate to destination.',
        ],
        bodyUr: [
          'ہم آپ کے سامان کے مطابق درست گاڑی فراہم کرتے ہیں — 1 تا 2 کمروں کے لیے شہزور پک اپ، 5 مرلہ تا 1 کنال گھر کے لیے مزدا 6 وہیلر، اور بڑے دفاتر کے لیے سیمپل ایکسٹینڈڈ ٹرک۔',
          'ڈبل واٹر پروف ترپال فرنیچر، گدوں اور الیکٹرانکس کو راستے کی دھول اور بارش سے مکمل محفوظ رکھتی ہے۔',
        ],
      },
      {
        headingEn: '03. Transparent Rates & Verified Return Backhauls',
        headingUr: '03. شفاف کرایہ اور واپسی بیک ہال کی سہولت',
        bodyEn: [
          'All freight quotes are finalized upfront with toll clarity and computerized weighbridge verification — zero surprise offloading fees.',
          'Because our trucks frequently deliver to Lahore, Islamabad, Multan, and Karachi, return backhaul availability keeps rates fair for inbound cargo to Toba Tek Singh.',
        ],
        bodyUr: [
          'تمام کرایہ اور ٹول ٹیکس کی شرائط لوڈنگ سے پہلے واضح طے کی جاتی ہیں اور کمپیوٹرائزڈ کانٹا پرچی دی جاتی ہے۔',
          'لاہور، اسلام آباد، ملتان اور کراچی سے واپسی گاڑیوں (بیک ہال) کی دستیابی سے ٹوبہ ٹیک سنگھ مال منگوانے کا کرایہ مناسب رہتا ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do you cover Rajana and nearby chak villages around Toba Tek Singh?',
        questionUr: 'کیا ٹوبہ ٹیک سنگھ کے ساتھ رجانہ اور قریبی چکوں سے بھی لوڈنگ ہوتی ہے؟',
        answerEn:
          'Yes. Our trucks regularly load from Rajana, Toba Tek Singh city, and nearby rural farm gates and mandis along the Samundri–TTS corridor.',
        answerUr:
          'جی ہاں، رجانہ، ٹوبہ ٹیک سنگھ شہر اور ملحقہ دیہی فارمز و منڈیوں سے براہِ راست لوڈنگ کی جاتی ہے۔',
      },
      {
        questionEn: 'Which truck is best for a 3-bedroom house move from Toba Tek Singh?',
        questionUr: 'ٹوبہ ٹیک سنگھ سے 3 بیڈروم گھر شفٹ کرنے کے لیے کون سی گاڑی بہتر ہے؟',
        answerEn:
          'A 14–18 ft Mazda 6-Wheeler is ideal for most 3-bedroom or 5–10 Marla house moves, carrying all furniture and appliances in one dedicated trip.',
        answerUr:
          '3 بیڈروم یا 5 تا 10 مرلہ گھر کا مکمل سامان ایک ہی ٹرپ میں محفوظ طریقے سے لے جانے کے لیے 14 تا 18 فٹ مزدا 6 وہیلر سب سے موزوں ہے۔',
      },
      {
        questionEn: 'How do I confirm a truck rate from Toba Tek Singh?',
        questionUr: 'ٹوبہ ٹیک سنگھ سے ٹرک کا کرایہ کیسے معلوم اور کنفرم کیا جائے؟',
        answerEn:
          'Use our online Rate Calculator or call/WhatsApp our Samundri central desk at 0300-5370443 with your destination city and truck size.',
        answerUr:
          'آپ ہماری ویب سائٹ کے ریٹ کیلکولیٹر یا مرکزی نمبر 0300-5370443 پر کال یا واٹس ایپ کر کے فوری کرایہ معلوم کر سکتے ہیں۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-gojra',
      'goods-transport-kamalia',
      'goods-transport-faisalabad-samundri',
      'islamabad-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Toba Tek Singh',
  },
  {
    slug: 'goods-transport-tandlianwala',
    path: '/goods-transport-tandlianwala',
    layoutVariant: 'hub-hq',
    leadVehicleId: 'shehzore',
    titleEn: 'Tandlianwala Goods Transport',
    titleUr: 'تاندلیانوالہ گڈز ٹرانسپورٹ',
    metaTitle: 'Goods Transport Tandlianwala | Warraich Goods',
    metaDescription:
      'Nearest truck transport in Tandlianwala (~22 km from Samundri HQ). Book Shahzore, Mazda, Sample & Bedford for sugar, grain & home shifting. Call 0300-5370443.',
    badgeEn: 'Tandlianwala & M-3 Corridor · 22 km from Samundri HQ · Since 2008',
    badgeUr: 'تاندلیانوالہ و M-3 کوریڈور · سمندری آفس سے 22 کلومیٹر · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Tandlianwala',
    h1Ur: 'تاندلیانوالہ میں گڈز ٹرانسپورٹ اور گھریلو شفٹنگ',
    heroSummaryEn:
      'Only 21–23 km east of our 466 Chowk, Samundri head office, Warraich Goods Transport Company dispatches dedicated Shahzore, Mazda, Sample, and Bedford trucks to Tandlianwala sugar mills, Ghalla Mandi, Kanjwani, and residential areas for nationwide transport.',
    heroSummaryUr:
      '466 چوک سمندری ہیڈ آفس سے محض 21 تا 23 کلومیٹر کے فاصلے پر واقع تاندلیانوالہ کی شوگر ملز، غلہ منڈی، کنجوانی اور رہائشی علاقوں کے لیے پورے پاکستان میں فوری فل ٹرک لوڈ اور گھریلو شفٹنگ سروس۔',
    originId: 'tandlianwala',
    destinationId: 'samundri',
    highwayEn: 'Samundri–Tandlianwala Road & M-3 Motorway',
    highwayUr: 'سمندری تاندلیانوالہ روڈ اور M-3 موٹروے',
    transitEn: '25 – 35 Mins Truck Positioning',
    transitUr: '25 تا 35 منٹ میں گاڑی پہنچ',
    distanceEn: '22 km from Samundri HQ · All Pakistan',
    distanceUr: 'سمندری ہیڈ آفس سے 22 کلومیٹر · ملک بھر',
    image: 'images/fleet-shahzore-pickup.webp',
    imageAltEn: 'Shahzore and commercial truck transport in Tandlianwala by Warraich Goods',
    imageAltUr: 'تاندلیانوالہ میں شہزور اور کمرشل ٹرک ٹرانسپورٹ - وڑائچ گڈز',
    shortLinkLabelEn: 'Tandlianwala',
    shortLinkLabelUr: 'تاندلیانوالہ',
    highlightsTitleEn: 'Tandlianwala Fast Dispatch Advantages',
    highlightsTitleUr: 'تاندلیانوالہ فوری سروس کی نمایاں باتیں',
    highlightsEn: [
      'Fastest 25–35 minute truck arrival from our neighboring 466 Chowk, Samundri office',
      'Experienced with sugar mill dispatches, molasses/bagged sugar, wheat, corn & cotton loads',
      'Direct M-3 Motorway entry for rapid runs to Lahore, Islamabad, Multan & Karachi Port',
      'Dedicated household furniture shifting with double waterproof tarpaulins & written bilty',
    ],
    highlightsUr: [
      'قریبی سمندری 466 چوک آفس سے محض 25 تا 35 منٹ میں گاڑی کی لوڈنگ پوائنٹ پر آمد',
      'شوگر ملز، چینی کی بوریاں، گندم، مکئی اور کپاس کی بلک لوڈنگ کا وسیع تجربہ',
      'لاہور، اسلام آباد، ملتان اور کراچی کے لیے M-3 موٹروے تک براہِ راست رسائی',
      'گھریلو فرنیچر کی محفوظ شفٹنگ مع ڈبل واٹر پروف ترپال اور تحریری بلٹی',
    ],
    cargoTitleEn: 'Tandlianwala Commercial & Residential Freight',
    cargoTitleUr: 'تاندلیانوالہ سے لوڈ ہونے والا اہم مال',
    cargoTagsEn: [
      'Sugar Mill Bagged Cargo',
      'Wheat, Maize & Sugarcane Products',
      'Fertilizer & Seed Bags',
      'Home Shifting & Furniture',
      'Cotton & Agro Supplies',
      'Hardware & Shop Stock',
    ],
    cargoTagsUr: [
      'شوگر ملز چینی و صنعتی مال',
      'گندم، مکئی و زرعی اجناس',
      'کھاد اور بیج کے تھیلے',
      'گھریلو سامان و فرنیچر',
      'کپاس و زرعی سپلائز',
      'ہارڈ ویئر و دکان اسٹاک',
    ],
    checkpointsTitleEn: 'Tandlianwala Pickup Locations',
    checkpointsTitleUr: 'تاندلیانوالہ کے اہم لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Tandlianwala Ghalla Mandi',
      'Samundri–Tandlianwala Road',
      'Sugar Mills Industrial Belt',
      'Kanjwani & Mamunkanjan Link',
      'M-3 Tandlianwala / Samundri Link',
      'City Wards & Nearby Villages',
    ],
    checkpointsUr: [
      'تاندلیانوالہ غلہ منڈی',
      'سمندری تاندلیانوالہ روڈ',
      'شوگر ملز انڈسٹریل ایریا',
      'کنجوانی و ماموں کانجن لنک',
      'M-3 موٹروے انٹرچینج لنک',
      'شہری و قریبی دیہی علاقے',
    ],
    twoWayNoteEn:
      'Immediate two-way dispatch between Tandlianwala and Lahore, Faisalabad, Multan, Islamabad, and Karachi via Samundri HQ.',
    twoWayNoteUr:
      'تاندلیانوالہ سے لاہور، فیصل آباد، ملتان، اسلام آباد اور کراچی کے لیے براہِ راست دو طرفہ ٹرانسپورٹ۔',
    specLabelEn:
      'Backed by our nearby 466 Chowk, Samundri Google Maps HQ & NTN 7779394-1.',
    specLabelUr:
      'قریبی 466 چوک سمندری گوگل میپس ہیڈ آفس اور NTN 7779394-1 کے ساتھ مکمل تصدیق شدہ۔',
    fleetHeadingEn: 'Commercial & Shifting Fleet in Tandlianwala',
    fleetHeadingUr: 'تاندلیانوالہ کے لیے دستیاب گاڑیاں',
    sections: [
      {
        headingEn: '01. 25-Minute Neighboring Dispatch from 466 Chowk, Samundri',
        headingUr: '01. سمندری 466 چوک سے تاندلیانوالہ میں 25 منٹ میں گاڑی دستیابی',
        bodyEn: [
          'Because Tandlianwala sits right next door to Samundri (~22 km away), Warraich Goods serves as the most reliable local dispatch partner for sugar mills, grain dealers, and families across Tehsil Tandlianwala and Kanjwani.',
          'Customers can inspect vehicles or finalize written documentation directly at our nearby 466 Chowk, Samundri office or book immediately on 0300-5370443.',
        ],
        bodyUr: [
          'تاندلیانوالہ، سمندری سے محض 22 کلومیٹر کے فاصلے پر واقع ہے، جس کی وجہ سے وڑائچ گڈز تحصیل تاندلیانوالہ اور کنجوانی کی شوگر ملز، غلہ منڈی اور خاندانوں کے لیے فوری دستیاب مقامی پارٹنر ہے۔',
          'آپ قریبی 466 چوک، سمندری دفتر میں بالمشافہ مل کر یا فون 0300-5370443 پر فوری گاڑی بک کروا سکتے ہیں۔',
        ],
      },
      {
        headingEn: '02. Sugar Mill, Agri-Mandi & Nationwide FTL Loads',
        headingUr: '02. شوگر ملز، غلہ منڈی اور ملک گیر کمرشل لوڈنگ',
        bodyEn: [
          'From 3-ton Shahzore seed and fertilizer deliveries to 16-ton Sample and 28-ton Bedford sugar and grain shipments bound for KP, Sindh, or major Punjab cities, every truck operates under strict single-party FTL terms.',
          'We issue computerized weighbridge slips immediately after loading and protect bagged commodities with double waterproof tarpaulins.',
        ],
        bodyUr: [
          'کھاد و بیج کی 3 ٹن شہزور لوڈنگ سے لے کر کے پی کے، سندھ اور پنجاب کے بڑے شہروں کے لیے 16 ٹن سیمپل اور 28 ٹن بیڈفورڈ چینی و اجناس کی ترسیل تک تمام کام سنگل پارٹی فل لوڈ اصول کے تحت ہوتا ہے۔',
          'لوڈنگ کے فوراً بعد کمپیوٹر کانٹا پرچی اور بارش سے بچاؤ کے لیے ڈبل واٹر پروف ترپال یقینی بنائی جاتی ہے۔',
        ],
      },
      {
        headingEn: '03. Stress-Free Home Shifting from Tandlianwala',
        headingUr: '03. تاندلیانوالہ سے گھر اور دفتر کی محفوظ شفٹنگ',
        bodyEn: [
          'Moving household goods from Tandlianwala or Kanjwani to Faisalabad, Lahore, or Islamabad is handled with dedicated Shahzore and Mazda trucks, careful tie-downs, and direct delivery without stand transfers.',
        ],
        bodyUr: [
          'تاندلیانوالہ یا کنجوانی سے فیصل آباد، لاہور یا اسلام آباد گھر شفٹ کرنے کے لیے مخصوص شہزور اور مزدا گاڑیاں بغیر کسی اڈہ تبدیلی کے براہِ راست منزل پر پہنچتی ہیں۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How far is your head office from Tandlianwala?',
        questionUr: 'تاندلیانوالہ سے آپ کا مرکزی دفتر کتنے فاصلے پر ہے؟',
        answerEn:
          'Our office at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 is roughly 22 km from Tandlianwala, allowing trucks to reach within 25 to 35 minutes.',
        answerUr:
          'ہمارا دفتر اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 تاندلیانوالہ سے تقریباً 22 کلومیٹر دور ہے، جہاں سے گاڑی 25 سے 35 منٹ میں پہنچ جاتی ہے۔',
      },
      {
        questionEn: 'Can you load heavy Bedford or Sample trucks for sugar & grain mills?',
        questionUr: 'کیا شوگر ملز اور غلہ منڈی کے لیے بیڈفورڈ یا سیمپل ٹرک دستیاب ہیں؟',
        answerEn:
          'Yes. 8–16 ton Sample trucks and 15–28+ ton Bedford haulers are available with FBR NTN 7779394-1 billing and computerized weight slips.',
        answerUr:
          'جی ہاں، 8 تا 16 ٹن سیمپل اور 15 تا 28+ ٹن بیڈفورڈ ٹرک NTN 7779394-1 بلٹی اور کانٹا پرچی کے ساتھ دستیاب ہیں۔',
      },
      {
        questionEn: 'Do you also serve Kanjwani and Mamunkanjan near Tandlianwala?',
        questionUr: 'کیا کنجوانی اور ماموں کانجن سے بھی گاڑی بک کی جا سکتی ہے؟',
        answerEn:
          'Yes, our trucks pick up commercial loads and household shifting consignments from Tandlianwala, Kanjwani, and Mamunkanjan for all Pakistani cities.',
        answerUr:
          'جی ہاں، تاندلیانوالہ کے ساتھ کنجوانی اور ماموں کانجن سے بھی پورے پاکستان کے لیے کمرشل اور گھریلو لوڈنگ دستیاب ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-faisalabad-samundri',
      'goods-transport-okara',
      'goods-transport-jaranwala',
      'lahore-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Tandlianwala',
  },
  {
    slug: 'goods-transport-kamalia',
    path: '/goods-transport-kamalia',
    layoutVariant: 'national-ftl',
    leadVehicleId: 'sample',
    titleEn: 'Kamalia Goods & Khaddar Transport',
    titleUr: 'کمالیہ گڈز اور کھدر ٹرانسپورٹ',
    metaTitle: 'Goods Transport Kamalia & Khaddar | Warraich Goods',
    metaDescription:
      'Dedicated truck transport in Kamalia for Khaddar textiles, sugar mills, grains & home shifting across Pakistan. Book Shahzore, Mazda & Sample. 0300-5370443.',
    badgeEn: 'Kamalia Khaddar & Agro Belt · Samundri HQ Dispatch · Since 2008',
    badgeUr: 'کمالیہ کھدر و زرعی کوریڈور · سمندری ہیڈ آفس ڈسپیچ · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Kamalia',
    h1Ur: 'کمالیہ میں کھدر، کمرشل کارگو اور گھریلو شفٹنگ سروس',
    heroSummaryEn:
      'Serving Kamalia’s renowned Khaddar weaving hubs, sugar mills, poultry farms, and residential neighborhoods, Warraich Goods dispatches moisture-protected Shahzore, Mazda, Sample, and Bedford trucks nationwide from our nearby Samundri head office.',
    heroSummaryUr:
      'کمالیہ کے مشہور کھدر بازار، پاور لومز، شوگر ملز، پولٹری فارمز اور رہائشی علاقوں کے لیے سمندری ہیڈ آفس سے پورے پاکستان میں مکمل واٹر پروف گاڑیوں کے ذریعے کمرشل مال برداری اور گھریلو شفٹنگ۔',
    originId: 'kamalia',
    destinationId: 'samundri',
    highwayEn: 'Kamalia–Rajana–Samundri Road & M-3/M-4 Links',
    highwayUr: 'کمالیہ رجانہ سمندری روڈ اور M-3/M-4 لنک',
    transitEn: '50 – 65 Mins Truck Positioning',
    transitUr: '50 تا 65 منٹ میں گاڑی پہنچ',
    distanceEn: '53 km from Samundri HQ · All Pakistan',
    distanceUr: 'سمندری ہیڈ آفس سے 53 کلومیٹر · ملک بھر',
    image: 'images/cargo-textile-industrial-supplies.webp',
    imageAltEn: 'Kamalia Khaddar fabric and commercial freight transport by Warraich Goods',
    imageAltUr: 'کمالیہ کھدر کپڑا اور تجارتی کارگو ٹرانسپورٹ - وڑائچ گڈز',
    shortLinkLabelEn: 'Kamalia Transport',
    shortLinkLabelUr: 'کمالیہ ٹرانسپورٹ',
    highlightsTitleEn: 'Kamalia Specialized Freight Standards',
    highlightsTitleUr: 'کمالیہ ٹرانسپورٹ کے خصوصی معیارات',
    highlightsEn: [
      'Double waterproof tarpaulin sealing to keep Kamalia Khaddar fabric bales completely dry',
      'Zero parcel mixing — dedicated trucks for textile wholesalers, sugar mills & grain traders',
      'Direct M-3 & M-4 access toward Lahore, Karachi Port, Rawalpindi, Islamabad & Peshawar',
      'Reliable full-truckload household and office shifting with clear written bilty (NTN 7779394-1)',
    ],
    highlightsUr: [
      'کمالیہ کھدر کے بنڈلوں کو نمی اور بارش سے بچانے کے لیے ڈبل واٹر پروف ترپال',
      'کسی دوسرے پارسل کی مکسنگ کے بغیر کھدر تاجروں، شوگر ملز اور آڑھتیوں کے لیے مخصوص گاڑی',
      'لاہور، کراچی پورٹ، راولپنڈی، اسلام آباد اور پشاور کے لیے تیز موٹروے روٹس',
      'گھریلو اور دفتری شفٹنگ کے لیے محفوظ گاڑی اور NTN 7779394-1 تحریری بلٹی',
    ],
    cargoTitleEn: 'Primary Cargo Types from Kamalia',
    cargoTitleUr: 'کمالیہ سے روانہ ہونے والا اہم سامان',
    cargoTagsEn: [
      'Kamalia Khaddar & Fabric Bales',
      'Power-Loom Yarn & Cloth',
      'Sugar & Cane Mill Cargo',
      'Wheat, Corn & Vegetables',
      'Home Furniture & Shifting',
      'Poultry Feed & Supplies',
    ],
    cargoTagsUr: [
      'کمالیہ کھدر اور کپڑے کی گانٹھیں',
      'پاور لومز دھاگہ و کپڑا',
      'شوگر ملز کا مال',
      'گندم، مکئی اور سبزیاں',
      'گھریلو فرنیچر و شفٹنگ',
      'پولٹری فیڈ و فارم سامان',
    ],
    checkpointsTitleEn: 'Kamalia Dispatch Points',
    checkpointsTitleUr: 'کمالیہ کے اہم لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Kamalia Khaddar Market & Looms',
      'Kamalia Ghalla Mandi',
      'Chichawatni–Kamalia Road',
      'Rajana–Kamalia Highway',
      'Sugar Mill & Agro Zones',
      'City Colonies & Residential Sectors',
    ],
    checkpointsUr: [
      'کمالیہ کھدر مارکیٹ و لومز',
      'کمالیہ غلہ منڈی',
      'چیچہ وطنی کمالیہ روڈ',
      'رجانہ کمالیہ ہائی وے',
      'شوگر ملز و زرعی علاقے',
      'شہری و رہائشی کالونیاں',
    ],
    twoWayNoteEn:
      'Dedicated nationwide dispatch from Kamalia plus cost-effective return trucks bringing yarn, fabric, and wholesale stock back into Kamalia.',
    twoWayNoteUr:
      'کمالیہ سے پورے پاکستان کے لیے براہِ راست ٹرک اور واپسی پر دھاگہ، کپڑا و تجارتی مال کمالیہ لانے کے لیے بیک ہال سہولت۔',
    specLabelEn:
      'Operated from Samundri Google Maps HQ (0300-5370443) · Moisture-safe tarpaulins & signed POD.',
    specLabelUr:
      'سمندری گوگل میپس ہیڈ آفس (0300-5370443) سے منسلک · محفوظ ترپال اور دستخط شدہ POD۔',
    fleetHeadingEn: 'Recommended Fleet for Kamalia Shipments',
    fleetHeadingUr: 'کمالیہ کے کارگو اور شفٹنگ کے لیے گاڑیاں',
    sections: [
      {
        headingEn: '01. Protecting Kamalia Khaddar & Textile Bales in Transit',
        headingUr: '01. کمالیہ کھدر اور ٹیکسٹائل کارگو کی محفوظ ترسیل',
        bodyEn: [
          'Kamalia Khaddar traders and weaving factories ship high-value fabric lots to wholesale markets in Lahore, Karachi, Rawalpindi, Islamabad, and Peshawar. Even minor moisture or friction from mixed freight can damage finished cloth.',
          'Warraich Goods assigns strictly dedicated Shahzore, Mazda, and Sample trucks with clean decks, rope tie-downs, and double waterproof PVC tarpaulins so every bale arrives dry and intact.',
        ],
        bodyUr: [
          'کمالیہ کے کھدر تاجر اور ویونگ فیکٹریاں لاہور، کراچی، راولپنڈی، اسلام آباد اور پشاور کی منڈیوں میں قیمتی کپڑا بھجواتی ہیں۔ عام مکس گاڑیوں میں نمی یا رگڑ سے کپڑے کو نقصان کا خطرہ رہتا ہے۔',
          'وڑائچ گڈز میں آپ کو صاف ستھری باڈی، مضبوط رسے اور ڈبل واٹر پروف ترپال کے ساتھ 100% مخصوص شہزور، مزدا یا سیمپل گاڑی دی جاتی ہے۔',
        ],
      },
      {
        headingEn: '02. Sugar Mill, Grain & Household Shifting Coverage',
        headingUr: '02. شوگر ملز، زرعی اجناس اور گھریلو شفٹنگ سروس',
        bodyEn: [
          'Alongside textile freight, we handle bulk grain, maize, sugar mill supplies, and complete house or office moves from Kamalia to any city across Punjab, Sindh, and KP.',
          'Our 53 km proximity from Samundri ensures fast vehicle positioning without inflated out-of-station deadhead charges.',
        ],
        bodyUr: [
          'ٹیکسٹائل کے ساتھ ساتھ ہم کمالیہ سے گندم، مکئی، شوگر ملز کا مال اور مکمل گھر یا دفتر کی شفٹنگ پنجاب، سندھ اور کے پی کے کے تمام شہروں تک انجام دیتے ہیں۔',
          'سمندری سے محض 53 کلومیٹر کے فاصلے کی وجہ سے گاڑی بروقت اور مناسب کرایہ پر دستیاب ہوتی ہے۔',
        ],
      },
      {
        headingEn: '03. Verified Paperwork & Return Yarn/Stock Backhauls',
        headingUr: '03. تصدیق شدہ بلٹی اور واپسی دھاگہ و خام مال بیک ہال',
        bodyEn: [
          'Every trip includes an official written bilty under FBR NTN 7779394-1, direct driver phone contact, and return backhaul options for weavers bringing yarn or machinery from Faisalabad, Lahore, or Karachi.',
        ],
        bodyUr: [
          'ہر ٹرپ میں NTN 7779394-1 کے تحت تحریری بلٹی، ڈرائیور کا نمبر اور فیصل آباد، لاہور یا کراچی سے دھاگہ و مشینری منگوانے کے لیے واپسی بیک ہال سہولت شامل ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do you protect Kamalia Khaddar bales from rain?',
        questionUr: 'کمالیہ کھدر کے بنڈلوں کو بارش اور نمی سے کیسے محفوظ رکھا جاتا ہے؟',
        answerEn:
          'Every open or framed truck is sealed with double heavy-duty waterproof tarpaulins and inspected before departure from your Kamalia loading gate.',
        answerUr:
          'ہر گاڑی پر دوہری مضبوط واٹر پروف ترپال کس کر باندھی جاتی ہے اور روانگی سے قبل مکمل جانچ کی جاتی ہے۔',
      },
      {
        questionEn: 'Can I book a single Shahzore or Mazda from Kamalia to Lahore or Karachi?',
        questionUr: 'کیا کمالیہ سے لاہور یا کراچی کے لیے شہزور یا مزدا بک ہو سکتی ہے؟',
        answerEn:
          'Yes. Dedicated Shahzore pickups, Mazda 6-Wheelers, Sample trucks, and Bedford haulers are available year-round via 0300-5370443.',
        answerUr:
          'جی ہاں، کمالیہ سے لاہور، کراچی اور دیگر تمام شہروں کے لیے شہزور، مزدا، سیمپل اور بیڈفورڈ گاڑیاں 0300-5370443 پر بک کی جا سکتی ہیں۔',
      },
      {
        questionEn: 'Do you handle household furniture shifting from Kamalia?',
        questionUr: 'کیا کمالیہ سے گھر کا فرنیچر اور سامان شفٹ کرنے کی سروس موجود ہے؟',
        answerEn:
          'Yes, we arrange full-load trucks specifically for your household furniture and appliances with direct delivery anywhere in Pakistan.',
        answerUr:
          'جی ہاں، گھریلو فرنیچر اور سامان کی ملک بھر میں براہِ راست ترسیل کے لیے مکمل مخصوص گاڑی فراہم کی جاتی ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-toba-tek-singh',
      'goods-transport-sahiwal',
      'goods-transport-gojra',
      'karachi-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Kamalia',
  },
  {
    slug: 'goods-transport-jaranwala',
    path: '/goods-transport-jaranwala',
    layoutVariant: 'express-corridor',
    leadVehicleId: 'mazda',
    titleEn: 'Jaranwala Goods Transport & Shifting',
    titleUr: 'جڑانوالہ گڈز ٹرانسپورٹ اور شفٹنگ',
    metaTitle: 'Goods Transport & Shifting Jaranwala | Warraich Goods',
    metaDescription:
      'Fast full-truckload transport & home shifting in Jaranwala. Book Shahzore, Mazda, Sample & Bedford for rice, cotton, textiles & moves. Call 0300-5370443.',
    badgeEn: 'Jaranwala Agri & Textile Belt · M-3 Access · Since 2008',
    badgeUr: 'جڑانوالہ زرعی و ٹیکسٹائل بیلٹ · M-3 موٹروے رسائی · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Jaranwala',
    h1Ur: 'جڑانوالہ میں گڈز ٹرانسپورٹ اور گھریلو شفٹنگ',
    heroSummaryEn:
      'Connecting Jaranwala’s rice and flour mills, cotton ginning units, sugar mills, and residential sectors with Lahore, Karachi, Islamabad, and all major Pakistani markets using dedicated Shahzore, Mazda, Sample, and Bedford trucks.',
    heroSummaryUr:
      'جڑانوالہ کی رائس و فلور ملز، کاٹن جننگ فیکٹریوں، شوگر ملز اور رہائشی علاقوں کو لاہور، کراچی، اسلام آباد اور ملک بھر کی منڈیوں سے ملانے والی تیز اور محفوظ فل ٹرک لوڈ (FTL) اور گھریلو شفٹنگ سروس۔',
    originId: 'jaranwala',
    destinationId: 'samundri',
    highwayEn: 'Jaranwala–Lahore Road, Faisalabad Road & M-3 Motorway',
    highwayUr: 'جڑانوالہ لاہور روڈ، فیصل آباد روڈ اور M-3 موٹروے',
    transitEn: '45 – 60 Mins Truck Positioning',
    transitUr: '45 تا 60 منٹ میں گاڑی پہنچ',
    distanceEn: '58 km via Faisalabad Belt · Nationwide',
    distanceUr: 'فیصل آباد بیلٹ سے 58 کلومیٹر · ملک بھر',
    image: 'images/fleet-mazda-6-wheeler.webp',
    imageAltEn: 'Mazda 6-wheeler and commercial freight trucks serving Jaranwala - Warraich Goods',
    imageAltUr: 'جڑانوالہ کے لیے مزدا 6 وہیلر اور کمرشل ٹرک سروس - وڑائچ گڈز',
    shortLinkLabelEn: 'Jaranwala Transport',
    shortLinkLabelUr: 'جڑانوالہ ٹرانسپورٹ',
    highlightsTitleEn: 'Jaranwala Freight & Shifting Highlights',
    highlightsTitleUr: 'جڑانوالہ ٹرانسپورٹ کی نمایاں خوبیاں',
    highlightsEn: [
      'Direct highway positioning via Satiana/Samundri link and M-3 Jaranwala/Nankana corridors',
      'Specialized FTL dispatch for rice mills, cotton ginning bales, fertilizer & textile looms',
      'Same-day Lahore industrial deliveries and long-haul Karachi Port & KP transport',
      'Dedicated household & office shifting with FBR NTN 7779394-1 official bilty & POD',
    ],
    highlightsUr: [
      'ستیانہ سمندری لنک اور M-3 موٹروے کوریڈور کے ذریعے فوری گاڑی کی فراہمی',
      'رائس ملز، کاٹن جننگ بیلز، کھاد اور ٹیکسٹائل ملز کے لیے خصوصی فل لوڈ ڈسپیچ',
      'لاہور انڈسٹریل اسٹیٹس میں اسی روز ڈلیوری اور کراچی پورٹ و کے پی کے روٹس',
      'گھریلو و دفتری شفٹنگ مع NTN 7779394-1 تحریری بلٹی اور دستخط شدہ POD',
    ],
    cargoTitleEn: 'Jaranwala Freight & Relocation Scope',
    cargoTitleUr: 'جڑانوالہ سے لوڈ ہونے والا سامان',
    cargoTagsEn: [
      'Rice, Wheat & Corn Bags',
      'Cotton Ginning Bales & Yarn',
      'Sugar & Flour Mill Output',
      'Home Shifting & Appliances',
      'Fertilizer & Agro Chemicals',
      'Industrial Cartons & Machinery',
    ],
    cargoTagsUr: [
      'چاول، گندم اور مکئی بوریاں',
      'کاٹن بیلز اور دھاگہ',
      'چینی و آٹا ملز اسٹاک',
      'گھریلو فرنیچر و برقی آلات',
      'کھاد اور زرعی ادویات',
      'صنعتی کارٹن و مشینری',
    ],
    checkpointsTitleEn: 'Jaranwala Loading Zones',
    checkpointsTitleUr: 'جڑانوالہ کے اہم لوڈنگ زونز',
    checkpointsEn: [
      'Jaranwala Ghalla Mandi',
      'Faisalabad–Jaranwala Industrial Belt',
      'Jaranwala–Lahore Road',
      'M-3 Jaranwala / Nankana Access',
      'Satiana & Khurrianwala Link',
      'Residential Towns & Colonies',
    ],
    checkpointsUr: [
      'جڑانوالہ غلہ منڈی',
      'فیصل آباد جڑانوالہ صنعتی بیلٹ',
      'جڑانوالہ لاہور روڈ',
      'M-3 جڑانوالہ و ننکانہ لنک',
      'ستیانہ و کھرڑیانوالہ روڈ',
      'رہائشی ٹاؤنز و کالونیاں',
    ],
    twoWayNoteEn:
      'Two-way commercial FTL and return backhaul coordination connecting Jaranwala with Lahore, Faisalabad, Islamabad, and Karachi.',
    twoWayNoteUr:
      'جڑانوالہ سے لاہور، فیصل آباد، اسلام آباد اور کراچی کے لیے دو طرفہ کمرشل لوڈ اور واپسی بیک ہال کی سہولت۔',
    specLabelEn:
      'Central booking via Samundri Google Maps HQ (0300-5370443) · Weighbridge slip & waterproof tarpaulin.',
    specLabelUr:
      'سمندری گوگل میپس ہیڈ آفس (0300-5370443) سے بکنگ · کانٹا پرچی اور واٹر پروف ترپال۔',
    fleetHeadingEn: 'Commercial Trucks Serving Jaranwala',
    fleetHeadingUr: 'جڑانوالہ کے لیے دستیاب کمرشل فلیٹ',
    sections: [
      {
        headingEn: '01. Rapid Connections to Lahore, Khurrianwala & M-3 Industrial City',
        headingUr: '01. لاہور، کھرڑیانوالہ اور M-3 انڈسٹریل سٹی سے تیز رابطہ',
        bodyEn: [
          'Sitting directly between Faisalabad’s Khurrianwala industrial corridor and the Lahore–Jaranwala highway, Jaranwala businesses require dependable single-party trucks that load on time without waiting at crowded stands.',
          'Our Samundri dispatch desk coordinates Shahzore, Mazda, Sample, and Bedford trucks straight to your factory gate or Ghalla Mandi shop.',
        ],
        bodyUr: [
          'فیصل آباد کھرڑیانوالہ انڈسٹریل کوریڈور اور لاہور جڑانوالہ شاہراہ کے درمیان واقع ہونے کی وجہ سے جڑانوالہ کے تاجروں کو بروقت سنگل پارٹی ٹرک کی ضرورت رہتی ہے۔',
          'ہمارا سمندری ڈسپیچ ڈیسک شہزور، مزدا، سیمپل اور بیڈفورڈ گاڑیاں براہِ راست فیکٹری گیٹ یا غلہ منڈی کی دکان پر پہنچاتا ہے۔',
        ],
      },
      {
        headingEn: '02. Rice, Cotton & Mill Supply Transport Across Provinces',
        headingUr: '02. چاول، کپاس اور ملز کے سامان کی بین الصوبائی ترسیل',
        bodyEn: [
          'From bagged Basmati rice and cotton bales to sugar mill and fertilizer consignments, every load is weighed on a computerized weighbridge and sealed under double waterproof tarpaulins before highway entry.',
        ],
        bodyUr: [
          'باسمتی چاول، کپاس کی گانٹھوں، چینی اور کھاد کے تمام لوڈز کو کمپیوٹرائزڈ کانٹا پرچی اور ڈبل واٹر پروف ترپال کے ساتھ ہائی وے پر روانہ کیا جاتا ہے۔',
        ],
      },
      {
        headingEn: '03. Direct Household & Office Relocation from Jaranwala',
        headingUr: '03. جڑانوالہ سے گھر اور دفتر کی براہِ راست منتقلی',
        bodyEn: [
          'Families shifting between Jaranwala and Lahore, Islamabad, Rawalpindi, or Multan get dedicated vehicles scaled to their room count, with zero parcel mixing and upfront PKR rates.',
        ],
        bodyUr: [
          'جڑانوالہ سے لاہور، اسلام آباد، راولپنڈی یا ملتان گھر شفٹ کرنے والے خاندانوں کو سامان کے مطابق مخصوص گاڑی مناسب اور طے شدہ کرایہ پر فراہم کی جاتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does it take to position a truck in Jaranwala?',
        questionUr: 'جڑانوالہ میں گاڑی پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Depending on vehicle size and exact loading point around Jaranwala or Satiana Road, matched trucks typically arrive within 45 to 60 minutes.',
        answerUr:
          'گاڑی کے سائز اور جڑانوالہ یا ستیانہ روڈ کی لوکیشن کے مطابق ٹرک عموماً 45 سے 60 منٹ میں پہنچ جاتا ہے۔',
      },
      {
        questionEn: 'Do you cover rice mills and factories along Lahore–Jaranwala Road?',
        questionUr: 'کیا لاہور جڑانوالہ روڈ کی رائس ملز اور فیکٹریوں سے مال لوڈ ہوتا ہے؟',
        answerEn:
          'Yes. We serve rice mills, cotton factories, and industrial godowns along Lahore–Jaranwala Road, Khurrianwala link, and Ghalla Mandi.',
        answerUr:
          'جی ہاں، لاہور جڑانوالہ روڈ، کھرڑیانوالہ لنک اور غلہ منڈی کی تمام رائس ملز و فیکٹریوں سے مال لوڈ کیا جاتا ہے۔',
      },
      {
        questionEn: 'Are return loads available back into Jaranwala from Karachi or Lahore?',
        questionUr: 'کیا کراچی یا لاہور سے جڑانوالہ کے لیے واپسی بیک ہال گاڑی مل جاتی ہے؟',
        answerEn:
          'Yes. Call or WhatsApp 0300-5370443 for active backhaul slots returning from Lahore, Karachi, or Islamabad toward Jaranwala and Faisalabad.',
        answerUr:
          'جی ہاں، لاہور، کراچی یا اسلام آباد سے جڑانوالہ اور فیصل آباد واپسی بیک ہال گاڑیوں کے لیے 0300-5370443 پر رابطہ کریں۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-faisalabad-samundri',
      'goods-transport-tandlianwala',
      'lahore-to-samundri',
      'full-truckload-services-pakistan',
    ],
    expectedText: 'Goods Transport & Home Shifting in Jaranwala',
  },
  {
    slug: 'goods-transport-okara',
    path: '/goods-transport-okara',
    layoutVariant: 'long-haul',
    leadVehicleId: 'bedford',
    titleEn: 'Okara Goods Transport & Shifting',
    titleUr: 'اوکاڑہ گڈز ٹرانسپورٹ اور شفٹنگ',
    metaTitle: 'Goods Transport & Truck Booking Okara | Warraich Goods',
    metaDescription:
      'Trusted FTL truck transport & home shifting in Okara via Okara Bypass & N-5. Book Shahzore, Mazda, Sample & Bedford for potato, maize & cargo. 0300-5370443.',
    badgeEn: 'Okara Bypass & N-5 GT Road · Direct Link to Samundri HQ · Since 2008',
    badgeUr: 'اوکاڑہ بائی پاس و N-5 جی ٹی روڈ · سمندری آفس سے براہِ راست لنک · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Okara',
    h1Ur: 'اوکاڑہ میں گڈز ٹرانسپورٹ، کولڈ اسٹوریج کارگو اور شفٹنگ',
    heroSummaryEn:
      'Anchored directly along the Okara Bypass corridor linking Samundri and N-5 National Highway, Warraich Goods serves Okara’s potato cold storages, maize/rice mills, dairy farms, and residential sectors with nationwide full-truckload transport and home shifting.',
    heroSummaryUr:
      'اوکاڑہ بائی پاس اور N-5 جی ٹی روڈ کوریڈور سے براہِ راست منسلک وڑائچ گڈز ٹرانسپورٹ کمپنی اوکاڑہ کے آلو کولڈ اسٹوریجز، مکئی و رائس ملز، ڈیری فارمز اور رہائشی علاقوں کے لیے پورے پاکستان میں فل ٹرک لوڈ اور گھریلو شفٹنگ فراہم کرتی ہے۔',
    originId: 'okara',
    destinationId: 'samundri',
    highwayEn: 'Okara Bypass, N-5 GT Road & Samundri–Okara Road',
    highwayUr: 'اوکاڑہ بائی پاس، N-5 جی ٹی روڈ اور سمندری اوکاڑہ روڈ',
    transitEn: '55 – 75 Mins Truck Positioning',
    transitUr: '55 تا 75 منٹ میں گاڑی پہنچ',
    distanceEn: '63 km from Samundri HQ · All Pakistan',
    distanceUr: 'سمندری ہیڈ آفس سے 63 کلومیٹر · ملک بھر',
    image: 'images/fleet-sample-extended.webp',
    imageAltEn: 'Sample and Bedford heavy truck freight in Okara by Warraich Goods',
    imageAltUr: 'اوکاڑہ میں سیمپل اور بیڈفورڈ ہیوی ٹرک ٹرانسپورٹ - وڑائچ گڈز',
    shortLinkLabelEn: 'Okara Transport',
    shortLinkLabelUr: 'اوکاڑہ ٹرانسپورٹ',
    highlightsTitleEn: 'Okara & N-5 Freight Capabilities',
    highlightsTitleUr: 'اوکاڑہ اور N-5 ٹرانسپورٹ کی خصوصیات',
    highlightsEn: [
      'Direct Samundri–Okara Bypass link (~63 km) for fast truck arrival at cold storages & mandis',
      'High-volume Sample (16T) and Bedford (28T+) trucks for potato, maize, rice & feed bags',
      'N-5 GT Road & M-3/M-5 connectivity to Lahore, Karachi Sabzi Mandi, Islamabad & Peshawar',
      'Dedicated household and military/government transfer shifting with FBR NTN 7779394-1 bilty',
    ],
    highlightsUr: [
      'سمندری اوکاڑہ بائی پاس روڈ (63 کلومیٹر) کے ذریعے کولڈ اسٹوریجز اور منڈیوں تک فوری رسائی',
      'آلو، مکئی، چاول اور فیڈ کی بوریاں لے جانے کے لیے سیمپل (16 ٹن) اور بیڈفورڈ (28+ ٹن) ٹرک',
      'لاہور، کراچی سبزی منڈی، اسلام آباد اور پشاور کے لیے N-5 اور موٹروے روٹس',
      'گھریلو اور ملازمتی تبادلہ شفٹنگ مع NTN 7779394-1 تحریری بلٹی اور کانٹا پرچی',
    ],
    cargoTitleEn: 'Okara Agricultural, Cold-Storage & Shifting Loads',
    cargoTitleUr: 'اوکاڑہ سے لوڈ ہونے والا اہم سامان',
    cargoTagsEn: [
      'Potato & Seed Cold-Storage Bags',
      'Maize, Rice & Wheat Sacks',
      'Dairy & Cattle Feed Stock',
      'Home & Officer Transfer Shifting',
      'Cotton & Agro Packaging',
      'Industrial & Hardware Loads',
    ],
    cargoTagsUr: [
      'آلو اور بیج کولڈ اسٹوریج بوریاں',
      'مکئی، چاول اور گندم',
      'ڈیری و ونڈا فیڈ اسٹاک',
      'گھریلو و تبادلہ شفٹنگ',
      'کپاس و زرعی پیکجنگ',
      'صنعتی و ہارڈ ویئر سامان',
    ],
    checkpointsTitleEn: 'Okara Dispatch & Loading Areas',
    checkpointsTitleUr: 'اوکاڑہ کے اہم لوڈنگ علاقے',
    checkpointsEn: [
      'Okara Sabzi & Ghalla Mandi',
      'Okara Bypass Cold Storage Belt',
      'N-5 GT Road & Renala Khurd',
      'Depalpur & Haveli Lakha Link',
      'Okara Cantt & Residential Sectors',
      'M-3 & N-5 Highway Junctions',
    ],
    checkpointsUr: [
      'اوکاڑہ سبزی و غلہ منڈی',
      'اوکاڑہ بائی پاس کولڈ اسٹوریج بیلٹ',
      'N-5 جی ٹی روڈ و رینالہ خورد',
      'دیپالپور و حویلی لکھا لنک',
      'اوکاڑہ کینٹ و رہائشی سیکٹرز',
      'M-3 اور N-5 ہائی وے لنکس',
    ],
    twoWayNoteEn:
      'Two-way full truckload dispatches linking Okara, Renala Khurd & Depalpur with Karachi, Lahore, Islamabad, and Peshawar.',
    twoWayNoteUr:
      'اوکاڑہ، رینالہ خورد اور دیپالپور سے کراچی، لاہور، اسلام آباد اور پشاور کے درمیان دو طرفہ فل ٹرک لوڈ سروس۔',
    specLabelEn:
      'Coordinated from Samundri Google Maps HQ (0300-5370443) · Axle-compliant scale slips & double tarps.',
    specLabelUr:
      'سمندری گوگل میپس ہیڈ آفس (0300-5370443) سے منسلک · ایکسل قوانین کے مطابق کانٹا پرچی اور ڈبل ترپال۔',
    fleetHeadingEn: 'Heavy & Shifting Fleet Available in Okara',
    fleetHeadingUr: 'اوکاڑہ کے لیے دستیاب ہیوی اور شفٹنگ گاڑیاں',
    sections: [
      {
        headingEn: '01. Cold-Storage Potato, Maize & Agro Dispatch from Okara',
        headingUr: '01. اوکاڑہ کولڈ اسٹوریج، آلو اور مکئی کی ملک گیر ترسیل',
        bodyEn: [
          'Okara is one of Pakistan’s largest hubs for potato and maize production. During peak harvest and cold-storage dispatch windows, traders need reliable 10-ton Mazda, 16-ton Sample, and 28-ton Bedford haulers that reach loading docks promptly.',
          'Our Samundri office connects straight onto Okara Bypass (~63 km), supplying inspected trucks with NHA axle-compliant computer scale slips and double tarpaulins.',
        ],
        bodyUr: [
          'اوکاڑہ پاکستان میں آلو اور مکئی کی پیداوار کا سب سے بڑا مرکز ہے۔ سیزن اور کولڈ اسٹوریج ڈسپیچ کے دوران تاجروں کو بروقت مزدا، سیمپل اور بیڈفورڈ گاڑیوں کی ضرورت ہوتی ہے۔',
          'ہمارا سمندری ہیڈ آفس اوکاڑہ بائی پاس کے ذریعے براہِ راست 63 کلومیٹر کے فاصلے سے ایکسل قوانین کے مطابق کانٹا پرچی اور ڈبل ترپال والی گاڑیاں فراہم کرتا ہے۔',
        ],
      },
      {
        headingEn: '02. N-5 GT Road Long-Haul & Karachi/KP Supply Runs',
        headingUr: '02. N-5 جی ٹی روڈ سے کراچی اور کے پی کے طویل روٹس',
        bodyEn: [
          'Positioned along N-5 National Highway, cargo from Okara, Renala Khurd, and Depalpur moves cleanly north toward Lahore, Islamabad, and Peshawar or south toward Multan and Karachi Port.',
        ],
        bodyUr: [
          'N-5 نیشنل ہائی وے پر واقع ہونے کی بدولت اوکاڑہ، رینالہ خورد اور دیپالپور سے مال تیزی سے لاہور، اسلام آباد، پشاور یا جنوب میں ملتان اور کراچی پورٹ روانہ ہوتا ہے۔',
        ],
      },
      {
        headingEn: '03. Verified Household & Cantt Transfer Shifting in Okara',
        headingUr: '03. اوکاڑہ میں گھریلو اور سرکاری تبادلہ شفٹنگ',
        bodyEn: [
          'We arrange dedicated Shahzore pickups and Mazda 6-Wheelers for families and officers transferring to or from Okara Cantt and residential colonies, complete with written bilty records and upfront rates.',
        ],
        bodyUr: [
          'اوکاڑہ کینٹ اور رہائشی کالونیوں میں سرکاری و فیملی تبادلوں پر گھر شفٹنگ کے لیے تحریری بلٹی اور شفاف کرایہ کے ساتھ مخصوص شہزور اور مزدا گاڑیاں فراہم کی جاتی ہیں۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do you load potato and maize bags from Okara cold storages?',
        questionUr: 'کیا اوکاڑہ کے کولڈ اسٹوریجز سے آلو اور مکئی کے فل ٹرک لوڈ کیے جاتے ہیں؟',
        answerEn:
          'Yes. We regularly dispatch Mazda, Sample, and Bedford trucks from Okara cold storages and mandis to Lahore, Islamabad, Peshawar, and Karachi.',
        answerUr:
          'جی ہاں، اوکاڑہ کے کولڈ اسٹوریجز اور منڈیوں سے لاہور، اسلام آباد، پشاور اور کراچی کے لیے مزدا، سیمپل اور بیڈفورڈ ٹرک باقاعدگی سے لوڈ ہوتے ہیں۔',
      },
      {
        questionEn: 'Can families book home shifting from Okara Cantt or Bypass?',
        questionUr: 'کیا اوکاڑہ کینٹ یا بائی پاس سے گھر شفٹ کرنے کے لیے گاڑی مل جاتی ہے؟',
        answerEn:
          'Yes. Call or WhatsApp 0300-5370443 to book a dedicated Shahzore or Mazda truck with double waterproof tarpaulins for any city in Pakistan.',
        answerUr:
          'جی ہاں، پورے پاکستان کے کسی بھی شہر میں گھر شفٹ کرنے کے لیے 0300-5370443 پر شہزور یا مزدا گاڑی بک کی جا سکتی ہے۔',
      },
      {
        questionEn: 'Do you also pick up from Renala Khurd and Depalpur?',
        questionUr: 'کیا رینالہ خورد اور دیپالپور سے بھی ٹرک بک ہو سکتے ہیں؟',
        answerEn:
          'Yes, our trucks cover Okara city, Renala Khurd, Depalpur, and neighboring agricultural belts.',
        answerUr:
          'جی ہاں، اوکاڑہ شہر کے ساتھ رینالہ خورد، دیپالپور اور ملحقہ زرعی علاقوں سے بھی سروس دستیاب ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-sahiwal',
      'goods-transport-tandlianwala',
      'karachi-to-samundri',
      'lahore-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Okara',
  },
  {
    slug: 'goods-transport-sahiwal',
    path: '/goods-transport-sahiwal',
    layoutVariant: 'shifting-corridor',
    leadVehicleId: 'mazda',
    titleEn: 'Sahiwal Goods Transport & Shifting',
    titleUr: 'ساہیوال گڈز ٹرانسپورٹ اور شفٹنگ',
    metaTitle: 'Goods Transport & Shifting Sahiwal | Warraich Goods',
    metaDescription:
      'Dedicated truck booking & home shifting in Sahiwal, Chichawatni & Yusafwala across Pakistan. Book Shahzore, Mazda, Sample & Bedford. Call 0300-5370443.',
    badgeEn: 'Sahiwal Industrial Estate & N-5 · Samundri HQ Link · Since 2008',
    badgeUr: 'ساہیوال انڈسٹریل اسٹیٹ و N-5 · سمندری آفس لنک · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Sahiwal',
    h1Ur: 'ساہیوال میں گڈز ٹرانسپورٹ اور گھریلو شفٹنگ سروس',
    heroSummaryEn:
      'Serving Sahiwal Small Industrial Estate, Yusafwala agro hubs, Harappa, and residential sectors directly from our Samundri head office (~53 km), Warraich Goods provides full-truckload commercial freight and door-to-door home shifting across Pakistan.',
    heroSummaryUr:
      'سمندری ہیڈ آفس سے تقریباً 53 کلومیٹر کے فاصلے پر واقع ساہیوال اسمال انڈسٹریل اسٹیٹ، یوسف والا، ہڑپہ اور رہائشی علاقوں کے لیے پورے پاکستان میں مکمل گاڑی (FTL) اور گھریلو شفٹنگ کی بااعتماد سہولت۔',
    originId: 'sahiwal',
    destinationId: 'samundri',
    highwayEn: 'Samundri–Sahiwal Road & N-5 National Highway',
    highwayUr: 'سمندری ساہیوال روڈ اور N-5 نیشنل ہائی وے',
    transitEn: '50 – 65 Mins Truck Positioning',
    transitUr: '50 تا 65 منٹ میں گاڑی پہنچ',
    distanceEn: '53 km from Samundri HQ · All Pakistan',
    distanceUr: 'سمندری ہیڈ آفس سے 53 کلومیٹر · ملک بھر',
    image: 'images/corporate-factory-dispatch.webp',
    imageAltEn: 'Factory dispatch and commercial goods transport in Sahiwal by Warraich Goods',
    imageAltUr: 'ساہیوال انڈسٹریل اسٹیٹ اور فیکٹری مال برداری - وڑائچ گڈز',
    shortLinkLabelEn: 'Sahiwal Transport',
    shortLinkLabelUr: 'ساہیوال ٹرانسپورٹ',
    highlightsTitleEn: 'Sahiwal Logistics & Shifting Advantages',
    highlightsTitleUr: 'ساہیوال ٹرانسپورٹ و شفٹنگ کی خصوصیات',
    highlightsEn: [
      'Direct ~53 km access from Samundri HQ to Sahiwal Industrial Estate & Ghalla Mandi',
      'Ideal for dairy/food packaging, maize, cotton ginning, cold-storage & machinery loads',
      'Clean single-party Shahzore & Mazda trucks for family home & office shifting',
      'Official FBR NTN 7779394-1 tax invoicing, computerized scale slips & signed PODs',
    ],
    highlightsUr: [
      'سمندری ہیڈ آفس سے ساہیوال انڈسٹریل اسٹیٹ و غلہ منڈی تک محض 53 کلومیٹر کی تیز رسائی',
      'ڈیری و فوڈ پیکجنگ، مکئی، کاٹن جننگ، کولڈ اسٹوریج اور مشینری کے فل لوڈز',
      'فیملی گھر اور آفس شفٹنگ کے لیے صاف ستھری شہزور اور مزدا گاڑیاں',
      'ایف بی آر NTN 7779394-1 انوائسنگ، کمپیوٹر کانٹا پرچی اور دستخط شدہ POD',
    ],
    cargoTitleEn: 'Commercial & Household Cargo in Sahiwal',
    cargoTitleUr: 'ساہیوال سے عام لوڈ ہونے والا سامان',
    cargoTagsEn: [
      'Food & Dairy Packaging',
      'Maize, Cotton & Wheat',
      'Small Industrial Estate Goods',
      'Home & Office Shifting',
      'Potato Cold-Storage Lots',
      'Steel & Hardware Stock',
    ],
    cargoTagsUr: [
      'فوڈ و ڈیری پیکجنگ مال',
      'مکئی، کپاس اور گندم',
      'اسمال انڈسٹریل اسٹیٹ کارگو',
      'گھر و دفتر شفٹنگ',
      'کولڈ اسٹوریج آلو اسٹاک',
      'اسٹیل و ہارڈ ویئر سامان',
    ],
    checkpointsTitleEn: 'Sahiwal Coverage Zones',
    checkpointsTitleUr: 'ساہیوال کے لوڈنگ علاقے',
    checkpointsEn: [
      'Sahiwal Small Industrial Estate',
      'Sahiwal Ghalla & Sabzi Mandi',
      'Yusafwala & Harappa Corridor',
      'N-5 GT Road & Bypass',
      'Farid Town & Shadman Colonies',
      'Chichawatni & Arifwala Links',
    ],
    checkpointsUr: [
      'ساہیوال اسمال انڈسٹریل اسٹیٹ',
      'ساہیوال غلہ و سبزی منڈی',
      'یوسف والا و ہڑپہ کوریڈور',
      'N-5 جی ٹی روڈ و بائی پاس',
      'فرید ٹاؤن و شادمان کالونیاں',
      'چیچہ وطنی و عارف والا لنکس',
    ],
    twoWayNoteEn:
      'Two-way FTL and backhaul coverage connecting Sahiwal & Chichawatni with Lahore, Multan, Islamabad, and Karachi.',
    twoWayNoteUr:
      'ساہیوال اور چیچہ وطنی سے لاہور، ملتان، اسلام آباد اور کراچی کے درمیان دو طرفہ کمرشل و بیک ہال سروس۔',
    specLabelEn:
      'Dispatched under Samundri Google Maps HQ verification (0300-5370443) · NTN 7779394-1.',
    specLabelUr:
      'سمندری گوگل میپس ہیڈ آفس (0300-5370443) کی نگرانی میں · NTN 7779394-1 تصدیق شدہ۔',
    fleetHeadingEn: 'Trucks Available for Sahiwal Dispatch',
    fleetHeadingUr: 'ساہیوال کے لیے دستیاب گاڑیاں',
    sections: [
      {
        headingEn: '01. Industrial Estate, Yusafwala & Agro-Processing Logistics',
        headingUr: '01. ساہیوال انڈسٹریل اسٹیٹ اور زرعی ملز کے لیے کمرشل ٹرانسپورٹ',
        bodyEn: [
          'Sahiwal’s Small Industrial Estate, dairy and food processing plants, Yusafwala maize centers, and cotton ginning factories depend on timely full-truckload transport with proper tax invoicing.',
          'Operating just 53 km away in Samundri, Warraich Goods provides dedicated Mazda, Sample, and Bedford trucks backed by FBR NTN 7779394-1 billing and signed delivery proofs.',
        ],
        bodyUr: [
          'ساہیوال اسمال انڈسٹریل اسٹیٹ، ڈیری و فوڈ ملز، یوسف والا مکئی مراکز اور کاٹن فیکٹریوں کو بروقت گاڑی اور باقاعدہ ٹیکس انوائس کی ضرورت ہوتی ہے۔',
          'محض 53 کلومیٹر کے فاصلے سے وڑائچ گڈز NTN 7779394-1 بلٹی اور دستخط شدہ POD کے ساتھ مزدا، سیمپل اور بیڈفورڈ گاڑیاں فراہم کرتی ہے۔',
        ],
      },
      {
        headingEn: '02. Home & Office Shifting Across Punjab & Pakistan',
        headingUr: '02. ساہیوال سے پنجاب اور ملک بھر میں گھریلو و دفتری شفٹنگ',
        bodyEn: [
          'Residents of Farid Town, Shadman Town, Scheme No. 2, and Civil Lines relocating to Lahore, Multan, Islamabad, or Karachi can book clean Shahzore or Mazda trucks dedicated solely to their household items.',
        ],
        bodyUr: [
          'فرید ٹاؤن، شادمان ٹاؤن، سول لائنز اور دیگر کالونیوں سے لاہور، ملتان، اسلام آباد یا کراچی منتقل ہونے والے خاندان صرف اپنے سامان کے لیے مخصوص شہزور یا مزدا بک کر سکتے ہیں۔',
        ],
      },
      {
        headingEn: '03. N-5 Highway & Return Backhaul Availability',
        headingUr: '03. N-5 ہائی وے اور واپسی لوڈ (بیک ہال) سہولت',
        bodyEn: [
          'Direct positioning on N-5 GT Road links Sahiwal smoothly to Lahore and Multan motorways while giving local traders access to cost-effective return trucks coming back from Karachi Port and northern cities.',
        ],
        bodyUr: [
          'N-5 جی ٹی روڈ پر براہِ راست رسائی کے باعث ساہیوال سے لاہور، ملتان اور کراچی پورٹ تک آمدورفت تیز رہتی ہے اور واپسی بیک ہال گاڑیاں مناسب ریٹ پر ملتی ہیں۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does it take for a truck to reach Sahiwal from your office?',
        questionUr: 'آپ کے دفتر سے ساہیوال گاڑی پہنچنے میں کتنا وقت لگتا ہے؟',
        answerEn:
          'Sahiwal is roughly 53 km from our Samundri yard, so booked trucks normally arrive at Sahiwal loading gates within 50 to 65 minutes.',
        answerUr:
          'ساہیوال ہمارے سمندری دفتر سے تقریباً 53 کلومیٹر دور ہے، اس لیے گاڑی عموماً 50 سے 65 منٹ میں پہنچ جاتی ہے۔',
      },
      {
        questionEn: 'Do you serve Yusafwala, Harappa, and Chichawatni as well?',
        questionUr: 'کیا یوسف والا، ہڑپہ اور چیچہ وطنی سے بھی لوڈنگ دستیاب ہے؟',
        answerEn:
          'Yes. We cover Sahiwal city, Yusafwala, Harappa, and Chichawatni for both commercial FTL freight and home shifting.',
        answerUr:
          'جی ہاں، ساہیوال شہر کے ساتھ یوسف والا، ہڑپہ اور چیچہ وطنی سے بھی کمرشل اور گھریلو شفٹنگ کی جاتی ہے۔',
      },
      {
        questionEn: 'Can corporate factories in Sahiwal get formal NTN tax invoices?',
        questionUr: 'کیا ساہیوال کی فیکٹریوں کو باقاعدہ NTN ٹیکس انوائس مل سکتی ہے؟',
        answerEn:
          'Yes. We issue official tax invoices under NTN 7779394-1 along with computerized weighbridge slips and stamped POD receipts.',
        answerUr:
          'جی ہاں، NTN 7779394-1 کے تحت باقاعدہ ٹیکس انوائس، کانٹا پرچی اور وصول کنندہ کی دستخط شدہ POD دی جاتی ہے۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-okara',
      'goods-transport-kamalia',
      'multan-to-samundri',
      'lahore-to-samundri',
    ],
    expectedText: 'Goods Transport & Home Shifting in Sahiwal',
  },
  {
    slug: 'goods-transport-jhang',
    path: '/goods-transport-jhang',
    layoutVariant: 'national-ftl',
    leadVehicleId: 'bedford',
    titleEn: 'Jhang Goods Transport & Shifting',
    titleUr: 'جھنگ گڈز ٹرانسپورٹ اور شفٹنگ',
    metaTitle: 'Goods Transport & Shifting Jhang | Warraich Goods',
    metaDescription:
      'Dedicated full-truckload freight & home shifting in Jhang & Shorkot across Pakistan. Book Shahzore, Mazda, Sample & Bedford via M-4. Call 0300-5370443.',
    badgeEn: 'Jhang, Shorkot & M-4 Access · Samundri HQ Dispatch · Since 2008',
    badgeUr: 'جھنگ، شورکوٹ و M-4 کوریڈور · سمندری آفس ڈسپیچ · 2008 سے',
    h1En: 'Goods Transport & Home Shifting in Jhang',
    h1Ur: 'جھنگ میں گڈز ٹرانسپورٹ اور گھریلو شفٹنگ سروس',
    heroSummaryEn:
      'Serving Jhang Sadar, Satellite Town, Shorkot, and cotton/sugar mill zones across District Jhang, Warraich Goods dispatches dedicated Shahzore, Mazda, Sample, and Bedford trucks nationwide via M-4 Motorway links and our Samundri head office.',
    heroSummaryUr:
      'جھنگ صدر، سیٹلائٹ ٹاؤن، شورکوٹ اور ضلع جھنگ کی کاٹن و شوگر ملز کے لیے M-4 موٹروے اور سمندری ہیڈ آفس کے ذریعے پورے پاکستان میں مکمل گاڑی (FTL) اور گھریلو شفٹنگ کی سروس۔',
    originId: 'jhang',
    destinationId: 'samundri',
    highwayEn: 'Jhang–Gojra / Toba Road & M-4 Motorway',
    highwayUr: 'جھنگ گوجرہ / ٹوبہ روڈ اور M-4 موٹروے',
    transitEn: '65 – 85 Mins Truck Positioning',
    transitUr: '65 تا 85 منٹ میں گاڑی پہنچ',
    distanceEn: '75 km via Gojra/TTS · All Pakistan',
    distanceUr: 'گوجرہ/ٹوبہ سے 75 کلومیٹر · ملک بھر',
    image: 'images/fleet-bedford-heavy.webp',
    imageAltEn: 'Bedford heavy hauler and commercial freight in Jhang by Warraich Goods',
    imageAltUr: 'جھنگ کے لیے بیڈفورڈ ہیوی ٹرک اور کمرشل مال برداری - وڑائچ گڈز',
    shortLinkLabelEn: 'Jhang Transport',
    shortLinkLabelUr: 'جھنگ ٹرانسپورٹ',
    highlightsTitleEn: 'Jhang & Shorkot Freight Standards',
    highlightsTitleUr: 'جھنگ اور شورکوٹ ٹرانسپورٹ خصوصیات',
    highlightsEn: [
      'Fast routing via Gojra/Toba Tek Singh & M-4 Motorway Interchanges (Shorkot & Gojra)',
      'Heavy-duty Bedford (28T+) and Sample (16T) trucks for cotton ginning, sugar & grain mills',
      'Clean Shahzore and Mazda trucks for safe family home shifting & officer relocations',
      'Direct central dispatch at 0300-5370443 with NTN 7779394-1 bilty & double tarpaulins',
    ],
    highlightsUr: [
      'گوجرہ، ٹوبہ ٹیک سنگھ اور M-4 شورکوٹ انٹرچینج کے ذریعے تیز رفتار رسائی',
      'کاٹن جننگ، شوگر اور غلہ ملز کے لیے بیڈفورڈ (28+ ٹن) اور سیمپل (16 ٹن) ہیوی ٹرکس',
      'خاندانوں اور سرکاری افسران کی گھریلو شفٹنگ کے لیے محفوظ شہزور و مزدا گاڑیاں',
      'مرکزی نمبر 0300-5370443 پر بکنگ مع NTN 7779394-1 تحریری بلٹی و ڈبل ترپال',
    ],
    cargoTitleEn: 'Jhang Commercial & Shifting Categories',
    cargoTitleUr: 'جھنگ سے لوڈ ہونے والا اہم مال',
    cargoTagsEn: [
      'Cotton Bales & Ginning Stock',
      'Sugar, Rice & Wheat Sacks',
      'Home & Cantt/Town Shifting',
      'Steel, Cement & Hardware',
      'Fertilizer & Agro Supplies',
      'Industrial Machinery',
    ],
    cargoTagsUr: [
      'کپاس کی گانٹھیں و جننگ اسٹاک',
      'چینی، چاول اور گندم',
      'گھریلو و ٹاؤن شفٹنگ',
      'لوہا، سیمنٹ و ہارڈ ویئر',
      'کھاد اور زرعی سپلائز',
      'صنعتی مشینری',
    ],
    checkpointsTitleEn: 'Jhang & District Loading Points',
    checkpointsTitleUr: 'ضلع جھنگ کے لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Jhang Sadar & Ghalla Mandi',
      'Satellite Town & Civil Lines',
      'Shorkot & M-4 Shorkot Interchange',
      'Jhang–Gojra & Jhang–Faisalabad Roads',
      'Sugar & Cotton Mill Belts',
      'Chiniot & Sargodha Link Roads',
    ],
    checkpointsUr: [
      'جھنگ صدر اور غلہ منڈی',
      'سیٹلائٹ ٹاؤن و سول لائنز',
      'شورکوٹ اور M-4 شورکوٹ انٹرچینج',
      'جھنگ گوجرہ و فیصل آباد روڈ',
      'شوگر و کاٹن ملز ایریا',
      'چنیوٹ و سرگودھا لنک روڈز',
    ],
    twoWayNoteEn:
      'Direct outbound FTL dispatches from Jhang & Shorkot nationwide plus return backhaul trucks from Karachi, Lahore & Islamabad.',
    twoWayNoteUr:
      'جھنگ اور شورکوٹ سے پورے پاکستان کے لیے براہِ راست فل لوڈ اور کراچی، لاہور و اسلام آباد سے واپسی بیک ہال گاڑیاں۔',
    specLabelEn:
      'Verified central operations from Samundri Google Maps HQ (0300-5370443) · Written bilty & POD.',
    specLabelUr:
      'سمندری گوگل میپس ہیڈ آفس (0300-5370443) سے مرکزی ڈسپیچ · تحریری بلٹی اور POD۔',
    fleetHeadingEn: 'Fleet Options Serving District Jhang',
    fleetHeadingUr: 'ضلع جھنگ کے لیے دستیاب فلیٹ',
    sections: [
      {
        headingEn: '01. Cotton Ginning, Sugar Mills & Heavy Bulk Loads from Jhang',
        headingUr: '01. جھنگ کی کاٹن جننگ، شوگر ملز اور غلہ منڈی کے ہیوی لوڈز',
        bodyEn: [
          'District Jhang and Shorkot are major centers for cotton ginning, sugar production, and grain trading. Moving high-tonnage bales and sacks toward Faisalabad, Lahore, Multan, and Karachi Port requires reliable Sample and Bedford trucks with proper weighbridge compliance.',
          'Warraich Goods dispatches pre-inspected trucks with double waterproof tarpaulins and FBR NTN 7779394-1 paperwork so mill shipments clear every provincial checkpoint smoothly.',
        ],
        bodyUr: [
          'ضلع جھنگ اور شورکوٹ کاٹن جننگ، شوگر ملز اور اجناس کی تجارت کا اہم مرکز ہیں۔ کپاس کی گانٹھوں اور بوریوں کو فیصل آباد، لاہور، ملتان اور کراچی پورٹ پہنچانے کے لیے قابل اعتماد سیمپل اور بیڈفورڈ گاڑیاں درکار ہوتی ہیں۔',
          'وڑائچ گڈز ڈبل واٹر پروف ترپال، کمپیوٹر کانٹا پرچی اور NTN 7779394-1 بلٹی کے ساتھ گاڑیاں فراہم کرتی ہے۔',
        ],
      },
      {
        headingEn: '02. Dedicated Home Shifting in Jhang Sadar, Satellite Town & Shorkot',
        headingUr: '02. جھنگ صدر، سیٹلائٹ ٹاؤن اور شورکوٹ میں گھریلو شفٹنگ',
        bodyEn: [
          'Whether relocating a 2-room apartment in a Shahzore pickup or a full family residence in a 14–18 ft Mazda 6-Wheeler, your household goods travel exclusively in one vehicle directly to your new home.',
        ],
        bodyUr: [
          'چاہے شہزور پک اپ میں مختصر سامان ہو یا 14 تا 18 فٹ مزدا میں پورے گھر کا فرنیچر، آپ کا سامان بغیر کسی مکسنگ کے براہِ راست نئے گھر پہنچایا جاتا ہے۔',
        ],
      },
      {
        headingEn: '03. M-4 Motorway Link & Return Freight Savings',
        headingUr: '03. M-4 موٹروے لنک اور واپسی بیک ہال کی بچت',
        bodyEn: [
          'With M-4 interchanges at Gojra, Toba Tek Singh, and Shorkot connecting directly north toward Faisalabad/Islamabad and south toward Multan/Karachi, transit remains fast and predictable alongside return backhaul options.',
        ],
        bodyUr: [
          'گوجرہ، ٹوبہ ٹیک سنگھ اور شورکوٹ میں M-4 موٹروے انٹرچینجز کے ذریعے فیصل آباد، اسلام آباد، ملتان اور کراچی تک سفر تیز رہتا ہے اور واپسی بیک ہال سے کرایہ میں بچت ہوتی ہے۔',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do you provide trucks from Shorkot and Jhang Sadar?',
        questionUr: 'کیا شورکوٹ اور جھنگ صدر سے ٹرک بک کیے جا سکتے ہیں؟',
        answerEn:
          'Yes. We serve Jhang Sadar, Satellite Town, Shorkot, and nearby cotton and sugar mills via Gojra/Toba Road and the M-4 Motorway.',
        answerUr:
          'جی ہاں، جھنگ صدر، سیٹلائٹ ٹاؤن، شورکوٹ اور ملحقہ کاٹن و شوگر ملز کے لیے مکمل گاڑی کی سہولت دستیاب ہے۔',
      },
      {
        questionEn: 'Which heavy truck do you offer for cotton bales and grain from Jhang?',
        questionUr: 'جھنگ سے کپاس کی گانٹھوں اور غلہ کے لیے کون سا ہیوی ٹرک دستیاب ہے؟',
        answerEn:
          'We offer 8–16 ton Sample extended trucks for high-volume cotton bales and 15–28+ ton Bedford haulers for long-haul bulk grain and industrial cargo.',
        answerUr:
          'کپاس کی گانٹھوں کے لیے 8 تا 16 ٹن سیمپل ایکسٹینڈڈ ٹرک اور طویل روٹس کے بھاری کارگو کے لیے 15 تا 28+ ٹن بیڈفورڈ ٹرک دستیاب ہیں۔',
      },
      {
        questionEn: 'How do I book a home shifting truck from Jhang?',
        questionUr: 'جھنگ سے گھر شفٹ کرنے کے لیے گاڑی کیسے بک کریں؟',
        answerEn:
          'Call or WhatsApp 0300-5370443 with your pickup neighborhood, destination city, and room count for an immediate transparent rate.',
        answerUr:
          'اپنے علاقے، منزل کے شہر اور سامان کی تفصیل کے ساتھ 0300-5370443 پر کال یا واٹس ایپ کر کے فوری کرایہ اور بکنگ کنفرم کریں۔',
      },
    ],
    relatedSlugs: [
      'goods-transport-gojra',
      'goods-transport-toba-tek-singh',
      'multan-to-samundri',
      'full-truckload-services-pakistan',
    ],
    expectedText: 'Goods Transport & Home Shifting in Jhang',
  },
];

export const CORRIDOR_BY_PATH: Record<string, CorridorSeoEntry> = Object.fromEntries(
  CORRIDOR_SEO_PAGES.map((item) => [item.path, item])
);
