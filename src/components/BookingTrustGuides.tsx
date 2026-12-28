import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  RATE_AND_LABOUR_POLICY_EN,
  RATE_AND_LABOUR_POLICY_UR,
  SERVICE_MODEL_EN,
  SERVICE_MODEL_UR,
} from '../data/companyData';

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
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const truckFitTiers = [
    {
      id: 'shahzor',
      nameEn: 'Small Pickup (Shahzor & JAC)',
      nameUr: 'چھوٹی پک اپ (Shahzor و JAC)',
      specEn: '9 ft × 5.5 ft / approx. 6 ft',
      specUr: '9 فٹ × 5.5 / تقریباً 6 فٹ',
      bestForEn: 'Quick city deliveries, 1–2 room house shifting, and shop stock.',
      bestForUr: 'تیز شہری ڈلیوری، 1–2 کمروں کی شفٹنگ اور دکان کا سامان۔',
    },
    {
      id: 'mazda-16ft',
      nameEn: 'Mazda Trucks (12–20 ft)',
      nameUr: 'مزدا ٹرکس (12 تا 20 فٹ)',
      specEn: '12, 14, 16, 18 & 20 ft · up to 12+ Ton',
      specUr: '12 تا 20 فٹ · 12+ ٹن تک',
      bestForEn: 'Standard home shifting, factory stock, tractor/egg loads (select 18 ft), and inter-city full loads.',
      bestForUr: 'گھریلو شفٹنگ، فیکٹری اسٹاک، ٹریکٹر/انڈوں کے لوڈ (مخصوص 18 فٹ) اور انٹرسٹی فل لوڈ۔',
    },
    {
      id: 'sample',
      nameEn: 'Sample Truck',
      nameUr: 'Sample Truck',
      specEn: '18 Ton',
      specUr: '18 ٹن',
      bestForEn: 'Medium-to-heavy factory cartons, grain sacks, chemical drums, and inter-city routes.',
      bestForUr: 'درمیانے سے بھاری فیکٹری مال، غلہ بوریاں، کیمیکل ڈرمز اور انٹرسٹی روٹس۔',
    },
    {
      id: 'bedford',
      nameEn: 'Bedford Truck',
      nameUr: 'Bedford Truck',
      specEn: '14–16 ft · 22 Ton',
      specUr: '14–16 فٹ · 22 ٹن',
      bestForEn: 'Heavy machinery, steel bars, construction material & Karachi Port runs (Rakat Rocket / Tralo).',
      bestForUr: 'ہیوی مشینری، سریا، تعمیراتی سامان اور کراچی پورٹ لانگ روٹس۔',
    },
  ];

  const transparencyPoints = [
    {
      titleEn: 'Confirmed Quote Before Dispatch',
      titleUr: 'روانگی سے پہلے کنفرم کرایہ',
      descEn: RATE_AND_LABOUR_POLICY_EN,
      descUr: RATE_AND_LABOUR_POLICY_UR,
    },
    {
      titleEn: 'Motorway & Highway Tolls',
      titleUr: 'موٹروے اور ہائی وے ٹول ٹیکس',
      descEn: 'All route toll charges (M-3, M-4, M-5) are agreed upfront before the truck departs.',
      descUr: 'روٹ کے تمام ٹول ٹیکس (M-3، M-4، M-5) روانگی سے پہلے طے کر دیے جاتے ہیں۔',
    },
    {
      titleEn: 'Clear Payment Terms',
      titleUr: 'ادائیگی کا شفاف طریقہ کار',
      descEn: 'Agreed advance at loading with bilty and weighbridge slip; balance settled safely upon delivery.',
      descUr: 'لوڈنگ پر بلٹی و کانٹا پرچی کے ساتھ ایڈوانس اور باقی کرایہ ڈلیوری پر ادا کیا جاتا ہے۔',
    },
    {
      titleEn: 'Dedicated Full Vehicle Only',
      titleUr: 'صرف مخصوص مکمل گاڑی',
      descEn: SERVICE_MODEL_EN,
      descUr: SERVICE_MODEL_UR,
    },
  ];

  const costDrivers = [
    {
      num: '01.',
      titleEn: 'Route Distance & Motorway Access',
      titleUr: 'روٹ کا فاصلہ اور موٹروے لنک',
      descEn:
        'Total highway kilometers via M-3 (Samundri/Rajana), M-4 (Gojra/Faisalabad), and M-5 (Multan–Sukkur) determine the base freight quote.',
      descUr:
        'شہروں کا فاصلہ اور M-3، M-4 و M-5 موٹروے روٹ بنیادی کرایہ طے کرتے ہیں۔',
    },
    {
      num: '02.',
      titleEn: 'Selected Vehicle Size',
      titleUr: 'منتخب گاڑی کی کیٹگری',
      descEn:
        'Quotes depend on the exact vehicle selected: Shahzor or JAC pickup, 12–20 ft Mazda truck, 18-Ton Sample Truck, or 22-Ton Bedford Truck.',
      descUr:
        'کرایہ منتخب گاڑی کے مطابق ہوتا ہے: Shahzor، JAC، 12–20 فٹ Mazda، 18 ٹن Sample یا 22 ٹن Bedford۔',
    },
    {
      num: '03.',
      titleEn: 'Diesel Rates & Tolls',
      titleUr: 'ڈیزل قیمت اور ٹول ٹیکس',
      descEn:
        'Because fuel prices change nationwide, our team confirms a live quote rather than using outdated flat price lists.',
      descUr:
        'ایندھن کی قیمتوں میں تبدیلی کی وجہ سے ہماری ٹیم موجودہ ریٹ کے مطابق تازہ کوٹ کنفرم کرتی ہے۔',
    },
    {
      num: '04.',
      titleEn: 'Loading / Unloading Labour',
      titleUr: 'لوڈنگ اور ان لوڈنگ لیبر',
      descEn: RATE_AND_LABOUR_POLICY_EN,
      descUr: RATE_AND_LABOUR_POLICY_UR,
    },
    {
      num: '05.',
      titleEn: 'Gate Wait & Multi-Drop Timing',
      titleUr: 'لوڈنگ و ان لوڈنگ کا وقت',
      descEn:
        'Direct point-to-point loading keeps the route direct; the final rate is confirmed after load details. Extended wait times or extra stops are discussed clearly upfront.',
      descUr:
        'ایک ہی مقام سے سیدھی لوڈنگ پر کرایہ کم رہتا ہے؛ زائد انتظار یا اضافی سٹاپ پہلے طے کیا جاتا ہے۔',
    },
    {
      num: '06.',
      titleEn: 'Backhaul / Return Load Availability',
      titleUr: 'واپسی لوڈ (بیک ہال) کی دستیابی',
      descEn:
        'Return loads from Karachi, Lahore, Islamabad, Rawalpindi, Multan, or Peshawar back to Samundri often yield better market quotes.',
      descUr:
        'کراچی، لاہور، اسلام آباد، راولپنڈی، ملتان یا پشاور سے سمندری واپسی لوڈ پر مناسب کرایہ مل سکتا ہے۔',
    },
  ];

  return (
    <section
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`py-10 sm:py-14 ${bgClass} border-b border-slate-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Load Fit Guide */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className={`text-xs font-bold uppercase tracking-wider text-amber-700 mb-1 ${fontClass}`}>
              {isUrdu ? 'گاڑی کا درست انتخاب' : 'Load Fit Guide'}
            </p>
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}>
              {isUrdu ? 'آپ کے سامان کے لیے کون سی گاڑی موزوں ہے؟' : 'Which Truck Fits Your Load?'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {truckFitTiers.map((tier) => (
              <div
                key={tier.id}
                className="bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <p className={`text-[11px] font-bold font-mono tabular-nums text-amber-700 mb-2 ${fontClass}`}>
                    {isUrdu ? tier.specUr : tier.specEn}
                  </p>
                  <h3 className={`text-base font-black text-slate-950 mb-1.5 ${fontClass}`}>
                    {isUrdu ? tier.nameUr : tier.nameEn}
                  </h3>
                  <p className={`text-xs text-slate-600 leading-relaxed ${fontClass}`}>
                    {isUrdu ? tier.bestForUr : tier.bestForEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200">
                  {onSelectVehicle ? (
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(tier.id)}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-amber-700 cursor-pointer ${fontClass}`}
                    >
                      <span>{isUrdu ? 'یہ گاڑی منتخب کریں' : 'Select this vehicle'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      to={`/booking/?vehicle=${tier.id}`}
                      state={{ vehicleId: tier.id }}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-amber-700 ${fontClass}`}
                    >
                      <span>{isUrdu ? 'کوٹ حاصل کریں' : 'Get Quote'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How Quotes Work */}
        <div
          id="truck-cost-guide"
          className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-5 mb-6 border-b border-slate-200">
            <div className="max-w-3xl">
              <p className={`text-[11px] font-bold uppercase tracking-wider text-amber-700 ${fontClass}`}>
                {isUrdu ? 'شفاف ریٹ پالیسی' : 'How Quotes Are Decided'}
              </p>
              <h2 className={`text-xl sm:text-2xl font-black text-slate-950 mt-1 ${fontClass}`}>
                {isUrdu
                  ? 'کرایہ کن عوامل کی بنیاد پر کنفرم ہوتا ہے؟'
                  : 'Six Factors That Determine Your Dedicated Truck Quote'}
              </h2>
            </div>
            <Link
              to="/faq/"
              className={`min-h-[40px] inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 whitespace-nowrap ${fontClass}`}
            >
              <span>{isUrdu ? 'عام سوالات (FAQ) دیکھیں' : 'Read full FAQs'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {costDrivers.map((item) => (
              <article
                key={item.num}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-2"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold font-mono text-amber-700 tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <h3 className={`text-sm font-bold text-slate-950 ${fontClass}`}>
                    {isUrdu ? item.titleUr : item.titleEn}
                  </h3>
                </div>
                <p className={`text-xs text-slate-600 leading-relaxed ${fontClass}`}>
                  {isUrdu ? item.descUr : item.descEn}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Booking Clarity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {transparencyPoints.map((pt, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-2"
            >
              <h3 className={`text-sm font-bold text-slate-950 ${fontClass}`}>
                {isUrdu ? pt.titleUr : pt.titleEn}
              </h3>
              <p className={`text-xs text-slate-600 leading-relaxed ${fontClass}`}>
                {isUrdu ? pt.descUr : pt.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
