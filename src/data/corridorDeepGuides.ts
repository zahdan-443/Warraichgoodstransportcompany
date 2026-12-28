export interface CorridorDeepGuide {
  seasonalDemandEn: string;
  seasonalDemandUr: string;
  loadingTipsEn: string[];
  loadingTipsUr: string[];
  rateFactorsEn: string;
  rateFactorsUr: string;
}

/**
 * Route-unique operational intelligence for each of the 16 dedicated corridor pages.
 * Gives shippers genuinely distinct local dispatch guidance (seasonal peaks, loading access,
 * highway junctions, and PKR rate drivers) so no corridor reads like a thin city-swapped template.
 */
export const CORRIDOR_DEEP_GUIDES: Record<string, CorridorDeepGuide> = {
  'goods-transport-faisalabad-samundri': {
    seasonalDemandEn:
      'Industrial yarn, grey cloth, and chemical drums move steadily year-round between Khurrianwala, FIEDMC M-3 City, and Samundri, while April–June wheat and November–January sugarcane/maize peaks add heavy mandi volume around Dijkot, Rajana, and Mamun Kanjan.',
    seasonalDemandUr:
      'کھرڑیانوالہ، M-3 انڈسٹریل سٹی اور سمندری کے درمیان دھاگہ، گرے کلاتھ اور کیمیکل ڈرمز سال بھر چلتے ہیں، جبکہ اپریل–جون گندم اور نومبر–جنوری مکئی/گنے کے سیزن میں ڈجکوٹ، رجانہ اور ماموں کانجن سے غلہ منڈی لوڈ بڑھ جاتا ہے۔',
    loadingTipsEn: [
      'Confirm factory gate-pass hours before dispatch along Sargodha Road and Khurrianwala to avoid paid waiting outside industrial estates.',
      'For narrow textile godowns near Abdullahpur and Jhang Road, request a Shahzor or wider JAC pickup rather than an 18 ft Mazda.',
      'Keep computerized weighbridge slips ready for every cotton bale, yarn carton, and grain sack load leaving Tehsil Samundri.',
    ],
    loadingTipsUr: [
      'سرگودھا روڈ اور کھرڑیانوالہ کی فیکٹریوں کے لیے گیٹ پاس کے اوقات پہلے کنفرم کریں تاکہ اضافی انتظار نہ ہو۔',
      'عبداللہ پور اور جھنگ روڈ کے تنگ گوداموں میں 18 فٹ مزدا کے بجائے شہزور یا چوڑی جیک پک اپ بہتر رہتی ہے۔',
      'تحصیل سمندری سے روانہ ہونے والی کاٹن بیلز، دھاگے اور غلہ لوڈنگ کے ساتھ کمپیوٹرائزڈ کانٹا پرچی لازمی رکھیں۔',
    ],
    rateFactorsEn:
      'Short-haul Samundri–Faisalabad PKR rates depend primarily on vehicle size (Shahzor vs. 16–18 ft Mazda vs. 18-Ton Sample), loading/unloading labour requirement, multiple mill gate stops, and whether a quick same-day return load is available back to 466 Chowk.',
    rateFactorsUr:
      'سمندری–فیصل آباد کے قلیل فاصلے کے کرایوں کا انحصار گاڑی کے سائز، لیبر کی ضرورت، فیکٹری گیٹ اسٹاپس اور 466 چوک واپسی لوڈ کی دستیابی پر ہوتا ہے۔',
  },

  'full-truckload-services-pakistan': {
    seasonalDemandEn:
      'Nationwide FTL bookings surge before Eid household shifting windows, October–February winter export manufacturing runs across Punjab, and May–August southern agricultural crop harvests linking Sindh, South Punjab, and central industrial belts.',
    seasonalDemandUr:
      'ملک بھر میں فل ٹرک لوڈ کی مانگ عید سے قبل گھریلو شفٹنگ، اکتوبر–فروری صنعتی برآمدی سیزن اور مئی–اگست زرعی فصلوں کے دوران سندھ، جنوبی پنجاب اور وسطی پنجاب کے درمیان تیز ہو جاتی ہے۔',
    loadingTipsEn: [
      'Declare approximate weight in tons or maunds plus total dimensions so the right axle-compliant truck (16 ft Mazda vs. 18-Ton Sample vs. 22-Ton Bedford) is assigned on the first call.',
      'For monsoon and winter fog months, inspect double PVC tarpaulin overlap and lashing rope tension before your truck clears the weighbridge.',
      'Schedule inter-provincial dispatches early in the morning so drivers reach motorway checkpoints and urban unloading zones during daytime hours.',
    ],
    loadingTipsUr: [
      'فون پر وزن اور سامان کا حجم واضح بتائیں تاکہ پہلی ہی کال پر درست گاڑی (مزدا، 18 ٹن سیمپل یا 22 ٹن بیڈفورڈ) مختص کی جا سکے۔',
      'برسات اور دھند کے مہینوں میں کانٹے سے پہلے ڈبل واٹر پروف ترپال اور مضبوط رسیوں کی فٹنگ خود چیک کر لیں۔',
      'بین الصوبائی ٹرپس صبح سویرے روانہ کریں تاکہ گاڑی دن کے وقت شہری ان لوڈنگ زون اور چیک پوسٹس تک پہنچ سکے۔',
    ],
    rateFactorsEn:
      'Full-truckload pricing across Pakistan reflects total road kilometers, NHA/motorway toll charges, diesel market rates, vehicle tonnage class, single vs. multi-point unloading, and whether return backhaul demand matches your destination city.',
    rateFactorsUr:
      'ملک گیر FTL کرائے کا انحصار کل فاصلے، موٹروے ٹولز، ڈیزل ریٹ، گاڑی کی گنجائش، ان لوڈنگ پوائنٹس اور واپسی بیک ہال کی دستیابی پر ہوتا ہے۔',
  },

  'lahore-to-samundri': {
    seasonalDemandEn:
      'Wholesale hardware, electronics, auto spares, cloth bales, and Akbari Mandi dry-goods shipments peak Monday through Thursday, while weekend traffic brings increased residential home-shifting demand between Lahore societies and Samundri.',
    seasonalDemandUr:
      'شاہ عالم مارکیٹ، بادامی باغ اور اکبری منڈی سے ہارڈ ویئر، کپڑا، آٹو پارٹس اور کریانہ پیر تا جمعرات زیادہ چلتا ہے، جبکہ اختتامِ ہفتہ پر گھریلو شفٹنگ کی مانگ بڑھ جاتی ہے۔',
    loadingTipsEn: [
      'Plan inner-city pickups in Shah Alam or Akbari Mandi outside peak midday congestion or assign a nimble Shahzor/JAC deck to skip local shuttle transfers.',
      'Confirm M-3 Motorway interchange routing (Faizpur or Thokar) when coordinating tight evening shop unloading near Samundri Main Bazar.',
      'Keep wholesale invoices and vendor receipts bundled with the written bilty for clean checkpoint transit between Lahore and District Faisalabad.',
    ],
    loadingTipsUr: [
      'شاہ عالم اور اکبری منڈی میں دوپہر کے رش سے بچ کر لوڈنگ رکھیں یا تنگ گلیوں کے لیے شہزور/جیک پک اپ منتخب کریں۔',
      'سمندری مین بازار میں شام کو ان لوڈنگ کے لیے فیض پور یا ٹھوکر سے M-3 موٹروے ٹائمنگ پہلے طے کر لیں۔',
      'ہول سیل انوائس اور بلز کو تحریری بلٹی کے ساتھ منسلک رکھیں تاکہ راستے کی چیک پوسٹس پر کوئی رکاوٹ نہ ہو۔',
    ],
    rateFactorsEn:
      'Lahore–Samundri backhaul rates are frequently more economical than standalone outbound dispatch when our returning trucks empty in Lahore—pricing shifts with pickup lane restrictions, vehicle size, and labour assistance.',
    rateFactorsUr:
      'جب ہماری گاڑیاں لاہور میں مال خالی کرتی ہیں تو واپسی بیک ہال کا کرایہ عموماً مناسب ہوتا ہے؛ قیمت کا انحصار مارکیٹ رسائی، گاڑی کے سائز اور لیبر پر ہے۔',
  },

  'karachi-to-samundri': {
    seasonalDemandEn:
      'Imported raw materials, machinery parts, polymer granules, chemical drums, and port containers flow north from KPT and Port Qasim year-round, spiking ahead of industrial restocking seasons and textile production runs in Faisalabad and Samundri.',
    seasonalDemandUr:
      'کے پی ٹی اور پورٹ قاسم سے خام مال، مشینری، دانہ اور کیمیکل ڈرمز سال بھر سمندری و فیصل آباد آتے ہیں اور ٹیکسٹائل پروڈکشن سیزن سے پہلے مانگ مزید بڑھ جاتی ہے۔',
    loadingTipsEn: [
      'Share clearing-agent gate-pass readiness 24 hours early so 22-Ton Bedford or 18-Ton Sample units avoid demurrage and idle port yard charges.',
      'Insist on double waterproof PVC tarpaulins plus moisture barrier sheets beneath cartons to block coastal Sindh humidity on the 1,180 km climb north.',
      'Record gross/net axle weight on computerized slips at Karachi exit before entering M-5/N-5 corridors to comply with motorway weight limits.',
    ],
    loadingTipsUr: [
      'کلیئرنگ ایجنٹ کا گیٹ پاس تیار ہونے کی اطلاع 24 گھنٹے پہلے دیں تاکہ بیڈفورڈ یا سیمپل گاڑی پر ڈیمریج چارجز نہ لگیں۔',
      '1,180 کلومیٹر کے طویل سفر میں ساحلی نمی سے بچاؤ کے لیے ڈبل واٹر پروف ترپال اور نیچے حفاظتی شیٹ لازمی لگوائیں۔',
      'کراچی سے روانگی کے وقت کمپیوٹرائزڈ کانٹا پرچی پر ایکسل لوڈ وزن چیک کروا لیں تاکہ M-5 اور N-5 پر کوئی مسئلہ نہ آئے۔',
    ],
    rateFactorsEn:
      'Long-haul Karachi–Samundri freight depends on port detention/demurrage timing, total tonnage (heavy machinery vs. bulky cartons), Bedford vs. Sample vs. Mazda selection, Sindh–Punjab highway tolls, and current diesel rates.',
    rateFactorsUr:
      'کراچی–سمندری کے طویل روٹ کا کرایہ پورٹ ویٹنگ، سامان کے وزن، گاڑی کے انتخاب (بیڈفورڈ/سیمپل/مزدا)، ہائی وے ٹولز اور ڈیزل ریٹ کے مطابق طے ہوتا ہے۔',
  },

  'islamabad-to-samundri': {
    seasonalDemandEn:
      'Government transfers, university terms, and corporate contract transitions drive peak residential home shifting in April, August–September, and December, while I-9 and I-10 industrial zones supply electronics, printing, and pharma cartons year-round.',
    seasonalDemandUr:
      'اپریل، اگست–ستمبر اور دسمبر میں سرکاری تبادلوں و تعلیمی سیشنز پر گھریلو شفٹنگ عروج پر ہوتی ہے، جبکہ I-9 اور I-10 سے کمرشل سامان سال بھر منتقل ہوتا ہے۔',
    loadingTipsEn: [
      'Confirm CDA sector, DHA Phase, or Bahria Town heavy-vehicle entry windows ahead of time so unloading crews are synced with gate permissions.',
      'Wrap fragile electronics, LCDs, glassware, and wooden polish surfaces in blankets/cardboard sheets before stacking onto our 16 ft or 20 ft Mazda deck.',
      'Book an early morning departure down M-2 toward Pindi Bhattian and M-4 to minimize fog delays in winter months.',
    ],
    loadingTipsUr: [
      'سی ڈی اے سیکٹرز، ڈی ایچ اے اور بحریہ ٹاؤن میں بڑی گاڑی کے اوقاتِ داخلہ پہلے کنفرم کریں تاکہ گیٹ پر انتظار نہ ہو۔',
      'نازک الیکٹرانکس، شیشے اور پالش شدہ فرنیچر کو 16 یا 20 فٹ مزدا میں رکھنے سے پہلے کمبل یا گتے سے محفوظ پیک کروائیں۔',
      'سردیوں میں دھند سے بچنے کے لیے M-2 اور M-4 پر صبح سویرے روانگی رکھیں۔',
    ],
    rateFactorsEn:
      'Islamabad–Samundri quotes reflect apartment stair/elevator loading effort, truck length (16 ft vs. high-volume 20 ft Mazda), packing/labour requests, M-2/M-4 tolls, and whether a return household move matches your date.',
    rateFactorsUr:
      'اسلام آباد–سمندری کا کرایہ منزل کی سیڑھیوں/لفٹ، گاڑی کے سائز (16 یا 20 فٹ مزدا)، لیبر، موٹروے ٹولز اور واپسی لوڈ کی دستیابی پر منحصر ہے۔',
  },

  'multan-to-samundri': {
    seasonalDemandEn:
      'Summer mango and fruit cartons (May–August), autumn cotton bales and ginning loads (September–December), and winter fertilizer/seed dispatches create strong two-way M-4 traffic between Multan Industrial Estate and Samundri/Faisalabad.',
    seasonalDemandUr:
      'مئی–اگست آم اور پھلوں، ستمبر–دسمبر کپاس کی گانٹھوں اور سردیوں میں کھاد/بیج کی ترسیل سے ملتان اور سمندری/فیصل آباد کے درمیان M-4 پر دو طرفہ لوڈ تیز رہتا ہے۔',
    loadingTipsEn: [
      'For perishable mango crates or seasonal crops, verify ventilated rope-tied tarpaulin positioning instead of sealed heat-trapping wrap.',
      'Reserve 18-Ton Sample or 18 ft Mazda units at least a day early during harvest peaks to bypass overnight queuing near Khanewal Road and Vehari Chowk.',
      'Carry stamped mandi gate passes alongside computerized weight slips for rapid clearance at M-4 toll plazas.',
    ],
    loadingTipsUr: [
      'آم اور موسمی زرعی اجناس کے لیے ہوا دار ترپال بندھوائیں تاکہ گرمی سے پھل یا فصل خراب نہ ہو۔',
      'فصل کے پیک سیزن میں خانیوال روڈ اور وہاڑی چوک پر انتظار سے بچنے کے لیے ایک دن قبل 18 ٹن سیمپل یا 18 فٹ مزدا بک کروائیں۔',
      'منڈی گیٹ پاس اور کمپیوٹرائزڈ کانٹا پرچی ساتھ رکھیں تاکہ M-4 ٹول پلازہ پر فوری گزر ہو سکے۔',
    ],
    rateFactorsEn:
      'Multan–Samundri freight shifts with seasonal harvest truck demand, M-4 motorway tolls, cargo weight class (cotton bales vs. heavy sacks vs. machinery), and return backhaul availability headed north.',
    rateFactorsUr:
      'ملتان–سمندری کرائے میں سیزنل فصل کی مانگ، M-4 ٹولز، وزن کی نوعیت اور واپسی بیک ہال کی دستیابی کے مطابق تبدیلی ہوتی ہے۔',
  },

  'rawalpindi-to-samundri': {
    seasonalDemandEn:
      'Raja Bazar, Bara Market, and Pirwadhai wholesalers dispatch textiles, hardware, cosmetics, and general trade goods year-round, while Rawat industrial units and Satellite Town families drive steady shifting and factory demand back to Samundri.',
    seasonalDemandUr:
      'راجہ بازار، باڑہ مارکیٹ اور پیر ودھائی سے کپڑا، ہارڈ ویئر اور کریانہ سال بھر چلتا ہے، جبکہ روات انڈسٹریل یونٹس اور سیٹلائٹ ٹاؤن سے گھریلو شفٹنگ کا رخ سمندری کی طرف رہتا ہے۔',
    loadingTipsEn: [
      'Because old-city lanes around Raja Bazar restrict heavy trucks, assign our wider JAC pickup (9 × ~6 ft) or compact 14 ft Mazda for direct shop-door loading.',
      'Schedule commercial pickups late afternoon or early morning before Chakri Interchange traffic builds up.',
      'Bundle fragile glass, cosmetics, and paint cartons on clean flat decks away from sharp metal hardware.',
    ],
    loadingTipsUr: [
      'راجہ بازار کی تنگ گلیوں میں بڑی گاڑی داخل نہیں ہو سکتی، اس لیے چوڑی جیک پک اپ (9 × 6 فٹ) یا 14 فٹ مزدا بہترین انتخاب ہے۔',
      'چکری انٹرچینج کے رش سے بچنے کے لیے لوڈنگ صبح سویرے یا سہ پہر کے بعد رکھیں۔',
      'شیشے، پینٹ اور کاسمیٹکس کے کارٹن صاف فرش پر نوکیلے ہارڈ ویئر سے الگ محفوظ رکھوائیں۔',
    ],
    rateFactorsEn:
      'Rawalpindi–Samundri PKR rates vary by bazar accessibility, pickup vs. 16 ft Mazda selection, multi-shop consolidation across Pirwadhai and Rawat, M-2 tolls, and optional loading/unloading crew.',
    rateFactorsUr:
      'راولپنڈی–سمندری کا کرایہ بازار تک رسائی، پک اپ یا مزدا کے انتخاب، پیر ودھائی/روات کے اضافی اسٹاپس، M-2 ٹولز اور لیبر پر منحصر ہے۔',
  },

  'peshawar-to-samundri': {
    seasonalDemandEn:
      'Hayatabad Industrial Estate goods (matchboxes, marble, pharma, electronics), Karkhano dry-fruit and crockery shipments, and Mardan/Nowshera trade cargo flow south year-round, balancing outbound Punjab grain, cloth, and flour shipments.',
    seasonalDemandUr:
      'حیات آباد انڈسٹریل اسٹیٹ کا مال (ماربل، فارما، الیکٹرانکس)، کارخانو مارکیٹ کی کراکری/ڈرائی فروٹ اور مردان کا تجارتی سامان سال بھر پنجاب آتا ہے۔',
    loadingTipsEn: [
      'Ensure shipper invoices, CNIC copy verification, and written FBR NTN (7779394-1) bilty details are complete before leaving Peshawar Ring Road toward M-1.',
      'Pad marble slabs, ceramic crockery, and industrial glass crates heavily with wooden bracing to absorb long-distance highway vibration across Attock.',
      'Plan overnight highway movement with daytime urban unloading at Samundri or Faisalabad wholesale markets.',
    ],
    loadingTipsUr: [
      'پشاور رنگ روڈ سے M-1 پر چڑھنے سے پہلے بلز، شناختی کارڈ تصدیق اور تحریری NTN بلٹی مکمل رکھیں۔',
      'ماربل، کراکری اور شیشے کے کریٹس کو اٹک اور طویل ہائی وے سفر کے جھٹکوں سے بچانے کے لیے لکڑی اور فوم سے مضبوط پیک کروائیں۔',
      'ہائی وے کا سفر رات کو اور سمندری/فیصل آباد میں ان لوڈنگ دن کے وقت طے کریں۔',
    ],
    rateFactorsEn:
      'Peshawar–Samundri inter-provincial rates reflect the full M-1/M-2/M-4 distance, toll structure, heavy marble/machinery weight vs. bulky crockery volume, provincial clearance time, and matching Punjab-to-KP return loads.',
    rateFactorsUr:
      'پشاور–سمندری بین الصوبائی کرایہ M-1/M-2/M-4 کے کل فاصلے، ٹولز، وزن (ماربل/مشینری)، چیکنگ کے وقت اور واپسی بیک ہال کے حساب سے طے ہوتا ہے۔',
  },

  'goods-transport-gojra': {
    seasonalDemandEn:
      'Gojra is one of Punjab’s busiest grain and sugar corridors — wheat (April–June), maize (November–January), and sugar-mill dispatches off Pansera and Jhang Roads drive constant Sample and Bedford demand directly onto M-4.',
    seasonalDemandUr:
      'گوجرہ پنجاب کا اہم زرعی و شوگر مرکز ہے — اپریل–جون گندم، نومبر–جنوری مکئی اور پنسیرہ/جھنگ روڈ شوگر ملز سے M-4 پر سیمپل اور بیڈفورڈ ٹرکوں کی مسلسل مانگ رہتی ہے۔',
    loadingTipsEn: [
      'Take advantage of the Gojra M-4 Interchange so loaded trucks exit directly toward Multan, Karachi, or Islamabad without crossing inner-city market traffic.',
      'During grain mandi peaks, pre-book your 16 ft Mazda or 18-Ton Sample truck the afternoon before loading.',
      'Always collect a digital weighbridge slip at the mandi kanta before closing tarpaulin ropes.',
    ],
    loadingTipsUr: [
      'M-4 گوجرہ انٹرچینج کے قریب لوڈنگ کا فائدہ اٹھائیں تاکہ گاڑی شہری رش کے بغیر سیدھی ملتان، کراچی یا اسلام آباد روانہ ہو سکے۔',
      'غلہ منڈی کے پیک سیزن میں 16 فٹ مزدا یا 18 ٹن سیمپل ٹرک ایک روز پہلے دوپہر کو بک کروا لیں۔',
      'ترپال بندھوانے سے قبل منڈی کانٹے سے کمپیوٹرائزڈ وزن کی پرچی لازمی حاصل کریں۔',
    ],
    rateFactorsEn:
      'With Samundri HQ only 38 km away, Gojra dispatches carry minimal empty repositioning cost; rates depend mainly on final city distance, tonnages (16 ft Mazda vs. 18-Ton Sample), and mandi loading wait times.',
    rateFactorsUr:
      'سمندری ہیڈ آفس صرف 38 کلومیٹر کے فاصلے پر ہونے سے گوجرہ کے لیے خالی گاڑی آنے کا خرچ کم ہوتا ہے؛ کرایہ منزل کے فاصلے اور وزن پر طے ہوتا ہے۔',
  },

  'goods-transport-toba-tek-singh': {
    seasonalDemandEn:
      'Poultry feed, hatchery egg crates, citrus/kinnow baskets (December–March), and district household shifting between Model Town/Gulberg Town and major cities keep steady traffic moving along the Rajana–Samundri link.',
    seasonalDemandUr:
      'پولٹری فیڈ، انڈوں کی ٹرے، دسمبر–مارچ کینو کے سیزن اور ماڈل ٹاؤن/گلبرگ ٹاؤن سے گھریلو شفٹنگ کی وجہ سے رجانہ–سمندری لنک پر مسلسل ٹرک چلتے ہیں۔',
    loadingTipsEn: [
      'Specify when you need our select 7 ft wide-body 18 ft Mazda — ideal for wider egg-tray stacks or tractor transport without overhangs.',
      'For hatchery and poultry feed bags, insist on dry, swept wooden decks free of chemical odor or moisture.',
      'Time city-home shifting pickups in Model Town to depart early morning for smooth M-4 entry toward Lahore or Islamabad.',
    ],
    loadingTipsUr: [
      'اگر انڈوں کی ٹرے یا ٹریکٹر لوڈ کرنا ہو تو بکنگ پر ہماری مخصوص 7 فٹ چوڑی 18 فٹ مزدا کی درخواست واضح کریں۔',
      'پولٹری فیڈ اور ہیچری مال کے لیے خشک، صاف اور کیمیکل بو سے پاک فرش والی گاڑی چیک کروائیں۔',
      'ماڈل ٹاؤن سے گھریلو شفٹنگ صبح سویرے رکھیں تاکہ گاڑی بروقت M-4 پر نکل سکے۔',
    ],
    rateFactorsEn:
      'Toba Tek Singh pricing accounts for vehicle width/capacity specs, seasonal citrus/poultry peak demand, multi-farm pickups outside town, and highway routing via Gojra or Samundri.',
    rateFactorsUr:
      'ٹوبہ ٹیک سنگھ کے کرائے کا انحصار گاڑی کے سائز، موسمی کینو/پولٹری سیزن، دیہی فارم اسٹاپس اور روٹ فاصلے پر ہوتا ہے۔',
  },

  'goods-transport-tandlianwala': {
    seasonalDemandEn:
      'Sugarcane mills, wheat/maize grain mandis across Tandlianwala, Kanjwani, and Mamun Kanjan, and rural household moves create high demand for nimble Shahzor/JAC pickups alongside 16 ft Mazda and 18-Ton Sample trucks.',
    seasonalDemandUr:
      'تاندلیانوالہ، کنجوانی اور ماموں کانجن کی شوگر ملز، غلہ منڈیوں اور دیہی شفٹنگ کے لیے شہزور/جیک پک اپ کے ساتھ 16 فٹ مزدا اور 18 ٹن سیمپل ٹرکوں کی مانگ زیادہ رہتی ہے۔',
    loadingTipsEn: [
      'Share exact village or chak road conditions when booking from Kanjwani or Mamun Kanjan so we send a pickup cleared for unpaved farm access.',
      'Keep extra waterproof tarpaulin cover ready for open-top fodder, seed, and urea fertilizer runs during unpredictable weather.',
      'Verify sugar-mill gate token numbers before our truck enters peak crushing-season queues.',
    ],
    loadingTipsUr: [
      'کنجوانی یا ماموں کانجن کے دیہی چکوں سے لوڈنگ پر کچی سڑک کی صورتحال ضرور بتائیں تاکہ درست گاڑی بھیجی جائے۔',
      'بیج، کھاد اور چارے کے لیے خراب موسم میں ڈبل واٹر پروف ترپال کی حفاظت یقینی بنائیں۔',
      'گنے کے سیزن میں شوگر مل گیٹ ٹوکن نمبر پہلے کنفرم کر لیں تاکہ اضافی انتظار نہ ہو۔',
    ],
    rateFactorsEn:
      'Located squarely inside our primary 50 km Samundri belt, Tandlianwala rates stay competitive — shifting mainly with off-road farm pickup distance, crop tonnage, and final destination city.',
    rateFactorsUr:
      'ہمارے بنیادی 50 کلومیٹر سمندری دائرے میں شامل ہونے کی وجہ سے تاندلیانوالہ کے کرائے مناسب رہتے ہیں اور وزن و منزل کے مطابق طے ہوتے ہیں۔',
  },

  'goods-transport-kamalia': {
    seasonalDemandEn:
      'Kamalia’s renowned Khaddar weaving clusters generate year-round bale dispatches to Lahore Azam Cloth Market, Karachi Bolton Market, and Islamabad — complemented by winter sugar-mill and seasonal grain mandi freight.',
    seasonalDemandUr:
      'کمالیہ کے مشہور کھدر کاروبار کی بدولت لاہور اعظم کلاتھ، کراچی بولٹن مارکیٹ اور اسلام آباد کے لیے سال بھر کپڑے کی گانٹھیں جاتی ہیں، جبکہ سردیوں میں شوگر مل اور غلہ لوڈ بھی بڑھ جاتا ہے۔',
    loadingTipsEn: [
      'Always request clean, oil-free wooden decks lined beneath heavy PVC tarpaulins to protect bright Khaddar fabric and dyed yarn bales from rain stains.',
      'Consolidate multiple power-loom pick-ups along Chichawatni Road into one pre-scheduled 18 ft or 20 ft Mazda load for lower per-bale cost.',
      'Attach written packing lists with exact bale counts on your Warraich Goods bilty before highway departure.',
    ],
    loadingTipsUr: [
      'کھدر اور رنگین دھاگے کی گانٹھوں کو بارش یا تیل کے داغ سے بچانے کے لیے صاف خشک فرش اور ہیوی ترپال والی گاڑی استعمال کریں۔',
      'چیچہ وطنی روڈ کی متعدد لومز کا مال ایک ہی 18 یا 20 فٹ مزدا میں لوڈ کرانے سے فی گانٹھ خرچ کم پڑتا ہے۔',
      'روانگی سے قبل گانٹھوں کی درست تعداد اور پیکنگ لسٹ بلٹی کے ساتھ منسلک کروائیں۔',
    ],
    rateFactorsEn:
      'Kamalia–Lahore/Karachi quotes factor in bale volume (often favoring high-capacity 20 ft Mazda over weight-rated trucks), multi-loom collection stops, tarpaulin sealing, and return yarn load opportunities.',
    rateFactorsUr:
      'کمالیہ سے لاہور/کراچی کا کرایہ گانٹھوں کے حجم (20 فٹ مزدا بمقابلہ وزن والی گاڑی)، ملٹی لوڈنگ اسٹاپس اور واپسی دھاگے کے لوڈ پر منحصر ہے۔',
  },

  'goods-transport-jaranwala': {
    seasonalDemandEn:
      'Industrial chemical/fertilizer plants, sugar mills, and bustling grain mandis along the Jaranwala–Nankana and Lahore roads create high daily full-truck volume heading quickly onto M-3 toward Lahore, Multan, and Islamabad.',
    seasonalDemandUr:
      'جڑانوالہ–ننکانہ اور لاہور روڈ کی فیکٹریوں، کھاد/شوگر ملز اور غلہ منڈیوں سے M-3 کے ذریعے لاہور، ملتان اور اسلام آباد روزانہ مکمل گاڑیاں روانہ ہوتی ہیں۔',
    loadingTipsEn: [
      'Route urgent commercial loads onto M-3 near Bucheki or Nankana interchange to bypass Faisalabad inner-city traffic restrictions completely.',
      'Verify hazardous/chemical labeling rules before booking drums — non-hazardous industrial chemicals require upright bracing and sealed pallets.',
      'Pre-schedule computerized weighbridge checks for full 18-Ton Sample and 22-Ton Bedford fertilizer loads.',
    ],
    loadingTipsUr: [
      'فوری کمرشل لوڈ کو فیصل آباد شہر کے بجائے بُچے کی یا ننکانہ انٹرچینج سے براہِ راست M-3 پر روانہ کریں۔',
      'صنعتی ڈرمز اور کیمیکلز کو سیدھا اور مضبوط باندھ کر لوڈ کروائیں تاکہ راستے میں رساؤ نہ ہو۔',
      'کھاد اور بھاری لوڈنگ کے لیے 18 ٹن سیمپل یا 22 ٹن بیڈفورڈ پر کانٹا پرچی پہلے سے شیڈول رکھیں۔',
    ],
    rateFactorsEn:
      'Jaranwala full-truck rates depend on M-3 motorway tolls, factory detention windows, hazardous-free drum handling vs. sack loading, and matching return trips from Lahore back toward District Faisalabad.',
    rateFactorsUr:
      'جڑانوالہ کے کرایوں میں M-3 ٹولز، فیکٹری ویٹنگ، ڈرمز یا بوریوں کی لوڈنگ نوعیت اور لاہور سے واپسی لوڈ کی دستیابی شامل ہوتی ہے۔',
  },

  'goods-transport-okara': {
    seasonalDemandEn:
      'Okara sits directly across the Okara–Faisalabad Road from our Samundri HQ — massive cold-storage potato dispatches (January–May), hybrid maize harvests, dairy feed supplies, and N-5 GT Road heavy freight drive steady 18-Ton and 22-Ton bookings.',
    seasonalDemandUr:
      'اوکاڑہ ہمارے سمندری دفتر کے ساتھ براہِ راست اوکاڑہ–فیصل آباد روڈ پر واقع ہے؛ جنوری–مئی آلو کے کولڈ اسٹور لوڈ، مکئی، ڈیری فیڈ اور N-5 ہیوی مال کی مسلسل بکنگ ہوتی ہے۔',
    loadingTipsEn: [
      'During peak cold-store potato outflow, book 22-Ton Bedford or 18-Ton Sample units 24 hours ahead to lock daytime loading slots.',
      'Ensure jute/mesh potato and maize sacks are stacked with breathable ventilation channels under rain-ready tarpaulins for Karachi or Peshawar runs.',
      'Check computerized gross weight near Renala Khurd or Okara Bypass before entering N-5 weigh stations.',
    ],
    loadingTipsUr: [
      'آلو کے پیک سیزن میں کولڈ اسٹور سے لوڈنگ کے لیے 22 ٹن بیڈفورڈ یا 18 ٹن سیمپل ٹرک 24 گھنٹے قبل بک کروائیں۔',
      'کراچی یا پشاور جانے والے آلو اور مکئی کے بوریوں میں ہوا کی گنجائش رکھ کر ترپال لگوائیں۔',
      'N-5 پر نکلنے سے پہلے رینالہ خورد یا اوکاڑہ بائی پاس کانٹے پر وزن کی تصدیق کروا لیں۔',
    ],
    rateFactorsEn:
      'Direct highway positioning between Okara and Samundri minimizes deadhead costs — final pricing reflects sack tonnage, cold-store wait time, N-5 vs. motorway routing, and long-haul destination city.',
    rateFactorsUr:
      'اوکاڑہ–سمندری ڈائریکٹ روڈ کے باعث گاڑی پہنچنے کا اضافی خرچ کم رہتا ہے؛ کرایہ بوریوں کے وزن، کولڈ اسٹور ویٹنگ اور منزل کے فاصلے پر طے ہوتا ہے۔',
  },

  'goods-transport-sahiwal': {
    seasonalDemandEn:
      'Sahiwal blends busy industrial/dairy manufacturing plants off Sahiwal Bypass with thriving residential communities (Farid Town, Shadman Town) needing reliable inter-city house shifting along N-5 and toward Samundri, Faisalabad, Lahore, and Karachi.',
    seasonalDemandUr:
      'ساہیوال بائی پاس کے صنعتی و ڈیری پلانٹس اور فرید ٹاؤن/شادمان ٹاؤن سے گھریلو شفٹنگ کی وجہ سے N-5 اور سمندری/فیصل آباد، لاہور و کراچی کے لیے مستقل مانگ رہتی ہے۔',
    loadingTipsEn: [
      'Match vehicle size to your move: 16 ft Mazda handles standard 2–3 bedroom Farid Town shifts cleanly, while 20 ft Mazda fits oversized sofa sets and carton volumes.',
      'For packaged dairy or food cartons off GT Road, inspect clean, odor-free dry flooring and full-coverage waterproof tarpaulins.',
      'Schedule bypass pickups outside peak afternoon school and office hours to save loading turnaround time.',
    ],
    loadingTipsUr: [
      'درست گاڑی چنیں: فرید ٹاؤن کی 2–3 کمروں کی شفٹنگ کے لیے 16 فٹ مزدا اور زیادہ فرنیچر کے لیے 20 فٹ مزدا موزوں ہے۔',
      'ڈیری یا فوڈ کارٹنز کے لیے صاف، بدبو سے پاک خشک فرش اور مکمل واٹر پروف ترپال چیک کریں۔',
      'اسکول اور دفتری اوقات کے رش سے ہٹ کر بائی پاس لوڈنگ کا وقت مقرر کریں۔',
    ],
    rateFactorsEn:
      'Sahiwal–Samundri and outbound nationwide quotes vary with truck length (16/18/20 ft Mazda vs. 18-Ton Sample), optional packing/labour crew, residential street access, and highway toll charges.',
    rateFactorsUr:
      'ساہیوال کے کرائے کا انحصار گاڑی کے سائز، لیبر کی ضرورت، رہائشی گلیوں کی رسائی اور ہائی وے ٹولز پر ہوتا ہے۔',
  },

  'goods-transport-jhang': {
    seasonalDemandEn:
      'District Jhang sugar mills, grain mandis across Jhang Sadar and Shorkot, steel/construction depots, and Satellite Town household relocations generate heavy long-haul tonnage heading south to Karachi, east to Lahore, and north to Islamabad/Peshawar.',
    seasonalDemandUr:
      'ضلع جھنگ کی شوگر ملز، جھنگ صدر و شورکوٹ کی غلہ منڈیوں، سریا ڈپو اور سیٹلائٹ ٹاؤن شفٹنگ سے کراچی، لاہور، اسلام آباد اور پشاور تک بھاری مال روانہ ہوتا ہے۔',
    loadingTipsEn: [
      'For bulk sugar, wheat, or steel bar contracts, verify NHA axle-load limits at the loading weighbridge before sending 22-Ton Bedford or 18-Ton Sample units onto M-4.',
      'Use double reinforced corner ropes and wooden floor dunnage beneath heavy steel or machinery crates to prevent deck shifting.',
      'Reserve crushing-season sugar trucks in advance to lock direct factory gate dispatch windows.',
    ],
    loadingTipsUr: [
      'چینی، گندم اور سریا کے بڑے لوڈ پر 22 ٹن بیڈفورڈ یا 18 ٹن سیمپل گاڑی کو M-4 پر چڑھانے سے پہلے کانٹے پر وزن چیک کروائیں۔',
      'مشینری یا لوہے کے نیچے لکڑی کے تختے اور مضبوط ڈبل رسے باندھوائیں تاکہ سفر میں مال نہ ہلے۔',
      'شوگر ملز کے پیک سیزن میں بروقت گیٹ انٹری کے لیے پیشگی بکنگ کروائیں۔',
    ],
    rateFactorsEn:
      'Jhang–Pakistan freight pricing tracks total bulk tonnage, sugar/agri seasonal tightness, Bedford vs. Sample vs. Mazda choice, M-4/M-5 tolls, and whether backhaul freight returns toward Faisalabad or Samundri.',
    rateFactorsUr:
      'جھنگ سے ملک بھر کے کرائے وزن، شوگر/غلہ سیزن، گاڑی کے انتخاب، M-4/M-5 ٹولز اور واپسی بیک ہال کے مطابق طے ہوتے ہیں۔',
  },
};
