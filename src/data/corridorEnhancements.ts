export type ExactFleetVehicleId =
  | 'shahzor'
  | 'jac'
  | 'mazda-12ft'
  | 'mazda-14ft'
  | 'mazda-16ft'
  | 'mazda-18ft'
  | 'mazda-20ft'
  | 'bedford'
  | 'sample';

export interface CorridorEnhancement {
  leadVehicleId: ExactFleetVehicleId;
  /** Curated 2–3 supporting trucks from the exact 9-vehicle catalog (never dumps all 8) */
  supportingVehicleIds: ExactFleetVehicleId[];
  directionLabelEn: string;
  directionLabelUr: string;
  directionIntentEn: string;
  directionIntentUr: string;
  pickupAreasEn: string[];
  pickupAreasUr: string[];
  dropAreasEn: string[];
  dropAreasUr: string[];
  corridorNoteTitleEn: string;
  corridorNoteTitleUr: string;
  corridorNoteBodyEn: string;
  corridorNoteBodyUr: string;
  bookingGoodsType: string;
}

export const CORRIDOR_ENHANCEMENTS: Record<string, CorridorEnhancement> = {
  'goods-transport-faisalabad-samundri': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['shahzor', 'mazda-18ft', 'sample'],
    directionLabelEn: 'Local HQ Belt & Two-Way',
    directionLabelUr: 'مرکزی دفتر بیلٹ و دو طرفہ',
    directionIntentEn:
      'Direct dispatch from our 466 Chowk Samundri yard into District Faisalabad mills and our named pickup cities (Samundri, Faisalabad, Gojra, Tandlianwala, Dijkot, Rajana, Kamalia, Mamun Kanjan, مرید والا, Kanjwani and کھدر والا), plus return pickups into Samundri.',
    directionIntentUr:
      '466 چوک سمندری دفتر سے ضلع فیصل آباد کی فیکٹریوں اور قریبی لوڈنگ شہروں (سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ، ڈجکوٹ، رجانہ، کمالیہ، ماموں کانجن، مرید والا، کنجوانی اور کھدر والا) تک براہِ راست ترسیل اور سمندری واپسی لوڈنگ۔',
    pickupAreasEn: [
      '466 Chowk & Ashrafabad, Samundri',
      'Samundri Ghalla Mandi & Dijkot Belt',
      'Khurrianwala & FIEDMC M-3 City',
      'Sargodha Rd & Small Industrial Estate',
    ],
    pickupAreasUr: [
      '466 چوک اور اشرف آباد، سمندری',
      'سمندری غلہ منڈی اور ڈجکوٹ بیلٹ',
      'کھرڑیانوالہ اور M-3 انڈسٹریل سٹی',
      'سرگودھا روڈ و اسمال انڈسٹریل اسٹیٹ',
    ],
    dropAreasEn: [
      'Jhang Rd & Abdullahpur Yarn Markets',
      'Makkuana Bypass & Chak Jhumra Mills',
      'Mureed Wala, Rajana & Mamun Kanjan',
      'Khiderwala, Gojra & Tandlianwala',
    ],
    dropAreasUr: [
      'جھنگ روڈ اور عبداللہ پور دھاگہ مارکیٹ',
      'مکوانہ بائی پاس اور چک جھمرہ ملز',
      'مرید والا، رجانہ اور ماموں کانجن',
      'کھدر والا، گوجرہ اور تاندلیانوالہ',
    ],
    corridorNoteTitleEn: 'Gate-Pass Timing & Scale Verification',
    corridorNoteTitleUr: 'گیٹ پاس ٹائمنگ اور کانٹا تصدیق',
    corridorNoteBodyEn:
      'Textile mills along Khurrianwala and FIEDMC enforce tight gate-pass cut-offs. Pre-book your Mazda 16 ft or 18 ft slot a few hours ahead so the driver arrives checked and ready for direct weighbridge slip issuance.',
    corridorNoteBodyUr:
      'کھرڑیانوالہ اور M-3 انڈسٹریل سٹی کی ملز میں گیٹ پاس کے اوقات مقرر ہوتے ہیں؛ چند گھنٹے قبل بکنگ کرانے سے گاڑی کانٹا پرچی اور ترپال سمیت بروقت گیٹ پر پہنچتی ہے۔',
    bookingGoodsType: 'industrial',
  },

  'full-truckload-services-pakistan': {
    leadVehicleId: 'sample',
    supportingVehicleIds: ['mazda-18ft', 'mazda-20ft', 'bedford'],
    directionLabelEn: 'Nationwide FTL & Return Loads',
    directionLabelUr: 'ملک گیر فل ٹرک لوڈ و بیک ہال',
    directionIntentEn:
      'Outbound full-vehicle dispatch with pickup from Samundri, Faisalabad, Gojra, Tandlianwala and nearby cities to destinations across Pakistan, plus dedicated backhaul returns to Samundri, Faisalabad, Gojra, Tandlianwala and nearby cities.',
    directionIntentUr:
      'سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ اور قریبی شہروں سے لوڈنگ، پورے پاکستان میں ڈلیوری، اور پاکستان کے کسی بھی شہر سے سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ اور قریبی شہروں کے لیے واپسی لوڈ۔',
    pickupAreasEn: [
      'Pickup Cities: Samundri, Faisalabad, Gojra, Tandlianwala & Nearby',
      'Faisalabad Industrial Estates',
      'Lahore, Multan & Islamabad Hubs',
      'Karachi Port & Peshawar Terminals',
    ],
    pickupAreasUr: [
      'لوڈنگ شہر: سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ اور قریبی شہر',
      'فیصل آباد انڈسٹریل اسٹیٹس',
      'لاہور، ملتان اور اسلام آباد حبز',
      'کراچی پورٹ اور پشاور ٹرمینلز',
    ],
    dropAreasEn: [
      'Punjab Industrial & Mandi Belts',
      'Sindh Commercial Ports & Hyderabad',
      'Islamabad, Rawalpindi & KP Hubs',
      'Quetta & Northern Route Destinations',
    ],
    dropAreasUr: [
      'پنجاب کے صنعتی و زرعی مراکز',
      'سندھ بندرگاہیں اور حیدرآباد',
      'اسلام آباد، راولپنڈی اور کے پی حبز',
      'کوئٹہ اور شمالی علاقہ جات کے روٹس',
    ],
    corridorNoteTitleEn: 'Why Single-Party FTL Outperforms Adda Booking',
    corridorNoteTitleUr: 'مخصوص گاڑی عام اڈے سے کیوں بہتر ہے',
    corridorNoteBodyEn:
      'Every booking reserves one complete vehicle exclusively for your shipment — no parcel transfers, no multi-day stand delays, and one written bilty paired with verified computer scale documentation.',
    corridorNoteBodyUr:
      'ہر بکنگ صرف ایک پارٹی کے لیے مخصوص ہوتی ہے؛ کوئی پارسل تبادلہ نہیں، اڈے پر انتظار نہیں اور ہر ٹرپ تحریری بلٹی و کمپیوٹرائزڈ کانٹا پرچی کے ساتھ روانہ ہوتا ہے۔',
    bookingGoodsType: 'general',
  },

  'lahore-to-samundri': {
    leadVehicleId: 'shahzor',
    supportingVehicleIds: ['jac', 'mazda-16ft', 'mazda-18ft'],
    directionLabelEn: 'Backhaul Priority · Two-Way M-3',
    directionLabelUr: 'واپسی لوڈ ترجیح · دو طرفہ M-3',
    directionIntentEn:
      'Priority backhaul loads from Lahore wholesale markets back to Samundri via M-3 Motorway, plus outbound same-day runs from Samundri to Lahore.',
    directionIntentUr:
      'M-3 موٹروے کے ذریعے لاہور کی ہول سیل مارکیٹوں سے سمندری واپسی لوڈ کو ترجیح، اور سمندری سے لاہور اسی روز روانگی۔',
    pickupAreasEn: [
      'Shah Alam Market & Akbari Mandi',
      'Badami Bagh & Bund Road Godowns',
      'Quaid-e-Azam & Sundar Industrial Estates',
      'Thokar Niaz Baig & Ferozepur Rd',
    ],
    pickupAreasUr: [
      'شاہ عالم مارکیٹ اور اکبری منڈی',
      'بادامی باغ اور بند روڈ گودام',
      'قائداعظم و سندر انڈسٹریل اسٹیٹس',
      'ٹھوکر نیاز بیگ اور فیروز پور روڈ',
    ],
    dropAreasEn: [
      '466 Chowk & Samundri Main Bazar',
      'Dijkot & Khiderwala Dealer Shops',
      'Gojra & Tandlianwala Mandi Yards',
      'Faisalabad Rd Warehouses & Homes',
    ],
    dropAreasUr: [
      '466 چوک اور سمندری مین بازار',
      'ڈجکوٹ اور کھدر والا ڈیلر شاپس',
      'گوجرہ اور تاندلیانوالہ منڈی یارڈز',
      'فیصل آباد روڈ گودام اور گھر',
    ],
    corridorNoteTitleEn: 'Narrow Market Lane Access in Lahore',
    corridorNoteTitleUr: 'لاہور کی تنگ مارکیٹوں میں رسائی',
    corridorNoteBodyEn:
      'Shahzor (9 × 5.5 ft) and wider JAC (9 × ~6 ft) pickups slip cleanly into congested Badami Bagh and Akbari Mandi lanes before merging directly onto the M-3 Motorway toward Samundri.',
    corridorNoteBodyUr:
      'شہزور (9 × 5.5 فٹ) اور قدرے چوڑی جیک پک اپ (9 × 6 فٹ) بادامی باغ اور اکبری منڈی کی تنگ گلیوں سے آسانی سے لوڈ ہو کر براہِ راست M-3 موٹروے پر روانہ ہوتی ہیں۔',
    bookingGoodsType: 'general',
  },

  'karachi-to-samundri': {
    leadVehicleId: 'bedford',
    supportingVehicleIds: ['sample', 'mazda-18ft', 'mazda-20ft'],
    directionLabelEn: 'Port Backhaul · Long-Haul M-5 / N-5',
    directionLabelUr: 'پورٹ بیک ہال · لانگ ہال M-5 / N-5',
    directionIntentEn:
      'Heavy import backhaul from Karachi Port (KPT), Port Qasim, and SITE warehouses up to Samundri and Faisalabad, plus southbound export mill loads.',
    directionIntentUr:
      'کراچی پورٹ (KPT)، پورٹ قاسم اور سائٹ گوداموں سے سمندری و فیصل آباد بھاری واپسی لوڈ اور برآمدی مل مال کی جنوبی ترسیل۔',
    pickupAreasEn: [
      'KPT Kemari & QICT Port Qasim Gates',
      'SITE & Korangi Industrial Areas',
      'Mauripur Truck Stand & Hawksbay Rd',
      'Landhi Export & Chemical Godowns',
    ],
    pickupAreasUr: [
      'کے پی ٹی کیماڑی اور پورٹ قاسم گیٹس',
      'سائٹ اور کورنگی انڈسٹریل ایریاز',
      'ماڑی پور ٹرک اسٹینڈ اور ہاکس بے روڈ',
      'لانڈھی ایکسپورٹ و کیمیکل گودام',
    ],
    dropAreasEn: [
      'Samundri 466 Chowk & Industrial Units',
      'Khurrianwala & FIEDMC Faisalabad',
      'Okara, Sahiwal & Toba Tek Singh Mills',
      'Gojra & Jhang Commercial Yards',
    ],
    dropAreasUr: [
      'سمندری 466 چوک اور صنعتی یونٹس',
      'کھرڑیانوالہ اور M-3 سٹی فیصل آباد',
      'اوکاڑہ، ساہیوال اور ٹوبہ ٹیک سنگھ ملز',
      'گوجرہ اور جھنگ کمرشل یارڈز',
    ],
    corridorNoteTitleEn: 'Port Clearance & Coastal Humidity Protection',
    corridorNoteTitleUr: 'پورٹ کلیئرنس اور ساحلی نمی سے تحفظ',
    corridorNoteBodyEn:
      '22-Ton Bedford ("Rakat Rocket" 14 ft / "Tralo" 16 ft) and 18-Ton Sample trucks carry double heavy PVC tarpaulins to block Sindh coastal moisture across the 1,180 km climb into Punjab.',
    corridorNoteBodyUr:
      '22 ٹن بیڈفورڈ (14 فٹ "راکت راکٹ" / 16 فٹ "ٹرالو") اور 18 ٹن سیمپل ٹرکس 1,180 کلومیٹر کے سفر میں ساحلی نمی اور بارش سے بچاؤ کے لیے ڈبل ہیوی ترپال کے ساتھ چلتے ہیں۔',
    bookingGoodsType: 'machinery',
  },

  'islamabad-to-samundri': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['shahzor', 'mazda-20ft'],
    directionLabelEn: 'Shifting Backhaul · Two-Way M-2 / M-4',
    directionLabelUr: 'شفٹنگ بیک ہال · دو طرفہ M-2 / M-4',
    directionIntentEn:
      'Return household shifting and I-9/I-10 industrial backhauls from Islamabad to Samundri via M-2 and M-4, plus outbound family moves to the capital.',
    directionIntentUr:
      'اسلام آباد کے سیکٹرز اور I-9/I-10 سے M-2 و M-4 کے ذریعے سمندری گھریلو شفٹنگ واپسی لوڈ اور دارالحکومت کے لیے روانگی۔',
    pickupAreasEn: [
      'F-6 to F-11, G-8 to G-11 & E-11 Sectors',
      'I-9 & I-10 Industrial Cargo Zone',
      'DHA Phases 1–5 & Bahria Town',
      'Blue Area & G-9 Markaz Offices',
    ],
    pickupAreasUr: [
      'ایف، جی اور ای سیکٹرز (F-6 تا G-11)',
      'I-9 اور I-10 انڈسٹریل کارگو زون',
      'ڈی ایچ اے فیز 1–5 اور بحریہ ٹاؤن',
      'بلیو ایریا اور جی نائن مرکز دفاتر',
    ],
    dropAreasEn: [
      'Ashrafabad & Model Town Samundri',
      'Dijkot, Rajana & Gojra Residences',
      'Toba Tek Singh & Kamalia Homes',
      'Faisalabad Rd Societies & Offices',
    ],
    dropAreasUr: [
      'اشرف آباد اور ماڈل ٹاؤن سمندری',
      'ڈجکوٹ، رجانہ اور گوجرہ رہائشی علاقے',
      'ٹوبہ ٹیک سنگھ اور کمالیہ گھر',
      'فیصل آباد روڈ سوسائٹیز و دفاتر',
    ],
    corridorNoteTitleEn: 'Society Gate Entry & Furniture Padding',
    corridorNoteTitleUr: 'سوسائٹی گیٹ انٹری اور فرنیچر حفاظت',
    corridorNoteBodyEn:
      'DHA, Bahria, and CDA sectors apply strict heavy-truck hours. Sharing your sector gate notice ahead lets our 16 ft or 20 ft Mazda team arrive on schedule with clean floor planks and tarpaulin cover.',
    corridorNoteBodyUr:
      'ڈی ایچ اے، بحریہ ٹاؤن اور سی ڈی اے سیکٹرز میں بڑی گاڑی کے اوقات مقرر ہوتے ہیں؛ پیشگی اطلاع سے ہماری 16 یا 20 فٹ مزدا گاڑی مقررہ وقت پر صاف فرش اور ترپال کے ساتھ پہنچتی ہے۔',
    bookingGoodsType: 'household',
  },

  'multan-to-samundri': {
    leadVehicleId: 'sample',
    supportingVehicleIds: ['mazda-16ft', 'mazda-18ft', 'bedford'],
    directionLabelEn: 'Agri Backhaul · Two-Way M-4',
    directionLabelUr: 'زرعی بیک ہال · دو طرفہ M-4',
    directionIntentEn:
      'Direct M-4 Motorway backhaul from Multan cotton, mango, and industrial estates into Samundri, plus outbound fertilizer and textile shipments south.',
    directionIntentUr:
      'M-4 موٹروے کے ذریعے ملتان کی کپاس، غلہ اور صنعتی اسٹیٹ سے سمندری واپسی لوڈ اور کھاد و ٹیکسٹائل کی جنوبی ترسیل۔',
    pickupAreasEn: [
      'Multan Industrial Estate Phases 1 & 2',
      'Khanewal Rd & Vehari Chowk Godowns',
      'Bosan Rd & Shujabad Agri Mandis',
      'General Bus Stand & Sher Shah Rd',
    ],
    pickupAreasUr: [
      'ملتان انڈسٹریل اسٹیٹ فیز 1 اور 2',
      'خانیوال روڈ اور وہاڑی چوک گودام',
      'بوسن روڈ اور شجاع آباد زرعی منڈیاں',
      'جنرل بس اسٹینڈ اور شیر شاہ روڈ',
    ],
    dropAreasEn: [
      'Samundri Ghalla Mandi & Cold Stores',
      'Mamun Kanjan & Kanjwani Agri Depots',
      'Faisalabad Textile & Feed Mills',
      'Toba Tek Singh & Gojra Traders',
    ],
    dropAreasUr: [
      'سمندری غلہ منڈی اور کولڈ اسٹورز',
      'ماموں کانجن اور کنجوانی ایگری ڈپو',
      'فیصل آباد ٹیکسٹائل اور فیڈ ملز',
      'ٹوبہ ٹیک سنگھ اور گوجرہ تاجر',
    ],
    corridorNoteTitleEn: 'Seasonal Harvest Scheduling on M-4',
    corridorNoteTitleUr: 'سیزنل فصل کے دوران M-4 شیڈولنگ',
    corridorNoteBodyEn:
      'During wheat, cotton, and mango peaks, advance booking secures an 18-Ton Sample or 18 ft Mazda directly off the M-4 interchange without overnight mandi queuing.',
    corridorNoteBodyUr:
      'گندم، کپاس اور آم کے پیک سیزن میں پیشگی بکنگ سے 18 ٹن سیمپل یا 18 فٹ مزدا بغیر منڈی انتظار کے براہِ راست M-4 انٹرچینج کے ذریعے پہنچ جاتی ہے۔',
    bookingGoodsType: 'agri',
  },

  'rawalpindi-to-samundri': {
    leadVehicleId: 'jac',
    supportingVehicleIds: ['shahzor', 'mazda-14ft', 'mazda-16ft'],
    directionLabelEn: 'Trade Backhaul · M-2 / M-4 Return',
    directionLabelUr: 'تجارتی بیک ہال · M-2 / M-4 واپسی',
    directionIntentEn:
      'Compact commercial and shifting backhauls from Rawalpindi markets and Rawat industrial zones back to Samundri, plus outbound household moves north.',
    directionIntentUr:
      'راولپنڈی کی مارکیٹوں اور روات انڈسٹریل زون سے سمندری کمرشل و شفٹنگ واپسی لوڈ اور شمال کی طرف روانگی۔',
    pickupAreasEn: [
      'Raja Bazar & Bara Market Wholesalers',
      'Pirwadhai Commercial Cargo Zone',
      'Rawat & Kahuta Triangle Industrial Units',
      'Satellite Town, Westridge & Chaklala',
    ],
    pickupAreasUr: [
      'راجہ بازار اور باڑہ مارکیٹ ہول سیل',
      'پیر ودھائی کمرشل کارگو زون',
      'روات اور کہوٹہ انڈسٹریل یونٹس',
      'سیٹلائٹ ٹاؤن، ویسٹریج اور چکلالہ',
    ],
    dropAreasEn: [
      'Samundri City Shops & Residences',
      'Dijkot & Tandlianwala Bazar Dealers',
      'Gojra & Jaranwala Traders',
      'Faisalabad Rd Warehouses',
    ],
    dropAreasUr: [
      'سمندری سٹی دکانیں اور رہائش گاہیں',
      'ڈجکوٹ اور تاندلیانوالہ بازار ڈیلرز',
      'گوجرہ اور جڑانوالہ کے تاجر',
      'فیصل آباد روڈ گودام',
    ],
    corridorNoteTitleEn: 'Right-Sized Pickups for Old-City Bazars',
    corridorNoteTitleUr: 'پرانے بازاروں کے لیے درست سائز کی پک اپ',
    corridorNoteBodyEn:
      'Raja Bazar and Pirwadhai require nimble loading decks — the wider JAC pickup (9 × ~6 ft) and 14 ft Mazda options avoid transfer fees before entering M-2 at Chakri.',
    corridorNoteBodyUr:
      'راجہ بازار اور پیر ودھائی میں لوڈنگ کے لیے چوڑی جیک پک اپ (9 × 6 فٹ) اور 14 فٹ مزدا بغیر کسی اضافی لوکل ٹرانسفر کے چکری انٹرچینج تک مال لے آتی ہیں۔',
    bookingGoodsType: 'household',
  },

  'peshawar-to-samundri': {
    leadVehicleId: 'sample',
    supportingVehicleIds: ['mazda-18ft', 'bedford'],
    directionLabelEn: 'KP–Punjab Inter-Provincial · M-1 / M-2',
    directionLabelUr: 'کے پی – پنجاب بین الصوبائی · M-1 / M-2',
    directionIntentEn:
      'Inter-provincial backhauls from Hayatabad, Karkhano, and Mardan back to Samundri and Faisalabad, plus Punjab outbound industrial/grain loads.',
    directionIntentUr:
      'حیات آباد، کارخانو اور مردان سے سمندری و فیصل آباد بین الصوبائی واپسی لوڈ اور پنجاب سے صنعتی و زرعی سامان کی روانگی۔',
    pickupAreasEn: [
      'Hayatabad Industrial Estate',
      'Karkhano Market & Ring Rd Godowns',
      'Tarnab & GT Rd Wholesale Yards',
      'Mardan & Nowshera Loading Points',
    ],
    pickupAreasUr: [
      'حیات آباد انڈسٹریل اسٹیٹ',
      'کارخانو مارکیٹ اور رنگ روڈ گودام',
      'ترناب اور جی ٹی روڈ ہول سیل یارڈز',
      'مردان اور نوشہرہ لوڈنگ پوائنٹس',
    ],
    dropAreasEn: [
      'Samundri 466 Chowk & Industrial Units',
      'Faisalabad Cloth & Hardware Markets',
      'Gojra, Kamalia & Jhang Godowns',
      'Sahiwal & Okara Commercial Yards',
    ],
    dropAreasUr: [
      'سمندری 466 چوک اور صنعتی یونٹس',
      'فیصل آباد کپڑا و ہارڈ ویئر مارکیٹ',
      'گوجرہ، کمالیہ اور جھنگ گودام',
      'ساہیوال اور اوکاڑہ کمرشل یارڈز',
    ],
    corridorNoteTitleEn: 'Provincial Paperwork & Attock Corridor Readiness',
    corridorNoteTitleUr: 'بین الصوبائی بلٹی اور اٹک کوریڈور تیاری',
    corridorNoteBodyEn:
      'All KP–Punjab trips move with complete FBR NTN (7779394-1) written bilties, computerized scale slips, and driver CNIC verification for smooth transit across Attock and motorway checks.',
    corridorNoteBodyUr:
      'کے پی اور پنجاب کے درمیان تمام ٹرپس NTN 7779394-1 تحریری بلٹی، کانٹا پرچی اور تصدیق شدہ ڈرائیور دستاویزات کے ساتھ چلتے ہیں تاکہ اٹک و موٹروے چیک پوسٹس پر کوئی رکاوٹ نہ ہو۔',
    bookingGoodsType: 'industrial',
  },

  'goods-transport-gojra': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['shahzor', 'mazda-18ft', 'sample'],
    directionLabelEn: 'Pickup Cities · Outbound & Return',
    directionLabelUr: 'لوڈنگ شہر · دو طرفہ',
    directionIntentEn:
      'Fast dispatch between Gojra and Samundri HQ (38 km) for M-4 nationwide freight outbound from Gojra and return loads arriving into Gojra mandis.',
    directionIntentUr:
      'گوجرہ اور سمندری دفتر (38 کلومیٹر) کے درمیان تیز ترسیل، M-4 سے ملک گیر روانگی اور گوجرہ منڈیوں کے لیے واپسی لوڈ۔',
    pickupAreasEn: [
      'Gojra Ghalla Mandi & Grain Sheds',
      'Pansera Rd & Jhang Rd Sugar Mills',
      'M-4 Gojra Interchange Factories',
      'Housing Colony & Shadab Town',
    ],
    pickupAreasUr: [
      'گوجرہ غلہ منڈی اور گرین شیڈز',
      'پنسیرہ روڈ اور جھنگ روڈ شوگر ملز',
      'M-4 گوجرہ انٹرچینج فیکٹریاں',
      'ہاؤسنگ کالونی اور شاداب ٹاؤن',
    ],
    dropAreasEn: [
      'Samundri & Faisalabad Mills',
      'Lahore, Multan & Karachi Port',
      'Islamabad & Rawalpindi Sectors',
      'Quetta & Peshawar Wholesale Hubs',
    ],
    dropAreasUr: [
      'سمندری اور فیصل آباد ملز',
      'لاہور، ملتان اور کراچی پورٹ',
      'اسلام آباد اور راولپنڈی سیکٹرز',
      'کوئٹہ اور پشاور ہول سیل حبز',
    ],
    corridorNoteTitleEn: 'Direct M-4 Interchange Advantage',
    corridorNoteTitleUr: 'M-4 انٹرچینج کا براہِ راست فائدہ',
    corridorNoteBodyEn:
      'Gojra sits straight on the M-4 motorway link; our trucks load at your mandi shed, weigh on a local scale, and exit directly toward Multan, Karachi, or Islamabad without crossing congested city centers.',
    corridorNoteBodyUr:
      'گوجرہ M-4 موٹروے پر واقع ہونے کی وجہ سے ہماری گاڑیاں منڈی یا فیکٹری سے لوڈ ہو کر بغیر شہری رش کے براہِ راست ملتان، کراچی یا اسلام آباد نکل جاتی ہیں۔',
    bookingGoodsType: 'agri',
  },

  'goods-transport-toba-tek-singh': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['shahzor', 'mazda-14ft', 'mazda-18ft'],
    directionLabelEn: 'Regional District · Shifting & Trade',
    directionLabelUr: 'ضلع ٹوبہ ٹیک سنگھ · شفٹنگ و تجارت',
    directionIntentEn:
      'Regular household shifting and poultry/agri freight outbound from Toba Tek Singh across Pakistan, plus return loads coming home via Samundri.',
    directionIntentUr:
      'ٹوبہ ٹیک سنگھ سے ملک بھر میں گھریلو شفٹنگ، پولٹری/زرعی مال کی روانگی اور سمندری کے راستے واپسی لوڈ۔',
    pickupAreasEn: [
      'Model Town & Gulberg Town TT Singh',
      'Rajana Rd & Poultry Feed Complexes',
      'Gojra Rd & Ghalla Mandi TT Singh',
      'Sultanpur & District Grain Depots',
    ],
    pickupAreasUr: [
      'ماڈل ٹاؤن اور گلبرگ ٹاؤن ٹوبہ',
      'رجانہ روڈ اور پولٹری فیڈ کمپلیکس',
      'گوجرہ روڈ اور غلہ منڈی ٹوبہ',
      'سلطان پور اور ضلعی غلہ ڈپو',
    ],
    dropAreasEn: [
      'Samundri & Rajana Connecting Belt',
      'Lahore, Islamabad & Rawalpindi',
      'Faisalabad Industrial Estates',
      'Multan & Karachi Cargo Terminals',
    ],
    dropAreasUr: [
      'سمندری اور رجانہ رابطہ بیلٹ',
      'لاہور، اسلام آباد اور راولپنڈی',
      'فیصل آباد انڈسٹریل اسٹیٹس',
      'ملتان اور کراچی کارگو ٹرمینلز',
    ],
    corridorNoteTitleEn: 'Special 7 ft Wide Body Option for Egg Loads',
    corridorNoteTitleUr: 'انڈوں کے لوڈ کے لیے 7 فٹ چوڑی مزدا',
    corridorNoteBodyEn:
      'Toba Tek Singh poultry and hatchery shippers can request our select 18 ft Mazda units with 7 ft wide bodies built specifically for stable tray stacking and tractor transport.',
    corridorNoteBodyUr:
      'ٹوبہ ٹیک سنگھ کے پولٹری و ہیچری کلائنٹس مخصوص 18 فٹ مزدا (7 فٹ چوڑی باڈی) بک کر سکتے ہیں جو انڈوں کی ٹری اور ٹریکٹر لوڈنگ کے لیے موزوں ہے۔',
    bookingGoodsType: 'agri',
  },

  'goods-transport-tandlianwala': {
    leadVehicleId: 'shahzor',
    supportingVehicleIds: ['jac', 'mazda-16ft', 'sample'],
    directionLabelEn: 'Pickup Cities · Dispatch',
    directionLabelUr: 'لوڈنگ شہر · ڈسپیچ',
    directionIntentEn:
      'Immediate small-pickup and full-truck dispatch covering Tandlianwala, Kanjwani, and Mamun Kanjan both outbound nationwide and backhaul to Samundri and nearby cities.',
    directionIntentUr:
      'تاندلیانوالہ، کنجوانی اور ماموں کانجن کے لیے فوری چھوٹی پک اپ اور مکمل ٹرک سروس — ملک گیر روانگی اور واپسی لوڈ۔',
    pickupAreasEn: [
      'Tandlianwala Ghalla Mandi & Sugar Rd',
      'Kanjwani Mandi & Chak Roads',
      'Mamun Kanjan Bypass & Farm Belts',
      'Faisalabad–Okara Highway Godowns',
    ],
    pickupAreasUr: [
      'تاندلیانوالہ غلہ منڈی اور شوگر روڈ',
      'کنجوانی منڈی اور چک روڈز',
      'ماموں کانجن بائی پاس و فارمز',
      'فیصل آباد–اوکاڑہ ہائی وے گودام',
    ],
    dropAreasEn: [
      'Samundri 466 Chowk & Faisalabad',
      'Okara, Sahiwal & Depalpur',
      'Lahore Akbari Mandi & Markets',
      'Karachi, Multan & Islamabad',
    ],
    dropAreasUr: [
      'سمندری 466 چوک اور فیصل آباد',
      'اوکاڑہ، ساہیوال اور دیپالپور',
      'لاہور اکبری منڈی و مارکیٹیں',
      'کراچی، ملتان اور اسلام آباد',
    ],
    corridorNoteTitleEn: 'Unpaved Farm Road & Village Gate Access',
    corridorNoteTitleUr: 'دیہی و چک روڈز پر براہِ راست لوڈنگ',
    corridorNoteBodyEn:
      'Shahzor and JAC pickups reach inner chaks around Tandlianwala and Kanjwani easily for seasonal seed, fodder, and home moves before transferring directly onto main highway runs.',
    corridorNoteBodyUr:
      'شہزور اور جیک پک اپ تاندلیانوالہ و کنجوانی کے قریبی چکوں اور دیہی سڑکوں تک براہِ راست پہنچ کر بیج، چارہ اور گھریلو سامان لوڈ کرتی ہیں۔',
    bookingGoodsType: 'agri',
  },

  'goods-transport-kamalia': {
    leadVehicleId: 'mazda-18ft',
    supportingVehicleIds: ['mazda-16ft', 'sample', 'mazda-20ft'],
    directionLabelEn: 'Khaddar & Textile Hub · Nationwide',
    directionLabelUr: 'کھدر و ٹیکسٹائل حب · ملک گیر',
    directionIntentEn:
      'Clean weather-sealed trucks for Kamalia Khaddar bales and regional crops shipping nationwide, plus return fabric/yarn deliveries back into Kamalia.',
    directionIntentUr:
      'کمالیا کھدر بیلز اور زرعی اجناس کی ملک بھر میں محفوظ ترسیل اور سوت/کپڑے کے واپسی لوڈ کی سہولت۔',
    pickupAreasEn: [
      'Kamalia Khaddar Market & Weaving Looms',
      'Chichawatni Rd & Sugar Mill Belt',
      'Kamalia Ghalla Mandi & Bypass',
      'Pir Mahal Connecting Yards',
    ],
    pickupAreasUr: [
      'کمالیہ کھدر مارکیٹ اور پاور لومز',
      'چیچہ وطنی روڈ اور شوگر مل بیلٹ',
      'کمالیہ غلہ منڈی اور بائی پاس',
      'پیر محل رابطہ یارڈز',
    ],
    dropAreasEn: [
      'Lahore Azam Cloth & Shah Alam',
      'Karachi Bolton & Textile Wholesalers',
      'Islamabad, Rawalpindi & Peshawar',
      'Faisalabad Dyeing & Finishing Units',
    ],
    dropAreasUr: [
      'لاہور اعظم کلاتھ اور شاہ عالم',
      'کراچی بولٹن اور ٹیکسٹائل ہول سیل',
      'اسلام آباد، راولپنڈی اور پشاور',
      'فیصل آباد ڈائینگ و فنشنگ یونٹس',
    ],
    corridorNoteTitleEn: 'Moisture-Free Care for Khaddar & Yarn Bales',
    corridorNoteTitleUr: 'کھدر اور دھاگے کی گانٹھوں کی نمی سے حفاظت',
    corridorNoteBodyEn:
      'Clean dry wooden decks lined beneath double waterproof PVC tarpaulins safeguard Kamalia Khaddar bundles from monsoon rain, oil stains, and road dust on every inter-city route.',
    corridorNoteBodyUr:
      'صاف خشک فرش اور ڈبل واٹر پروف ترپال کمالیہ کھدر کے بنڈلز کو بارش، نمی اور گرد و غبار سے مکمل طور پر محفوظ رکھتی ہے۔',
    bookingGoodsType: 'industrial',
  },

  'goods-transport-jaranwala': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['mazda-18ft', 'sample', 'bedford'],
    directionLabelEn: 'Industrial & Sugar Belt · Two-Way',
    directionLabelUr: 'صنعتی و شوگر بیلٹ · دو طرفہ',
    directionIntentEn:
      'Regular factory, fertilizer, and grain runs between Jaranwala and major Punjab/national hubs via M-3, coordinated directly from Samundri.',
    directionIntentUr:
      'سمندری سے منسلک جڑانوالہ کی فیکٹریوں، کھاد اور غلہ منڈی کے لیے M-3 کے ذریعے پنجاب و ملک بھر میں دو طرفہ سروس۔',
    pickupAreasEn: [
      'Jaranwala–Nankana & Lahore Rd Factories',
      'Sugar Mill & Chemical Plant Gates',
      'Jaranwala Ghalla Mandi & Bypass',
      'Khurrianwala Link Industrial Units',
    ],
    pickupAreasUr: [
      'جڑانوالہ–ننکانہ اور لاہور روڈ فیکٹریاں',
      'شوگر مل اور کیمیکل پلانٹ گیٹس',
      'جڑانوالہ غلہ منڈی اور بائی پاس',
      'کھرڑیانوالہ لنک انڈسٹریل یونٹس',
    ],
    dropAreasEn: [
      'Lahore Industrial & Wholesale Markets',
      'Samundri & District Faisalabad',
      'Islamabad, Rawalpindi & Peshawar',
      'Multan & Karachi Port Depots',
    ],
    dropAreasUr: [
      'لاہور صنعتی و ہول سیل مارکیٹیں',
      'سمندری اور ضلع فیصل آباد',
      'اسلام آباد، راولپنڈی اور پشاور',
      'ملتان اور کراچی پورٹ ڈپو',
    ],
    corridorNoteTitleEn: 'Direct M-3 Access Without Faisalabad City Delays',
    corridorNoteTitleUr: 'شہری رش کے بغیر M-3 پر براہِ راست رسائی',
    corridorNoteBodyEn:
      'Jaranwala loads link directly onto the M-3 corridor near Bucheki/Nankana, trimming transit hours for urgent commercial dispatches to Lahore, Islamabad, and Multan.',
    corridorNoteBodyUr:
      'جڑانوالہ کے لوڈ بُچے کی/ننکانہ لنک سے براہِ راست M-3 پر چڑھتے ہیں جس سے لاہور، اسلام آباد اور ملتان ترسیل کا وقت کم ہوتا ہے۔',
    bookingGoodsType: 'industrial',
  },

  'goods-transport-okara': {
    leadVehicleId: 'bedford',
    supportingVehicleIds: ['sample', 'mazda-18ft', 'mazda-16ft'],
    directionLabelEn: 'Okara–Samundri Direct Highway · Heavy FTL',
    directionLabelUr: 'اوکاڑہ–سمندری ڈائریکٹ ہائی وے · ہیوی FTL',
    directionIntentEn:
      'Direct Okara–Faisalabad Road link into our Samundri yard — serving Okara potato/maize cold stores, dairy units, and N-5 heavy transport nationwide.',
    directionIntentUr:
      'اوکاڑہ–فیصل آباد روڈ پر براہِ راست سمندری دفتر سے رابطہ؛ آلو/مکئی کولڈ اسٹورز، ڈیری یونٹس اور N-5 ہیوی ٹرانسپورٹ۔',
    pickupAreasEn: [
      'Okara–Faisalabad Rd Cold Stores',
      'Renala Khurd & Depalpur Agri Depots',
      'Okara Cantt & N-5 GT Rd Godowns',
      'Ghalla Mandi & Maize Dryers',
    ],
    pickupAreasUr: [
      'اوکاڑہ–فیصل آباد روڈ کولڈ اسٹورز',
      'رینالہ خورد اور دیپالپور ایگری ڈپو',
      'اوکاڑہ کینٹ اور N-5 جی ٹی روڈ گودام',
      'غلہ منڈی اور مکئی ڈرائیرز',
    ],
    dropAreasEn: [
      'Samundri 466 Chowk & Faisalabad',
      'Karachi Sabzi Mandi & KPT Port',
      'Peshawar & Islamabad Markets',
      'Lahore & Multan Cold Chains',
    ],
    dropAreasUr: [
      'سمندری 466 چوک اور فیصل آباد',
      'کراچی سبزی منڈی اور کے پی ٹی پورٹ',
      'پشاور اور اسلام آباد مارکیٹیں',
      'لاہور اور ملتان کولڈ چینز',
    ],
    corridorNoteTitleEn: 'Heavy Sack Tonnage on the Direct Okara Rd Link',
    corridorNoteTitleUr: 'اوکاڑہ روڈ پر بھاری بوریوں کی ترسیل',
    corridorNoteBodyEn:
      'Because our head office sits right on the Okara–Faisalabad Road, 22-Ton Bedford and 18-Ton Sample trucks reposition swiftly for bulk potato, maize, and fertilizer loads.',
    corridorNoteBodyUr:
      'ہمارا ہیڈ آفس براہِ راست اوکاڑہ–فیصل آباد روڈ پر واقع ہونے کے باعث 22 ٹن بیڈفورڈ اور 18 ٹن سیمپل گاڑیاں آلو، مکئی اور کھاد کے لیے فوری دستیاب ہوتی ہیں۔',
    bookingGoodsType: 'agri',
  },

  'goods-transport-sahiwal': {
    leadVehicleId: 'mazda-16ft',
    supportingVehicleIds: ['mazda-18ft', 'mazda-20ft', 'sample'],
    directionLabelEn: 'Dairy, Factory & Shifting · N-5 / M-4',
    directionLabelUr: 'ڈیری، فیکٹری و شفٹنگ · N-5 / M-4',
    directionIntentEn:
      'Scheduled household shifting and industrial/dairy supply runs from Sahiwal along N-5 and toward Samundri, Faisalabad, Lahore, and Karachi.',
    directionIntentUr:
      'ساہیوال سے گھریلو شفٹنگ اور صنعتی و ڈیری سپلائی کی N-5 اور سمندری/فیصل آباد، لاہور و کراچی تک باقاعدہ ترسیل۔',
    pickupAreasEn: [
      'Sahiwal Industrial Area & Bypass',
      'Farid Town & Shadman Town Homes',
      'Harappa & Chichawatni Belt Depots',
      'GT Rd Warehouses & Dairy Plants',
    ],
    pickupAreasUr: [
      'ساہیوال انڈسٹریل ایریا اور بائی پاس',
      'فرید ٹاؤن اور شادمان ٹاؤن گھر',
      'ہڑپہ اور چیچہ وطنی بیلٹ ڈپو',
      'جی ٹی روڈ گودام اور ڈیری پلانٹس',
    ],
    dropAreasEn: [
      'Samundri & Faisalabad Zones',
      'Lahore Commercial & DHA Sectors',
      'Multan & South Punjab Distributors',
      'Islamabad, Rawalpindi & Karachi',
    ],
    dropAreasUr: [
      'سمندری اور فیصل آباد زونز',
      'لاہور کمرشل اور ڈی ایچ اے سیکٹرز',
      'ملتان اور جنوبی پنجاب ڈسٹری بیوٹرز',
      'اسلام آباد، راولپنڈی اور کراچی',
    ],
    corridorNoteTitleEn: 'Coordinated Dual-Use: Shifting & Factory Stock',
    corridorNoteTitleUr: 'گھریلو شفٹنگ اور فیکٹری مال دونوں کے لیے موزوں',
    corridorNoteBodyEn:
      'From 5-marla family moves in Farid Town to bulky carton dispatches off Sahiwal Bypass, choose 16 ft, 18 ft, or 20 ft Mazda trucks with zero mixed goods.',
    corridorNoteBodyUr:
      'فرید ٹاؤن سے گھریلو شفٹنگ ہو یا ساہیوال بائی پاس سے فیکٹری کارٹنز، بغیر مکس لوڈ کے 16، 18 یا 20 فٹ مزدا گاڑی منتخب کریں۔',
    bookingGoodsType: 'household',
  },

  'goods-transport-jhang': {
    leadVehicleId: 'bedford',
    supportingVehicleIds: ['sample', 'mazda-18ft', 'mazda-16ft'],
    directionLabelEn: 'Heavy Industrial & Grain · District Jhang',
    directionLabelUr: 'ہیوی انڈسٹریل و غلہ · ضلع جھنگ',
    directionIntentEn:
      'Heavy-tonnage outbound dispatch from District Jhang sugar mills, grain mandis, and industrial units nationwide, plus Samundri backhaul coordination.',
    directionIntentUr:
      'ضلع جھنگ کی شوگر ملز، غلہ منڈیوں اور صنعتی یونٹس سے ملک بھر میں بھاری مال کی روانگی اور سمندری بیک ہال کوآرڈینیشن۔',
    pickupAreasEn: [
      'Jhang Sadar & Gojra Rd Godowns',
      'Shorkot & Ahmadpur Sial Mills',
      'Toba Rd & Sugar Mill Loading Gates',
      'Satellite Town & Civil Lines Homes',
    ],
    pickupAreasUr: [
      'جھنگ صدر اور گوجرہ روڈ گودام',
      'شورکوٹ اور احمد پور سیال ملز',
      'ٹوبہ روڈ اور شوگر مل لوڈنگ گیٹس',
      'سیٹلائٹ ٹاؤن اور سول لائنز گھر',
    ],
    dropAreasEn: [
      'Faisalabad & Samundri Yards',
      'Karachi Port & Sindh Distributors',
      'Multan, Bahawalpur & RYK',
      'Lahore, Islamabad & Peshawar',
    ],
    dropAreasUr: [
      'فیصل آباد اور سمندری یارڈز',
      'کراچی پورٹ اور سندھ ڈسٹری بیوٹرز',
      'ملتان، بہاولپور اور رحیم یار خان',
      'لاہور، اسلام آباد اور پشاور',
    ],
    corridorNoteTitleEn: 'Sugar, Construction & Long-Haul Capacity',
    corridorNoteTitleUr: 'چینی، تعمیراتی مال اور لانگ ہال گنجائش',
    corridorNoteBodyEn:
      'District Jhang’s bulk sugar, steel, and agricultural contracts pair cleanly with our 22-Ton Bedford and 18-Ton Sample trucks, backed by axle-compliant weighbridge slips before motorway entry.',
    corridorNoteBodyUr:
      'ضلع جھنگ کی چینی، سریا اور زرعی کنٹریکٹس کے لیے ہماری 22 ٹن بیڈفورڈ اور 18 ٹن سیمپل گاڑیاں موٹروے وزن قوانین کے مطابق کانٹا پرچی کے ساتھ روانہ ہوتی ہیں۔',
    bookingGoodsType: 'agri',
  },
};
