import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CountUp, TiltCard } from './MotionPrimitives';

interface BookingTrustGuidesProps {
  onSelectVehicle?: (vehicleId: string) => void;
  bgClass?: string;
}

export const BookingTrustGuides: React.FC<BookingTrustGuidesProps> = ({
  onSelectVehicle,
  bgClass = 'bg-white',
}) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const truckFitTiers = [
    {
      id: 'shehzore',
      nameEn: 'Shahzore Pickup',
      nameUr: 'شہزور پک اپ',
      specEn: '1 – 3.5 Tons • 10–12 ft',
      specUr: '1 تا 3.5 ٹن • 10 تا 12 فٹ',
      bestForEn: '1–2 room house shifting, shop stock, or 15–35 grain/seed sacks.',
      bestForUr: '1 سے 2 کمروں کا گھریلو سامان، دکان اسٹاک یا 15 تا 35 زرعی بوریاں۔',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      id: 'mazda',
      nameEn: 'Mazda 6-Wheeler',
      nameUr: 'مزدا 6 وہیلر',
      specEn: '4 – 10 Tons • 14–18 ft',
      specUr: '4 تا 10 ٹن • 14 تا 18 فٹ',
      bestForEn: '3–4 bed house shifting, 40–100 grain/sugar bags, yarn & fabric.',
      bestForUr: 'مکمل گھر شفٹنگ، 40 تا 100 چینی/غلہ بوریاں یا ٹیکسٹائل دھاگہ و کپڑا۔',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 'sample',
      nameEn: 'Sample Extended',
      nameUr: 'سیمپل ٹرک',
      specEn: '8 – 16 Tons • 18–22 ft',
      specUr: '8 تا 16 ٹن • 18 تا 22 فٹ',
      bestForEn: 'High-volume factory cartons, poultry feed, cotton bales & chemical drums.',
      bestForUr: 'زیادہ والیم والے کارٹن، پولٹری فیڈ، کاٹن بیلز اور فیکٹری خام مال۔',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    {
      id: 'bedford',
      nameEn: 'Bedford Heavy',
      nameUr: 'بیڈفورڈ ہیوی ٹرک',
      specEn: '15 – 28+ Tons • 22–28+ ft',
      specUr: '15 تا 28+ ٹن • 22 تا 28+ فٹ',
      bestForEn: 'Heavy plant machinery, steel girders, cement & Karachi Port long-hauls.',
      bestForUr: 'ہیوی مشینری، لوہا و اسٹیل، سیمنٹ اور کراچی پورٹ کے طویل روٹس۔',
      badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    },
  ];

  const transparencyPoints = [
    {
      titleEn: 'Motorway & Highway Toll Tax',
      titleUr: 'موٹروے و ہائی وے ٹول ٹیکس',
      descEn: 'All route toll charges (M-3, M-4, M-5) are agreed upfront before dispatch with no surprise charges.',
      descUr: 'روٹ کے تمام ٹول ٹیکس (M-3، M-4، M-5) روانگی سے پہلے طے کیے جاتے ہیں، کوئی پوشیدہ چارجز نہیں۔',
    },
    {
      titleEn: 'Loading Labor & Packing Options',
      titleUr: 'لوڈنگ لیبر اور پیکنگ سہولت',
      descEn: 'Standard quotes cover dedicated truck transport; loading/unloading labor and packing wraps can be arranged on request.',
      descUr: 'بنیادی کرایہ صرف مکمل گاڑی کا ہوتا ہے؛ ضرورت پڑنے پر لوڈنگ/ان لوڈنگ لیبر اور پیکنگ کا انتظام الگ ہو سکتا ہے۔',
    },
    {
      titleEn: 'Clear Advance & Balance Payment',
      titleUr: 'ادائیگی کا شفاف طریقہ کار',
      descEn: 'Agreed advance upon loading with computer scale slip, and remaining balance settled safely upon unloading.',
      descUr: 'لوڈنگ اور کانٹا پرچی کے وقت طے شدہ ایڈوانس اور باقی کرایہ منزل پر سامان پہنچنے کے بعد ادا کیا جاتا ہے۔',
    },
    {
      titleEn: '100% Dedicated Single-Party Load',
      titleUr: 'صرف سنگل پارٹی فل لوڈ پالیسی',
      descEn: 'You never share space with another customer. Heavy tarpaulins, official bilty, and direct driver contact included.',
      descUr: 'گاڑی میں کسی دوسرے کا مال نہیں رکھا جاتا۔ مضبوط ترپال، آفیشل بلٹی اور ڈرائیور کا نمبر ساتھ ملتا ہے۔',
    },
  ];

  const costDrivers = [
    {
      num: '01.',
      titleEn: 'Route Distance & Motorway Access',
      titleUr: 'روٹ کا فاصلہ اور موٹروے لنک',
      descEn:
        'Total highway kilometers and direct access via M-3 (Samundri/Rajana), M-4 (Gojra/Faisalabad), and M-5 (Multan–Sukkur) corridors form the base of your dedicated truck quote.',
      descUr:
        'شہروں کے درمیانی کلومیٹر اور M-3 (سمندری/رجانہ)، M-4 (گوجرہ/فیصل آباد) اور M-5 (ملتان تا سکھر) موٹروے روٹ کرائے کی بنیادی بنیاد طے کرتے ہیں۔',
    },
    {
      num: '02.',
      titleEn: 'Dedicated Truck Tier & Tonnage',
      titleUr: 'مطلوبہ گاڑی کی کلاس اور گنجائش',
      descEn:
        'Goods transport rates in Pakistan scale by vehicle size—from 1–3.5 ton Shahzore pickups to 4–10 ton Mazda, 8–16 ton Sample, and 15–28+ ton Bedford trucks—so you never pay for unused capacity.',
      descUr:
        'پاکستان میں گڈز ٹرانسپورٹ کا کرایہ گاڑی کے سائز کے مطابق ہوتا ہے—1 تا 3.5 ٹن شہزور سے لے کر مزدا، سیمپل اور 28 ٹن بیڈفورڈ تک، تاکہ آپ صرف اپنی ضرورت کا کرایہ ادا کریں۔',
    },
    {
      num: '03.',
      titleEn: 'Live Diesel & Highway Tolls',
      titleUr: 'ڈیزل ریٹ اور موٹروے ٹول ٹیکس',
      descEn:
        'Because diesel rates fluctuate nationwide, we quote live fuel-aligned pricing rather than outdated fixed tariffs, with motorway and highway tolls agreed upfront.',
      descUr:
        'ملکی ڈیزل قیمتوں میں تبدیلی کی وجہ سے فکس پرانی فہرست کے بجائے موجودہ ایندھن اور روٹ ٹول ٹیکس کے مطابق تازہ و مناسب کرایہ طے کیا جاتا ہے۔',
    },
    {
      num: '04.',
      titleEn: 'Cargo Handling, Labor & Tarpaulin',
      titleUr: 'لوڈنگ لیبر، پیکنگ اور ترپال تحفظ',
      descEn:
        'Every full truckload includes waterproof tarpaulins, ropes, and official bilty. Optional factory or household loading labor and fragile-item wrapping are quoted separately only if requested.',
      descUr:
        'ہر فل ٹرک میں ڈبل واٹر پروف ترپال اور آفیشل بلٹی شامل ہوتی ہے؛ اگر اضافی لوڈنگ لیبر یا گھریلو پیکنگ درکار ہو تو اس کا ذکر پہلے کر دیا جاتا ہے۔',
    },
    {
      num: '05.',
      titleEn: 'Pickup Gate Wait & Multi-Drop Timing',
      titleUr: 'لوڈنگ و ان لوڈنگ کا وقت',
      descEn:
        'Direct point-to-point factory, mandi, or home loading keeps rates lowest. Extended warehouse detention or multiple unloading stops are factored transparently before dispatch.',
      descUr:
        'منڈی، فیکٹری یا گھر سے ایک ہی پوائنٹ پر بروقت لوڈنگ سے کرایہ کم رہتا ہے؛ زائد انتظار یا دو مقامات پر ان لوڈنگ کی تفصیل روانگی سے پہلے طے ہوتی ہے۔',
    },
    {
      num: '06.',
      titleEn: 'Faisalabad, West Corridor & Backhaul Availability',
      titleUr: 'فیصل آباد، مغربی روٹ اور واپسی لوڈ (بیک ہال)',
      descEn:
        'Daily trucks along Samundri 466 Chowk, Faisalabad textile mills, Gojra, Mureed Wala, and Rajana—plus return backhauls from Karachi, Lahore & Islamabad—often unlock more economical rates.',
      descUr:
        'سمندری 466 چوک، فیصل آباد ملز، گوجرہ، مریدوالا اور رجانہ کی روزانہ گاڑیوں اور کراچی/لاہور/اسلام آباد سے واپسی لوڈ پر کرایہ مزید مناسب مل سکتا ہے۔',
    },
  ];

  return (
    <section
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`py-10 sm:py-14 ${bgClass} border-b border-slate-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* 1. Which Truck Fits Your Load? */}
        <div>
          <div data-reveal="" className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-amber-600 block mb-1">
              {isUrdu ? 'گاڑی کا درست انتخاب' : 'Load Fit Guide'}
            </span>
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu ? 'آپ کے سامان کے لیے کون سی گاڑی موزوں ہے؟' : 'Which Truck Fits Your Load?'}
            </h2>
            <p className={`mt-1.5 text-xs sm:text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu
                ? 'وزن اور سامان کی نوعیت کے مطابق درست گاڑی منتخب کر کے فوری کرایہ معلوم کریں۔'
                : 'Match your house size or commercial cargo weight to the right dedicated vehicle.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {truckFitTiers.map((tier, idx) => (
              <TiltCard
                key={tier.id}
                data-reveal=""
                data-reveal-variant="zoom-in"
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl p-5 flex flex-col justify-between shadow-2xs card-interactive group"
              >
                <div>
                  <div className="mb-3">
                    <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md border font-mono tabular-nums ${tier.badgeClass}`}>
                      {isUrdu ? tier.specUr : tier.specEn}
                    </span>
                  </div>
                  <h3 className={`text-base font-black text-slate-950 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? tier.nameUr : tier.nameEn}
                  </h3>
                  <p className={`text-xs text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? tier.bestForUr : tier.bestForEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  {onSelectVehicle ? (
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(tier.id)}
                      className={`btn-animated inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-amber-600 cursor-pointer transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    >
                      <span>{isUrdu ? 'یہ گاڑی منتخب کریں ←' : 'Select this truck →'}</span>
                    </button>
                  ) : (
                    <Link
                      to="/booking/"
                      state={{ vehicleId: tier.id }}
                      className={`btn-animated inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-amber-600 transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    >
                      <span>{isUrdu ? 'کرایہ معلوم کریں' : 'Check rate'}</span>
                      <ArrowRight className={`btn-arrow-icon w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                    </Link>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* 2. Truck Transport Cost Guide in Pakistan (No Fixed Prices) */}
        <div
          id="truck-cost-guide"
          data-reveal=""
          className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-5 mb-6 border-b border-slate-200 ${isUrdu ? 'text-right' : 'text-left'}`}>
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-700">
                {isUrdu ? 'پاکستان ٹرک فریٹ گائیڈ · شفاف پالیسی' : 'Pakistan Freight Rate Guide · Live Market Quotes'}
              </p>
              <h2 className={`text-xl sm:text-2xl font-black text-slate-950 tracking-tight mt-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu
                  ? 'ٹرک کے ذریعے سامان کی ترسیل کا کرایہ کتنا ہوتا ہے؟'
                  : 'What Is the Cost of Transporting Goods by Truck in Pakistan?'}
              </h2>
              <p className={`mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu
                  ? 'ہم فرضی فکس ریٹ لسٹ کے بجائے موجودہ ڈیزل قیمت، گاڑی کے سائز اور روٹ کے مطابق اصل اور مناسب کرایہ بتاتے ہیں۔ پاکستان میں گڈز ٹرانسپورٹ کا کرایہ ان 6 عوامل پر منحصر ہوتا ہے:'
                  : 'Rather than publishing outdated flat price tables, every full truckload quote reflects live market factors so you pay a fair rate with zero hidden fees. Six variables determine your goods transport rate in Pakistan:'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/goods-transport-faisalabad-samundri/"
                className={`text-xs font-bold text-amber-700 hover:text-amber-600 whitespace-nowrap ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                {isUrdu ? 'فیصل آباد و سمندری کوریڈور ←' : 'Faisalabad & Samundri Dispatch →'}
              </Link>
              <Link
                to="/faq/"
                className={`text-xs font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                {isUrdu ? 'کرایہ و بلٹی سوالات ←' : 'Cost & Bilty FAQs →'}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {costDrivers.map((item, idx) => (
              <article
                key={item.num}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 55}ms` } as React.CSSProperties}
                className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-2"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold font-mono text-amber-700 tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <h3 className={`text-sm font-bold text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? item.titleUr : item.titleEn}
                  </h3>
                </div>
                <p className={`text-xs text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? item.descUr : item.descEn}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Rate, Toll & Labor Transparency */}
        <div
          data-reveal=""
          className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-2xs"
        >
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200 ${isUrdu ? 'text-right' : 'text-left'}`}>
            <div>
              <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-600 block">
                {isUrdu ? 'شفاف پالیسی' : 'Transparent Booking Terms'}
              </span>
              <h3 className={`text-lg sm:text-xl font-black text-slate-950 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu ? 'کرایہ، ٹول ٹیکس، لیبر اور ادائیگی کی مکمل وضاحت' : 'Rate, Toll Tax, Labor & Payment Clarity'}
              </h3>
            </div>
            <Link
              to="/faq/"
              className={`text-xs font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap ${isUrdu ? 'font-urdu' : 'font-sans'}`}
            >
              {isUrdu ? 'مزید سوالات (FAQ) دیکھیں ←' : 'Read full FAQs →'}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {transparencyPoints.map((pt, idx) => (
              <div
                key={idx}
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="bg-white border border-slate-200/90 rounded-xl p-4 flex flex-col gap-2 card-interactive"
              >
                <h4 className={`text-xs sm:text-sm font-bold text-slate-900 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {idx === 3 && !isUrdu ? (
                      <>
                        <CountUp end={100} start={75} suffix="%" /> Dedicated Single-Party Load
                      </>
                    ) : (
                      isUrdu ? pt.titleUr : pt.titleEn
                    )}
                  </h4>
                  <p className={`text-xs text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? pt.descUr : pt.descEn}
                  </p>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
