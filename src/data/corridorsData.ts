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
    badgeEn: 'Head Office Dispatch · Okara Bypass, Samundri · Since 2008',
    badgeUr: 'مرکزی دفتر سمندری · اوکاڑہ بائی پاس 466 چوک · 2008 سے',
    h1En: 'Goods Transport in Samundri & Faisalabad',
    h1Ur: 'سمندری اور فیصل آباد میں بااعتماد گڈز ٹرانسپورٹ',
    heroSummaryEn:
      'Operating directly from Okara Bypass, Near 466 Chowk, Samundri, Warraich Goods Transport Company dispatches dedicated Shahzore, Mazda, Sample, and Bedford trucks across Tehsil Samundri, District Faisalabad, and 42+ Pakistani cities.',
    heroSummaryUr:
      'اوکاڑہ بائی پاس، نزد 466 چوک، سمندری میں واقع ہمارے مرکزی دفتر سے تحصیل سمندری، ضلع فیصل آباد اور ملک کے 42+ شہروں کے لیے شہزور، مزدا، سیمپل اور بیڈفورڈ فل ٹرک لوڈ سروس دستیاب ہے۔',
    originId: 'samundri',
    destinationId: 'faisalabad',
    highwayEn: 'Faisalabad-Samundri Road, M-3 & M-4 Interchange',
    highwayUr: 'فیصل آباد سمندری روڈ، M-3 اور M-4 انٹرچینج',
    transitEn: '45 Mins – 1.5 Hrs Local / Same-Day Punjab',
    transitUr: '45 منٹ تا 1.5 گھنٹہ لوکل / سیم ڈے پنجاب',
    distanceEn: '46 km Industrial Belt',
    distanceUr: '46 کلومیٹر صنعتی کوریڈور',
    image: 'images/cargo-textile-industrial-supplies.webp',
    imageAltEn: 'Textile and industrial cargo loading in Samundri and Faisalabad by Warraich Goods',
    imageAltUr: 'سمندری اور فیصل آباد میں ٹیکسٹائل اور صنعتی کارگو لوڈنگ',
    shortLinkLabelEn: 'Samundri & Faisalabad',
    shortLinkLabelUr: 'سمندری و فیصل آباد',
    highlightsTitleEn: 'Samundri Head-Office Dispatch Standards',
    highlightsTitleUr: 'سمندری ہیڈ آفس ڈسپیچ کی نمایاں خصوصیات',
    highlightsEn: [
      'Walk-in dispatch desk at Okara Bypass, Near 466 Chowk, Samundri — direct vehicle inspection before departure',
      'Fast pickup positioning in Khurrianwala, M-3 Industrial City, Sargodha Road, Small Industrial Estate & Ghalla Mandi',
      'Active FBR taxpayer (NTN 7779394-1) issuing formal corporate tax invoices, numbered bilties & signed PODs',
      'Zero mixed parcels — each Shahzore, Mazda, Sample, or Bedford serves one party strictly',
    ],
    highlightsUr: [
      'اوکاڑہ بائی پاس، نزد 466 چوک، سمندری میں باقاعدہ دفتر — روانگی سے قبل گاڑی کا خود معائنہ',
      'کھرڑیانوالہ، M-3 انڈسٹریل سٹی، سرگودھا روڈ، اسمال انڈسٹریل اسٹیٹ اور غلہ منڈی سے فوری لوڈنگ',
      'ایف بی آر رجسٹرڈ کیریئر (NTN 7779394-1) مع ٹیکس انوائس، تحریری بلٹی اور POD',
      'پارسل مکسنگ کے بغیر ہر گاڑی صرف ایک کسٹمر کے مال کے لیے مخصوص',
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
    checkpointsTitleEn: 'Tehsil Samundri & District Faisalabad Loading Zones',
    checkpointsTitleUr: 'تحصیل سمندری و ضلع فیصل آباد کے لوڈنگ پوائنٹس',
    checkpointsEn: [
      'Okara Bypass & 466 Chowk Yard, Samundri',
      'Samundri Ghalla Mandi, Gojra & Tandlianwala',
      'Khurrianwala & M-3 Industrial City (FIEDMC)',
      'Sargodha Road, Jhang Road & Abdullahpur Mills',
      'Jaranwala, Kamalia & Toba Tek Singh Belts',
      'Small Industrial Estate & Makkuana Bypass',
    ],
    checkpointsUr: [
      'اوکاڑہ بائی پاس و 466 چوک یارڈ، سمندری',
      'سمندری غلہ منڈی، گوجرہ اور تاندلیانوالہ',
      'کھرڑیانوالہ اور M-3 انڈسٹریل سٹی (FIEDMC)',
      'سرگودھا روڈ، جھنگ روڈ اور عبداللہ پور ملز',
      'جڑانوالہ، کمالیہ اور ٹوبہ ٹیک سنگھ منڈیاں',
      'اسمال انڈسٹریل اسٹیٹ اور مکوانہ بائی پاس',
    ],
    twoWayNoteEn:
      'Local Samundri & Faisalabad intra-district runs plus outbound nationwide trucking and return backhauls into 466 Chowk.',
    twoWayNoteUr:
      'سمندری و ضلع فیصل آباد کی لوکل لوڈنگ کے ساتھ ملک بھر میں روانگی اور 466 چوک سمندری واپسی لوڈ کی مکمل سہولت۔',
    specLabelEn:
      'Physical office hours: Mon–Sun 9:00 AM – 6:00 PM · WhatsApp dispatch inquiries accepted 24/7 on 0300-5370443.',
    specLabelUr:
      'دفتری اوقات: پیر تا اتوار صبح 9:00 تا شام 6:00 بجے · 0300-5370443 پر واٹس ایپ انکوائری 24/7 دستیاب ہے۔',
    fleetHeadingEn: 'Samundri & Faisalabad Commercial Truck Lineup',
    fleetHeadingUr: 'سمندری اور فیصل آباد کے لیے ہماری 4 کمرشل گاڑیاں',
    sections: [
      {
        headingEn: '01. Walk-In Dispatch Desk at 466 Chowk, Samundri',
        headingUr: '01. سمندری 466 چوک میں براہِ راست دفتر اور ڈسپیچ نظام',
        bodyEn: [
          'Since 2008, traders, textile factories, grain brokers, and families in Samundri and Faisalabad have relied on Warraich Goods Transport Company for straightforward, punctual truck booking. Unlike remote brokers who forward calls without seeing the vehicle, our team operates physically from Okara Bypass, Near 466 Chowk, Samundri — allowing us to inspect tires, tie-downs, and tarpaulins face-to-face before departure.',
          'Positioned directly between the mandi belt of Tehsil Samundri, Tandlianwala, Gojra, and Jaranwala and the industrial core of Faisalabad, our four dedicated truck classes cover short local mill runs and 1,200 km Karachi Port hauls with zero mixed parcels.',
        ],
        bodyUr: [
          '2008 سے سمندری اور فیصل آباد کے تاجر، ٹیکسٹائل ملز، غلہ منڈی کے آڑھتی اور گھریلو صارفین وڑائچ گڈز ٹرانسپورٹ کمپنی پر اعتماد کرتے ہیں۔ ہم اوکاڑہ بائی پاس، نزد 466 چوک، سمندری میں اپنے دفتر سے گاڑیاں خود چیک کر کے روانہ کرتے ہیں۔',
          'تحصیل سمندری، تاندلیانوالہ، گوجرہ، جڑانوالہ اور فیصل آباد کے صنعتی مراکز کے سنگم پر ہونے کی وجہ سے ہماری چاروں گاڑیاں لوکل ملز اور کراچی پورٹ تک کے لانگ ہال روٹس پر روزانہ دستیاب رہتی ہیں۔',
        ],
      },
      {
        headingEn: '02. Textile Mills, Industrial Estates & Grain Mandi Coverage',
        headingUr: '02. ٹیکسٹائل ملز، انڈسٹریل اسٹیٹس اور غلہ منڈی کوریج',
        bodyEn: [
          'Faisalabad’s export and domestic mills operate on strict gate-pass cut-offs. We deploy clean Mazda 6-Wheelers and Extended Sample bodies across Khurrianwala Industrial Zone, M-3 Industrial City (FIEDMC), Chak Jhumra, Sargodha Road, Jhang Road, Abdullahpur, and Makkuana Bypass.',
          'In Samundri, Gojra, Kamalia, and Toba Tek Singh mandis, commodity traders load wheat, maize, paddy, fertilizer, and poultry feed onto tarpaulin-sealed trucks verified immediately on authorized computer weighbridges.',
        ],
        bodyUr: [
          'فیصل آباد کی ٹیکسٹائل انڈسٹری میں گیٹ پاس اور ٹائم کی پابندی نہایت اہم ہے۔ ہم کھرڑیانوالہ، M-3 انڈسٹریل سٹی، چک جھمرہ، سرگودھا روڈ، جھنگ روڈ اور مکوانہ بائی پاس سے بروقت لوڈنگ دیتے ہیں۔',
          'سمندری، گوجرہ، کمالیہ اور ٹوبہ ٹیک سنگھ کی منڈیوں سے گندم، مکئی، کھاد اور فیڈ کی لوڈنگ کے فوراً بعد کمپیوٹرائزڈ کانٹا پرچی حاصل کی جاتی ہے۔',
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
          'Our office is at Okara Bypass, Near 466 Chowk, Samundri, District Faisalabad. Office hours are Monday to Sunday, 9:00 AM – 6:00 PM, and WhatsApp inquiries on 0300-5370443 are accepted 24/7.',
        answerUr:
          'ہمارا دفتر اوکاڑہ بائی پاس، نزد 466 چوک، سمندری ضلع فیصل آباد میں واقع ہے۔ دفتری اوقات پیر تا اتوار صبح 9:00 تا شام 6:00 بجے ہیں اور 0300-5370443 پر واٹس ایپ انکوائری 24/7 دستیاب ہے۔',
      },
      {
        questionEn: 'How quickly can a truck reach a Faisalabad factory or Samundri mandi?',
        questionUr: 'فیصل آباد فیکٹری یا سمندری منڈی میں گاڑی کتنی دیر میں پہنچتی ہے؟',
        answerEn:
          'For Samundri, Gojra, Khurrianwala, and Faisalabad industrial zones, Shahzore pickups and Mazda trucks are typically positioned within 1 to 3 hours depending on schedule.',
        answerUr:
          'سمندری، گوجرہ، کھرڑیانوالہ اور فیصل آباد کے صنعتی علاقوں میں شہزور اور مزدا گاڑیاں عموماً 1 سے 3 گھنٹوں میں لوڈنگ کے لیے پہنچ جاتی ہیں۔',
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
          'Rather than parking cartons at Ravi Road addas for days waiting on a shared loader, traders and families book a dedicated Shahzore or Mazda and receive their shipment at Okara Bypass, 466 Chowk, or their warehouse the very same day.',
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
          'You save compared to one-off Karachi spot brokers while dealing directly with our local Samundri office at Okara Bypass, Near 466 Chowk.',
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
          'Operating from Okara Bypass, Near 466 Chowk, our drivers know every mandi gate, cold storage, flour mill, and ginning factory along the Multan–Samundri–Faisalabad corridor.',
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
];

export const CORRIDOR_BY_PATH: Record<string, CorridorSeoEntry> = Object.fromEntries(
  CORRIDOR_SEO_PAGES.map((item) => [item.path, item])
);
