import {
  RATE_AND_LABOUR_POLICY_EN,
  RATE_AND_LABOUR_POLICY_UR,
  RESPONSE_TIME_EN,
  RESPONSE_TIME_UR,
  SERVICE_MODEL_EN,
  SERVICE_MODEL_UR,
} from './companyData';

export interface BilingualFaqItem {
  id: string;
  questionEn: string;
  answerEn: string;
  questionUr: string;
  answerUr: string;
}

export const MAIN_FAQS: BilingualFaqItem[] = [
  {
    id: 'full-truckload-only',
    questionEn: 'Do you handle small parcels, part loads, or loose packages?',
    answerEn: `No. ${SERVICE_MODEL_EN}`,
    questionUr: 'کیا وڑائچ گڈز ٹرانسپورٹ کمپنی چھوٹے پارسل یا جزوی لوڈ بک کرتی ہے؟',
    answerUr: `نہیں۔ ${SERVICE_MODEL_UR}`,
  },
  {
    id: 'freight-rate-calculation',
    questionEn: 'How are truck transport rates and labour charges decided?',
    answerEn: `${RATE_AND_LABOUR_POLICY_EN} Quotes depend on route distance, selected vehicle (Shahzor, JAC, 12–20 ft Mazda, Bedford Truck, or Sample Truck), cargo type, motorway tolls, and return backhaul availability. There are no fixed hidden charges.`,
    questionUr: 'ٹرک کے ذریعے سامان کی ترسیل کا کرایہ اور لیبر چارجز کیسے طے ہوتے ہیں؟',
    answerUr: `${RATE_AND_LABOUR_POLICY_UR} کرایہ شہروں کے فاصلے، منتخب گاڑی (Shahzor، JAC، 12–20 فٹ Mazda، Bedford Truck یا Sample Truck)، سامان کی نوعیت، موٹروے ٹول اور واپسی لوڈ (بیک ہال) کی دستیابی کے مطابق طے کیا جاتا ہے۔`,
  },
  {
    id: 'fleet-types',
    questionEn: 'What trucks are in your fleet? (Shahzor, JAC, Mazda, Bedford & Sample)',
    answerEn:
      'We operate 9 dedicated vehicle options across 4 categories: Small Pickups — Shahzor (also searched as Shahzore, 9 ft × 5.5 ft) and JAC (9 ft × approx. 6 ft); Mazda Trucks — 12 Feet Mazda/JAC/Adam and 14 Feet Mazda/Adam/Fuso (available on requirement), 16 Feet Mazda (82 in wide, 12+ Ton), 18 Feet Mazda (78–82 in wide / 7 ft on select trucks for tractor or egg loads, 12+ Ton), and 20 Feet Mazda/JAC/Fuso (82 in wide, 10 Ton); Bedford Truck (14 ft "Rakat Rocket" & 16 ft "Tralo", 22 Ton); and Sample Truck (18 Ton).',
    questionUr: 'آپ کے پاس کون کون سی گاڑیاں دستیاب ہیں؟',
    answerUr:
      'ہمارے پاس 4 کیٹگریز میں 9 مخصوص گاڑیاں دستیاب ہیں: چھوٹی پک اپ — Shahzor (9 فٹ × 5.5 فٹ) اور JAC (9 فٹ × تقریباً 6 فٹ)؛ مزدا ٹرکس — 12 اور 14 فٹ (ضرورت پر دستیاب)، 16 فٹ (82 انچ چوڑائی، 12+ ٹن)، 18 فٹ (78–82 انچ / مخصوص گاڑیوں میں ٹریکٹر یا انڈوں کے لیے 7 فٹ، 12+ ٹن) اور 20 فٹ (82 انچ چوڑائی، 10 ٹن)؛ Bedford Truck (14 فٹ "Rakat Rocket" و 16 فٹ "Tralo"، 22 ٹن)؛ اور Sample Truck (18 ٹن)۔',
  },
  {
    id: 'what-is-sample-truck',
    questionEn: 'What is a Sample Truck?',
    answerEn:
      'In Pakistan, a Sample Truck is a popular medium-to-heavy cargo truck rated up to 18 Ton — sized between a Mazda truck and a 22-Ton Bedford heavy truck, widely used for factory goods, grain sacks, chemical drums, and inter-city commercial full loads.',
    questionUr: 'سیمپل ٹرک (Sample Truck) کیا ہوتا ہے؟',
    answerUr:
      'پاکستان میں سیمپل ٹرک ایک مقبول درمیانے سے بھاری کارگو ٹرک ہے جس کی گنجائش 18 ٹن ہوتی ہے۔ یہ مزدا اور 22 ٹن بیڈفورڈ کے درمیان کے سائز کی گاڑی ہے اور فیکٹری مال، غلہ بوریوں، کیمیکل ڈرمز اور بین الصوبائی کمرشل لوڈ کے لیے بڑے پیمانے پر استعمال ہوتی ہے۔',
  },
  {
    id: 'weather-protection',
    questionEn: 'Do you protect cargo from rain and dust?',
    answerEn:
      'Yes. All our trucks carry heavy waterproof tarpaulins and strong ropes to protect your goods and household furniture in all weather conditions.',
    questionUr: 'کیا بارش اور گرد و غبار میں مال کی حفاظت کا انتظام ہوتا ہے؟',
    answerUr:
      'جی بالکل! ہماری تمام گاڑیوں پر مضبوط واٹر پروف ترپالیں اور رسیاں موجود ہوتی ہیں تاکہ بارش اور گرد و غبار سے سامان کا مکمل تحفظ یقینی بنایا جا سکے۔',
  },
  {
    id: 'how-to-book',
    questionEn: 'How can I book a truck for home shifting or commercial goods transport in Samundri?',
    answerEn:
      'Share your pickup area, drop city, cargo type, approximate weight or quantity, and preferred vehicle via Call or WhatsApp on 0300-5370443, or submit our 5-step Booking Form on the Rates & Booking page so our team can confirm the rate after load details.',
    questionUr: 'سمندری میں گھریلو شفٹنگ یا کمرشل مال برداری کے لیے گاڑی کیسے بک کریں؟',
    answerUr:
      'اپنا لوڈنگ علاقہ، منزل شہر، سامان کی قسم، اندازاً وزن اور مطلوبہ گاڑی 0300-5370443 پر کال یا واٹس ایپ کریں، یا کرایہ و بکنگ فارم کے ذریعے لوڈ تفصیلات کے بعد کنفرم کرایہ معلوم کریں۔',
  },
  {
    id: 'bilty-and-weighbridge',
    questionEn: 'Do you provide bilty receipts and computerized weighbridge slips?',
    answerEn:
      'Yes. Every shipment includes an official written bilty receipt with consignment details and computerized weighbridge scale slips where applicable.',
    questionUr: 'کیا بلٹی اور کمپیوٹرائزڈ کانٹا پرچی دی جاتی ہے؟',
    answerUr:
      'جی ہاں، ہر مال کی روانگی پر باقاعدہ تحریری بلٹی رسید اور کمپیوٹرائزڈ کانٹا پرچی فراہم کی جاتی ہے۔',
  },
  {
    id: 'office-and-whatsapp-hours',
    questionEn: 'What are your office hours and WhatsApp response time?',
    answerEn: RESPONSE_TIME_EN,
    questionUr: 'آپ کے دفتر کے اوقاتِ کار اور واٹس ایپ رسپانس ٹائم کیا ہے؟',
    answerUr: RESPONSE_TIME_UR,
  },
  {
    id: 'faisalabad-and-west-corridor-dispatch',
    questionEn: 'Which cities do you pick up from?',
    answerEn:
      'Yes. Dispatched directly from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, we pick up from Samundri, Faisalabad, Gojra, Tandlianwala, Dijkot, Rajana, Kamalia, Mamun Kanjan, مرید والا, Kanjwani and کھدر والا, with delivery across Pakistan. Backhaul/return load is available from anywhere in Pakistan to Samundri, Faisalabad, Gojra, Tandlianwala and nearby cities.',
    questionUr: 'آپ کن شہروں سے لوڈنگ کرتے ہیں؟',
    answerUr:
      'جی ہاں۔ اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 میں واقع ہمارے مرکزی دفتر سے سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ، ڈجکوٹ، رجانہ، کمالیہ، ماموں کانجن، مرید والا، کنجوانی اور کھدر والا سے لوڈنگ اور پورے پاکستان میں ڈلیوری کے لیے مکمل گاڑیاں روانہ ہوتی ہیں۔ پاکستان کے کسی بھی شہر سے سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ اور قریبی شہروں کے لیے واپسی لوڈ بھی دستیاب ہے۔',
  },
  {
    id: 'return-backhaul-cost-savings',
    questionEn: 'Can I book a return load (backhaul) from Karachi, Lahore, or Islamabad to Samundri?',
    answerEn:
      'Yes. Return loads from anywhere in Pakistan — including Karachi Port, Lahore, Islamabad, Rawalpindi, Multan, and Peshawar — back to Samundri and nearby main cities can often be arranged when returning trucks match your loading date.',
    questionUr: 'کیا کراچی، لاہور یا اسلام آباد سے سمندری کے لیے واپسی لوڈ (بیک ہال) بک کیا جا سکتا ہے؟',
    answerUr:
      'جی ہاں۔ کراچی پورٹ، لاہور، اسلام آباد، راولپنڈی، ملتان اور پشاور سمیت پاکستان کے کسی بھی شہر سے سمندری اور قریبی شہروں کے لیے واپسی لوڈ دستیابی کے مطابق بک کیا جا سکتا ہے۔',
  },
];

