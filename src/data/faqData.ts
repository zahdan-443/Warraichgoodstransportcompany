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
    questionEn: 'Do you handle small parcels or loose packages?',
    answerEn:
      'No, we only book full dedicated trucks. The entire vehicle is reserved for your goods, so nothing is mixed with other shipments.',
    questionUr: 'کیا وڑائچ گڈز ٹرانسپورٹ کمپنی چھوٹے پارسل یا کچا مال مکس کرتی ہے؟',
    answerUr:
      'نہیں، ہم صرف پوری گاڑی (فل لوڈ) بک کرتے ہیں۔ پوری گاڑی صرف آپ کے مال کے لیے مخصوص ہوتی ہے اور مال مکس نہیں ہوتا۔',
  },
  {
    id: 'freight-rate-calculation',
    questionEn: 'What is the cost of transporting goods by truck, and how are freight rates calculated?',
    answerEn:
      'Because fuel prices and cargo needs change, there is no single fixed tariff—your dedicated truck quote depends on city-to-city distance, selected truck capacity (Shahzore, Mazda, Sample, or Bedford), motorway tolls, cargo weight, loading/unloading requirements, and return backhaul availability. We confirm an exact all-agreed rate upfront with no hidden charges.',
    questionUr: 'ٹرک کے ذریعے سامان کی ترسیل کا کرایہ کتنا ہوتا ہے اور کیسے طے ہوتا ہے؟',
    answerUr:
      'ایندھن کی قیمتوں اور سامان کی نوعیت کے باعث کوئی ایک فکس ریٹ نہیں ہوتا بلکہ مکمل گاڑی کا کرایہ شہروں کے فاصلے، گاڑی کی قسم (شہزور، مزدا، سیمپل یا بیڈفورڈ)، موٹروے ٹول ٹیکس، وزن، لوڈنگ لیبر اور واپسی لوڈ (بیک ہال) کی دستیابی کے مطابق طے کیا جاتا ہے۔ ہم روانگی سے پہلے مکمل اور شفاف کرایہ طے کرتے ہیں۔',
  },
  {
    id: 'weather-protection',
    questionEn: 'Do you protect cargo from rain and dust?',
    answerEn:
      'Yes. All our trucks carry heavy waterproof tarpaulins and strong ropes to protect your goods in all weather conditions.',
    questionUr: 'کیا بارش اور خراب موسم میں مال کی حفاظت کا انتظام ہوتا ہے؟',
    answerUr:
      'جی بالکل! ہماری تمام گاڑیوں پر مضبوط واٹر پروف ترپالیں اور مضبوط رسیاں موجود ہوتی ہیں۔ بارش اور گرد و غبار سے سامان کا مکمل تحفظ یقینی بنایا جاتا ہے۔',
  },
  {
    id: 'how-to-book',
    questionEn: 'How can I book a truck for house shifting or commercial delivery?',
    answerEn:
      'Use the Call or WhatsApp buttons in our homepage hero, the floating WhatsApp button, or our Rates & Booking page to share your route and load details for a quick quote.',
    questionUr: 'گھریلو شفٹنگ یا مال برداری کے لیے گاڑی کیسے بک کریں؟',
    answerUr:
      'آپ ہوم پیج کے ہیرو سیکشن، فلوٹنگ واٹس ایپ بٹن، یا کرایہ و بکنگ فارم کے ذریعے اپنا روٹ اور سامان بتا کر آسانی سے گاڑی بک کر سکتے ہیں۔',
  },
  {
    id: 'fleet-types',
    questionEn: 'What types of trucks are in your fleet?',
    answerEn:
      'We have Shahzore pickups (1 to 3.5 tons), Mazda 6-wheeler trucks (4 to 10 tons), Sample trucks (8 to 16 tons), and heavy Bedford haulers (15 to 28+ tons).',
    questionUr: 'آپ کے پاس کون کون سی گاڑیاں دستیاب ہیں؟',
    answerUr:
      'ہمارے پاس شہزور پک اپ (1 تا 3.5 ٹن)، مزدا 6 وہیلر (4 تا 10 ٹن)، سیمپل ٹرک (8 تا 16 ٹن) اور بڑے بیڈفورڈ ٹرکس دستیاب ہیں۔',
  },
  {
    id: 'bilty-and-weighbridge',
    questionEn: 'Do you provide bilty receipts and weighbridge slips?',
    answerEn:
      'Yes. Every shipment includes a bilty receipt with consignment details and computerized weighbridge scale slips.',
    questionUr: 'کیا بلٹی اور کانٹا پرچی دی جاتی ہے؟',
    answerUr:
      'جی ہاں، ہر مال کی روانگی پر باقاعدہ کمپیوٹرائزڈ کانٹا پرچی اور تصدیق شدہ بلٹی رسید دی جاتی ہے۔',
  },
  {
    id: 'office-and-whatsapp-hours',
    questionEn: 'What are your office hours, and can I book via WhatsApp after hours?',
    answerEn:
      'Our Samundri head office and phone dispatch operate Monday to Sunday from 9:00 AM to 6:00 PM. WhatsApp booking inquiries on 0300-5370443 are accepted 24/7, and our team confirms schedules promptly.',
    questionUr: 'آپ کے دفتر کے اوقاتِ کار کیا ہیں اور کیا واٹس ایپ پر 24/7 بکنگ انکوائری کی جا سکتی ہے؟',
    answerUr:
      'ہمارا سمندری ہیڈ آفس اور فون ڈسپیچ پیر تا اتوار صبح 9:00 بجے سے شام 6:00 بجے تک کھلا رہتا ہے۔ تاہم 0300-5370443 پر واٹس ایپ کے ذریعے بکنگ انکوائری 24/7 بھیجی جا سکتی ہے جس کا جواب بروقت دیا جاتا ہے۔',
  },
  {
    id: 'pakistan-freight-rate-factors',
    questionEn: 'How do goods transport rates in Pakistan compare across Shahzore, Mazda, Sample & Bedford trucks?',
    answerEn:
      'Choosing the right vehicle size keeps your goods transport rate in Pakistan economical. Shahzore pickups (1–3.5 tons) suit 1–2 room house shifting or shop stock; Mazda 6-wheelers (4–10 tons) handle standard commercial loads and 3–4 bed moves; Sample trucks (8–16 tons) fit bulky cartons and grain sacks; and Bedford haulers (15–28+ tons) carry heavy machinery, steel, and Karachi Port cargo—so you only pay for the capacity you actually need.',
    questionUr: 'پاکستان میں شہزور، مزدا، سیمپل اور بیڈفورڈ ٹرک کے کرائے میں کیا فرق ہوتا ہے؟',
    answerUr:
      'پاکستان میں گڈز ٹرانسپورٹ کا کرایہ گاڑی کی گنجائش کے حساب سے مناسب رہتا ہے۔ شہزور پک اپ (1 تا 3.5 ٹن) چھوٹی شفٹنگ یا دکان اسٹاک، مزدا 6 وہیلر (4 تا 10 ٹن) کمرشل مال و مکمل گھر، سیمپل ٹرک (8 تا 16 ٹن) فیکٹری کارٹن و غلہ بوریوں، اور بیڈفورڈ (15 تا 28+ ٹن) ہیوی مشینری و کراچی پورٹ لوڈ کے لیے موزوں ہے تاکہ آپ صرف ضرورت کے مطابق کرایہ ادا کریں۔',
  },
  {
    id: 'faisalabad-and-west-corridor-dispatch',
    questionEn: 'Do you cover Goods Transport in Faisalabad, Gojra, Mureed Wala, and Rajana from Samundri?',
    answerEn:
      'Yes. Dispatched directly from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, we serve textile mills and commercial hubs across Faisalabad as well as western and neighboring towns including Gojra, Mureed Wala, Rajana, Dijkot, Khiderwala, Mamun Kanjan, Kanjwani, and Tandlianwala via M-3 and M-4 motorway links.',
    questionUr: 'کیا سمندری سے فیصل آباد، گوجرہ، مریدوالا اور رجانہ کے لیے گڈز ٹرانسپورٹ دستیاب ہے؟',
    answerUr:
      'جی ہاں۔ اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 میں واقع ہمارے مرکزی دفتر سے فیصل آباد کی ملز و انڈسٹریل زون سمیت مغربی و قریبی علاقوں گوجرہ، مریدوالا، رجانہ، ڈجکوٹ، خدر والا، ماموں کانجن، کنجوانی اور تاندلیانوالہ کے لیے روزانہ مکمل گاڑیاں (FTL) روانہ ہوتی ہیں، جو M-3 اور M-4 موٹروے لنک کے ذریعے ملک بھر سے جڑی ہیں۔',
  },
  {
    id: 'return-backhaul-cost-savings',
    questionEn: 'Can return backhaul trucks lower my transport cost back to Samundri or Faisalabad?',
    answerEn:
      'Yes. Booking return backhaul capacity from Karachi Port, Lahore, Islamabad, Rawalpindi, Multan, or Peshawar back toward Samundri, Gojra, Rajana, or Faisalabad often gives more competitive freight quotes when returning fleet trucks match your loading date.',
    questionUr: 'کیا واپسی لوڈ (بیک ہال) کے ذریعے سمندری یا فیصل آباد کا کرایہ کم ہو سکتا ہے؟',
    answerUr:
      'جی ہاں۔ اگر آپ کراچی پورٹ، لاہور، اسلام آباد، راولپنڈی، ملتان یا پشاور سے واپسی پر سمندری، گوجرہ، رجانہ یا فیصل آباد کے لیے مال بک کروائیں تو واپسی گاڑی کی دستیابی کے مطابق کرایہ مزید مناسب ہو سکتا ہے۔',
  },
];

