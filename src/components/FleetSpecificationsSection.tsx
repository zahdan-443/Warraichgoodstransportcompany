import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  HelpCircle,
  Scale,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO, FLEET_DATA } from '../data/companyData';
import { FLEET_FAQS } from '../data/faqData';

export const FleetSpecificationsSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const dispatchChecklist = [
    {
      num: '01',
      titleEn: 'Vehicle & Tire Inspection',
      titleUr: 'گاڑی اور ٹائرز کا روانگی سے قبل معائنہ',
      descEn:
        'Each Shahzor, JAC, Mazda, Bedford, or Sample truck is checked for brakes, tires, floor planks, and highway readiness before reaching your loading gate.',
      descUr:
        'روانگی سے پہلے ہر گاڑی کے ٹائرز، بریکس، باڈی فرش اور ہائی وے فٹنس کا باقاعدہ معائنہ کیا جاتا ہے۔',
    },
    {
      num: '02',
      titleEn: 'Waterproof Tarpaulins & Ropes',
      titleUr: 'ڈبل واٹر پروف ترپال اور مضبوط رسیاں',
      descEn:
        'Heavy PVC tarpaulin covers and strong tie-down ropes shield grains, textiles, and furniture against rain and dust.',
      descUr:
        'بارش، نمی اور گرد و غبار سے تحفظ کے لیے موٹی واٹر پروف ترپال اور مضبوط رسیاں ہر ٹرک کے ساتھ ہوتی ہیں۔',
    },
    {
      num: '03',
      titleEn: 'Computerized Weighbridge Slip',
      titleUr: 'کمپیوٹرائزڈ کانٹا پرچی',
      descEn:
        'Commercial loads are weighed at loading to follow National Highway limits, with the printed scale slip shared alongside your dispatch.',
      descUr:
        'قومی شاہراہوں کے وزن قوانین کے مطابق لوڈنگ کے بعد کمپیوٹرائزڈ کانٹا پرچی جاری کی جاتی ہے۔',
    },
    {
      num: '04',
      titleEn: 'Written Bilty & Direct Driver Link',
      titleUr: 'تحریری بلٹی اور ڈرائیور کا براہِ راست نمبر',
      descEn:
        'Every dedicated full-load trip includes a numbered bilty receipt, FBR-registered NTN billing (7779394-1) on request, and the assigned driver’s mobile number.',
      descUr:
        'ہر ٹرپ میں تحریری بلٹی رسید، ضرورت پر FBR رجسٹرڈ NTN بلنگ (7779394-1) اور ڈرائیور کا ذاتی موبائل نمبر دیا جاتا ہے۔',
    },
  ];

  const fleetFaqs = FLEET_FAQS.map((item) => ({
    id: item.id,
    q: isUrdu ? item.questionUr : item.questionEn,
    a: isUrdu ? item.answerUr : item.answerEn,
  }));

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="bg-white">
      {/* 1. 9-Vehicle Comparison Table (Desktop table + Mobile stacked cards, zero horizontal scroll) */}
      <section
        id="fleet-specifications"
        className="py-12 sm:py-16 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-2 ${fontClass}`}
            >
              <Scale className="w-4 h-4 text-amber-600" />
              <span>{isUrdu ? 'تکنیکی موازنہ' : '9-Vehicle Comparison'}</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}
            >
              {isUrdu
                ? 'تمام 9 گاڑیوں کا سائز، چوڑائی، گنجائش اور دستیابی'
                : 'Compare Body Size, Width, Capacity & Availability'}
            </h2>
            <p className={`mt-2 text-sm text-slate-600 leading-relaxed ${fontClass}`}>
              {isUrdu
                ? 'اپنے مال کے سائز اور وزن کے مطابق ایک نظر میں درست گاڑی منتخب کریں۔ جہاں تفصیل درج نہیں وہاں “—” دکھایا گیا ہے۔'
                : 'Use this exact catalog comparison to pick the right dedicated vehicle before requesting a quote on WhatsApp.'}
            </p>
          </div>

          {/* Desktop Table (md and up) */}
          <div className="hidden md:block rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <table className="w-full border-collapse text-start bg-white">
              <thead>
                <tr className="bg-slate-950 text-white">
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'گاڑی' : 'Vehicle'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'باڈی سائز' : 'Body Size'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'چوڑائی' : 'Width'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'گنجائش' : 'Capacity'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'موزوں استعمال' : 'Best Use'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'دستیابی' : 'Availability'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {FLEET_DATA.map((truck, idx) => (
                  <tr
                    key={truck.id}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                  >
                    <td className="px-4 py-3.5 align-top">
                      <a
                        href={`#fleet-card-${truck.id}`}
                        className={`inline-flex items-center gap-2 font-bold text-sm text-slate-950 hover:text-amber-700 ${fontClass}`}
                      >
                        <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>{isUrdu ? truck.nameUrdu : truck.nameEnglish}</span>
                      </a>
                      <span className={`block text-[11px] text-slate-500 mt-0.5 ${fontClass}`}>
                        {isUrdu ? truck.categoryLabelUr : truck.categoryLabelEn}
                      </span>
                    </td>
                    <td className={`px-4 py-3.5 align-top text-xs sm:text-sm font-medium text-slate-900 tabular-nums ${fontClass}`}>
                      {isUrdu ? truck.bodySizeUr : truck.bodySizeEn}
                    </td>
                    <td className={`px-4 py-3.5 align-top text-xs sm:text-sm text-slate-700 tabular-nums ${fontClass}`}>
                      {isUrdu ? truck.widthUr : truck.widthEn}
                    </td>
                    <td className={`px-4 py-3.5 align-top text-xs sm:text-sm font-bold text-slate-900 tabular-nums whitespace-nowrap ${fontClass}`}>
                      {isUrdu ? truck.capacityUrdu : truck.capacity}
                    </td>
                    <td className={`px-4 py-3.5 align-top text-xs text-slate-700 leading-relaxed max-w-xs ${fontClass}`}>
                      {isUrdu ? truck.bestForLineUr : truck.bestForLineEn}
                    </td>
                    <td className={`px-4 py-3.5 align-top text-xs font-bold whitespace-nowrap ${fontClass}`}>
                      {truck.availability === 'on-requirement' ? (
                        <span className="text-slate-600">
                          {isUrdu ? 'ضرورت پر دستیاب' : 'Available on requirement'}
                        </span>
                      ) : (
                        <span className="text-emerald-700">
                          {isUrdu ? 'بنیادی گاڑی' : 'Main Offered'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (zero horizontal scrolling) */}
          <div className="md:hidden space-y-3">
            {FLEET_DATA.map((truck) => (
              <div
                key={truck.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-[11px] font-bold text-amber-700 ${fontClass}`}>
                      {isUrdu ? truck.categoryLabelUr : truck.categoryLabelEn}
                    </p>
                    <h3 className={`text-base font-black text-slate-950 ${fontClass}`}>
                      {isUrdu ? truck.nameUrdu : truck.nameEnglish}
                    </h3>
                  </div>
                  <span
                    className={`text-[11px] font-bold shrink-0 ${
                      truck.availability === 'on-requirement'
                        ? 'text-slate-600'
                        : 'text-emerald-700'
                    } ${fontClass}`}
                  >
                    {truck.availability === 'on-requirement'
                      ? isUrdu
                        ? 'ضرورت پر دستیاب'
                        : 'On requirement'
                      : isUrdu
                        ? 'بنیادی گاڑی'
                        : 'Main Offered'}
                  </span>
                </div>

                <dl className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <dt className={`text-slate-500 ${fontClass}`}>
                      {isUrdu ? 'باڈی سائز' : 'Body Size'}
                    </dt>
                    <dd className={`font-bold text-slate-900 tabular-nums mt-0.5 ${fontClass}`}>
                      {isUrdu ? truck.bodySizeUr : truck.bodySizeEn}
                    </dd>
                  </div>
                  <div>
                    <dt className={`text-slate-500 ${fontClass}`}>
                      {isUrdu ? 'چوڑائی' : 'Width'}
                    </dt>
                    <dd className={`font-semibold text-slate-800 tabular-nums mt-0.5 ${fontClass}`}>
                      {isUrdu ? truck.widthUr : truck.widthEn}
                    </dd>
                  </div>
                  <div>
                    <dt className={`text-slate-500 ${fontClass}`}>
                      {isUrdu ? 'گنجائش' : 'Capacity'}
                    </dt>
                    <dd className={`font-bold text-slate-900 tabular-nums mt-0.5 ${fontClass}`}>
                      {isUrdu ? truck.capacityUrdu : truck.capacity}
                    </dd>
                  </div>
                </dl>

                <p className={`mt-2.5 text-xs text-slate-600 leading-relaxed ${fontClass}`}>
                  {isUrdu ? truck.bestForLineUr : truck.bestForLineEn}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl bg-amber-50/70 border border-amber-200 px-5 py-4">
            <p className={`text-xs sm:text-sm text-slate-800 ${fontClass}`}>
              {isUrdu
                ? 'کرایہ لوڈ کی تفصیلات دیکھنے کے بعد ہماری ٹیم کی جانب سے کنفرم کیا جاتا ہے۔'
                : 'Rate is confirmed by our team after load details. Ready to book one of these 9 vehicles?'}
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/booking/"
                className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-bold px-4 py-2.5 text-xs transition-colors whitespace-nowrap ${fontClass}`}
              >
                <span>{isUrdu ? 'کوٹ حاصل کریں' : 'Get Quote on WhatsApp'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
              </Link>
              <Link
                to="/goods-transport-faisalabad-samundri/"
                className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-4 py-2.5 text-xs transition-colors whitespace-nowrap ${fontClass}`}
              >
                <span>{isUrdu ? 'سمندری و فیصل آباد روٹ' : 'Samundri & Faisalabad'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fleet Safety & Pre-Dispatch Checklist */}
      <section
        id="dispatch-checklist"
        className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-2 ${fontClass}`}
            >
              <ClipboardCheck className="w-4 h-4 text-blue-600" />
              <span>{isUrdu ? 'روانگی سے قبل حفاظتی معیار' : 'Pre-Dispatch Checklist'}</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}
            >
              {isUrdu
                ? 'ہر گاڑی کی روانگی سے پہلے ہمارے 4 بنیادی حفاظتی مراحل'
                : 'Four Readiness Checks Before Every Truck Leaves Samundri'}
            </h2>
            <p className={`mt-2 text-sm text-slate-600 leading-relaxed ${fontClass}`}>
              {isUrdu
                ? `اوکاڑہ - فیصل آباد روڈ نزد 466 چوک اشرف آباد، سمندری 37300 سے پروپرائٹر ${COMPANY_INFO.proprietorUrdu} کی نگرانی میں ہر سنگل پارٹی گاڑی ان مراحل سے گزر کر روانہ ہوتی ہے۔`
                : `Supervised from ${COMPANY_INFO.addressEnglish} under ${COMPANY_INFO.proprietorEnglish}, every dedicated single-party truck completes these checks prior to highway departure.`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dispatchChecklist.map((step) => (
              <article
                key={step.num}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-2.5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-2 py-0.5 tabular-nums">
                    {step.num}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                </div>
                <h3 className={`text-sm font-bold text-slate-950 ${fontClass}`}>
                  {isUrdu ? step.titleUr : step.titleEn}
                </h3>
                <p className={`text-xs text-slate-600 leading-relaxed ${fontClass}`}>
                  {isUrdu ? step.descUr : step.descEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Fleet-Specific FAQs (synced with FAQPage JSON-LD) */}
      <section
        id="fleet-faqs"
        className="py-12 sm:py-16 bg-white border-b border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <div
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-2 ${fontClass}`}
            >
              <HelpCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>{isUrdu ? 'گاڑیوں سے متعلق سوالات' : 'Fleet Selection FAQs'}</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}
            >
              {isUrdu
                ? 'صحیح ٹرک سائز اور باڈی کے انتخاب سے متعلق عام سوالات'
                : 'Common Questions About Our 9 Vehicles'}
            </h2>
          </div>

          <div className="space-y-3">
            {fleetFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl overflow-hidden border bg-white shadow-2xs transition-colors ${
                    isOpen ? 'border-amber-300' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full min-h-[52px] py-4 px-5 flex items-center justify-between gap-4 text-start hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className={`font-bold text-sm sm:text-base text-slate-900 leading-relaxed ${fontClass}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-200 flex-shrink-0 ${
                        isOpen
                          ? 'bg-amber-50 border-amber-200 text-amber-700 rotate-180'
                          : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <div
                    className={`faq-accordion ${isOpen ? 'faq-accordion-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-accordion-inner">
                      <div
                        className={`px-5 pb-4 pt-2 text-slate-700 text-sm leading-relaxed border-t border-slate-100 bg-amber-50/20 ${fontClass}`}
                      >
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