export const FLEET_FAQS: BilingualFaqItem[] = [
  {
    id: 'shahzor-vs-jac-vs-mazda',
    questionEn: 'Should I choose a Shahzor, JAC, or Mazda truck for my load?',
    answerEn:
      'Choose Shahzor (9 ft × 5.5 ft) or the slightly wider JAC (9 ft × approx. 6 ft) for small full loads, shop stock, or 1–2 room shifting. For larger household moves, factory stock, or inter-city commercial loads, choose a 16 ft (82 in, 12+ Ton), 18 ft (78–82 in / select 7 ft, 12+ Ton), or 20 ft (82 in, 10 Ton) Mazda truck. 12 ft and 14 ft Mazda/JAC/Adam/Fuso trucks are also available on requirement.',
    questionUr: 'میرے مال کے لیے Shahzor، JAC یا Mazda ٹرک بہتر ہے؟',
    answerUr:
      'چھوٹے فل لوڈ، دکان کے سامان یا 1–2 کمروں کی شفٹنگ کے لیے Shahzor (9 فٹ × 5.5 فٹ) یا قدرے چوڑی JAC (9 فٹ × تقریباً 6 فٹ) موزوں ہے۔ بڑے گھروں کی شفٹنگ اور انٹرسٹی کمرشل لوڈ کے لیے 16 فٹ (12+ ٹن)، 18 فٹ (12+ ٹن) یا 20 فٹ (10 ٹن) مزدا ٹرک منتخب کریں۔ 12 اور 14 فٹ ٹرکس ضرورت پر دستیاب ہیں۔',
  },
  {
    id: 'sample-vs-bedford',
    questionEn: 'When should I book a Sample Truck (18 Ton) vs a Bedford Truck (22 Ton)?',
    answerEn:
      'Book a Sample Truck (18 Ton) for medium-to-heavy factory cargo, chemical drums, grain sacks, and commercial inter-city routes. Choose a Bedford Truck (14 ft "Rakat Rocket" or 16 ft "Tralo", 22 Ton) for heavy machinery, steel bars, marble, construction material, and long-haul Karachi Port loads up to 22 tons.',
    questionUr: 'Sample Truck (18 ٹن) اور Bedford Truck (22 ٹن) کب منتخب کریں؟',
    answerUr:
      'درمیانے سے بھاری فیکٹری مال، کیمیکل ڈرمز اور غلہ بوریوں کے لیے Sample Truck (18 ٹن) موزوں ہے۔ بھاری مشینری، سریا، ماربل، تعمیراتی میٹریل اور کراچی پورٹ لانگ روٹس کے لیے Bedford Truck (14 فٹ "Rakat Rocket" یا 16 فٹ "Tralo"، 22 ٹن) استعمال کریں۔',
  },
  {
    id: 'truck-body-styles',
    questionEn: 'Do 18 ft Mazda trucks support tractor or egg loads?',
    answerEn:
      'Yes. Select 18 Feet Mazda trucks feature a 7 ft wide body suitable for tractor transport and egg tray loads, alongside standard 78–82 in (6.5–6.8 ft) commercial bodies rated 12+ Ton.',
    questionUr: 'کیا 18 فٹ مزدا ٹرک ٹریکٹر یا انڈوں کے لوڈ کے لیے دستیاب ہیں؟',
    answerUr:
      'جی ہاں۔ مخصوص 18 فٹ مزدا ٹرکوں کی باڈی 7 فٹ چوڑی ہوتی ہے جو ٹریکٹر اور انڈوں کے لوڈ کے لیے موزوں ہے، جبکہ معیاری چوڑائی 78–82 انچ (6.5–6.8 فٹ) اور گنجائش 12+ ٹن ہے۔',
  },
  {
    id: 'axle-load-and-weighbridge',
    questionEn: 'Does every truck carry weighbridge slips and written bilty documentation?',
    answerEn:
      'Yes. Every commercial dispatch follows highway safety standards, and we provide computerized weighbridge scale slips alongside an official written bilty receipt right after loading.',
    questionUr: 'کیا تمام گاڑیاں کانٹا پرچی اور تحریری بلٹی کے ساتھ روانہ ہوتی ہیں؟',
    answerUr:
      'جی ہاں۔ تمام گاڑیاں محفوظ لوڈنگ قوانین کے مطابق روانہ کی جاتی ہیں اور لوڈنگ کے بعد کمپیوٹرائزڈ کانٹا پرچی اور تحریری بلٹی فراہم کی جاتی ہے۔',
  },
  {
    id: 'fleet-loading-preparation',
    questionEn: 'What details should I share to book the right vehicle quickly?',
    answerEn:
      'Share your pickup area, drop city, cargo type, approximate weight or quantity, shifting floor/access details (if applicable), and whether you need loading/unloading labour via Call or WhatsApp on 0300-5370443.',
    questionUr: 'درست گاڑی فوری بک کروانے کے لیے کون سی تفصیل بتانی چاہیے؟',
    answerUr:
      'اپنا لوڈنگ علاقہ، منزل شہر، سامان کی قسم، اندازاً وزن یا مقدار، منزل/فلور کی تفصیل (اگر شفٹنگ ہو) اور لوڈنگ لیبر کی ضرورت 0300-5370443 پر کال یا واٹس ایپ کے ذریعے شیئر کریں۔',
  },
];