export const FLEET_FAQS: BilingualFaqItem[] = [
  {
    id: 'shahzore-vs-mazda',
    questionEn: 'Should I choose a Shahzore pickup or a Mazda 6-wheeler for my load?',
    answerEn:
      'Choose a Shahzore pickup (1–3.5 tons, 10–12 ft body) for 1–2 room house shifting, shop stock, or 15–35 grain sacks. Choose a Mazda 6-wheeler (4–10 tons, 14–18 ft body) for 3–4 bedroom moves, textile yarn and fabric, or full mandi and factory orders on inter-city routes.',
    questionUr: 'میرے مال کے لیے شہزور پک اپ بہتر ہے یا مزدا 6 وہیلر؟',
    answerUr:
      '1 سے 2 کمروں کی گھریلو شفٹنگ، دکان کے اسٹاک یا 15 تا 35 غلہ بوریوں کے لیے شہزور پک اپ (1 تا 3.5 ٹن، 10 تا 12 فٹ) موزوں ہے۔ بڑے گھر کی شفٹنگ، ٹیکسٹائل دھاگہ و کپڑا یا درمیانے کمرشل و انٹرسٹی لوڈ کے لیے مزدا 6 وہیلر (4 تا 10 ٹن، 14 تا 18 فٹ) بہترین انتخاب ہے۔',
  },
  {
    id: 'sample-vs-bedford',
    questionEn: 'When is a Sample extended truck better than a Bedford heavy hauler?',
    answerEn:
      'A Sample extended truck (8–16 tons, 18–22 ft) is ideal for high-volume bulky cargo such as factory cartons, cotton bales, poultry feed, and chemical drums. A Bedford heavy hauler (15–28+ tons, 22–28+ ft) is built for dense, heavy freight including industrial machinery, steel girders, marble slabs, cement, and Karachi Port long-hauls.',
    questionUr: 'سیمپل ٹرک کب بہتر ہوتا ہے اور بیڈفورڈ ہیوی ٹرک کب لینا چاہیے؟',
    answerUr:
      'زیادہ حجم والے سامان جیسے فیکٹری کارٹن، کاٹن بیلز، پولٹری فیڈ اور کیمیکل ڈرمز کے لیے سیمپل ٹرک (8 تا 16 ٹن، 18 تا 22 فٹ) موزوں ہے۔ بھاری اور وزنی لوڈ جیسے صنعتی مشینری، لوہا و سریا، ماربل، سیمنٹ اور کراچی پورٹ لانگ روٹس کے لیے بیڈفورڈ ہیوی ٹرک (15 تا 28+ ٹن، 22 تا 28+ فٹ) استعمال کیا جاتا ہے۔',
  },
  {
    id: 'truck-body-styles',
    questionEn: 'Are open-body, mesh-body, and covered container options available?',
    answerEn:
      'Yes. Depending on the truck tier you select, we dispatch open-body trucks for crane or forklift top loading, mesh-body trucks suited to grain and sacks, and closed container or double-tarpaulin covered options for textiles, cartons, and household furniture.',
    questionUr: 'کیا اوپن باڈی، جالی باڈی اور کلوزڈ کنٹینر گاڑیاں دستیاب ہیں؟',
    answerUr:
      'جی ہاں۔ آپ کے سامان کی نوعیت کے مطابق کرین یا فورک لفٹ لوڈنگ کے لیے اوپن باڈی، غلہ و بوریوں کے لیے جالی باڈی اور ٹیکسٹائل، کارٹن یا گھریلو سامان کے لیے کلوزڈ کنٹینر یا ڈبل واٹر پروف ترپال کور والی گاڑی فراہم کی جاتی ہے۔',
  },
  {
    id: 'axle-load-and-weighbridge',
    questionEn: 'Does every truck follow motorway axle-load limits and carry weighbridge slips?',
    answerEn:
      'Yes. Every commercial dispatch follows National Highway and motorway axle-load limits, and we provide computerized weighbridge scale slips alongside an official written bilty receipt right after loading.',
    questionUr: 'کیا تمام گاڑیاں موٹروے ایکسل لوڈ قوانین کی پابندی اور کانٹا پرچی کے ساتھ روانہ ہوتی ہیں؟',
    answerUr:
      'جی ہاں۔ تمام گاڑیاں قومی شاہراہوں اور موٹروے کے ایکسل لوڈ قوانین کے مطابق لوڈ کی جاتی ہیں اور لوڈنگ کے فوراً بعد کمپیوٹرائزڈ کانٹا پرچی اور تحریری بلٹی فراہم کی جاتی ہے۔',
  },
  {
    id: 'fleet-loading-preparation',
    questionEn: 'What details should I share to book the right truck size quickly?',
    answerEn:
      'Share your loading city, destination city, approximate cargo weight or room count, cargo type (for example grains, textile yarn, machinery, or furniture), and loading date via Call or WhatsApp on 0300-5370443 so we assign the right vehicle class immediately.',
    questionUr: 'درست سائز کا ٹرک فوری بک کروانے کے لیے کون سی تفصیل بتانی چاہیے؟',
    answerUr:
      'اپنا لوڈنگ اور منزل شہر، سامان کی قسم (اناج، ٹیکسٹائل، مشینری یا گھریلو سامان)، اندازاً وزن یا کمروں کی تعداد اور لوڈنگ کی تاریخ 0300-5370443 پر کال یا واٹس ایپ کے ذریعے شیئر کریں تاکہ فوری طور پر موزوں گاڑی مختص کی جا سکے۔',
  },
];

