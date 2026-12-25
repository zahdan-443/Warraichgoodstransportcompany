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

interface TruckMatrixMeta {
  id: string;
  bodyStyleEn: string;
  bodyStyleUr: string;
  loadingAccessEn: string;
  loadingAccessUr: string;
  idealDistanceEn: string;
  idealDistanceUr: string;
  bestCargoEn: string;
  bestCargoUr: string;
}

const TRUCK_MATRIX_DETAILS: Record<string, TruckMatrixMeta> = {
  shehzore: {
    id: 'shehzore',
    bodyStyleEn: 'Open or Mesh Body + Tarpaulin',
    bodyStyleUr: 'اوپن یا جالی باڈی + واٹر پروف ترپال',
    loadingAccessEn: 'Manual / Street & Narrow Gate Access',
    loadingAccessUr: 'گلی محلے اور چھوٹی دکان/گھر تک رسائی',
    idealDistanceEn: 'Local Samundri, District Faisalabad & Punjab',
    idealDistanceUr: 'لوکل سمندری، ضلع فیصل آباد اور پنجاب روٹس',
    bestCargoEn: '1–2 room house moves, shop stock, 15–35 grain sacks',
    bestCargoUr: '1–2 کمروں کا سامان، دکان اسٹاک، 15 تا 35 بوریاں',
  },
  mazda: {
    id: 'mazda',
    bodyStyleEn: 'Open, Mesh, or Closed Container',
    bodyStyleUr: 'اوپن، جالی باڈی یا کلوزڈ کنٹینر',
    loadingAccessEn: 'Manual, Forklift & Mandi Platform',
    loadingAccessUr: 'مینول، فورک لفٹ اور غلہ منڈی لوڈنگ',
    idealDistanceEn: 'Regional & Inter-Provincial Highway Runs',
    idealDistanceUr: 'علاقائی اور بین الصوبائی شاہراہیں',
    bestCargoEn: '3–4 bed shifting, yarn & fabric, 40–100 sacks',
    bestCargoUr: 'مکمل گھر شفٹنگ، ٹیکسٹائل دھاگہ و کپڑا، 40 تا 100 بوریاں',
  },
  sample: {
    id: 'sample',
    bodyStyleEn: 'Extended Chassis High-Volume Body',
    bodyStyleUr: 'ایکسٹینڈڈ چیسز ہائی والیم باڈی',
    loadingAccessEn: 'Forklift, Warehouse Dock & Side/Rear',
    loadingAccessUr: 'فورک لفٹ، گودام ڈاک اور بڑی لوڈنگ',
    idealDistanceEn: 'Inter-City Industrial & Long-Distance FTL',
    idealDistanceUr: 'انٹرسٹی فیکٹری سپلائی اور طویل روٹس',
    bestCargoEn: 'Factory cartons, cotton bales, feed & chemical drums',
    bestCargoUr: 'فیکٹری کارٹن، کاٹن بیلز، پولٹری فیڈ اور ڈرمز',
  },
  bedford: {
    id: 'bedford',
    bodyStyleEn: 'Heavy-Duty Reinforced Frame (10-Wheeler)',
    bodyStyleUr: 'ہیوی ڈیوٹی مضبوط فریم (10 وہیلر)',
    loadingAccessEn: 'Crane, Forklift & Heavy Site Offloading',
    loadingAccessUr: 'کرین، فورک لفٹ اور پراجیکٹ سائیٹ ان لوڈنگ',
    idealDistanceEn: 'Nationwide Long-Haul & Karachi Port Corridors',
    idealDistanceUr: 'ملک گیر لانگ ہال اور کراچی پورٹ روٹس',
    bestCargoEn: 'Plant machinery, steel girders, marble & cement',
    bestCargoUr: 'ہیوی مشینری، لوہا و سریا، ماربل اور سیمنٹ',
  },
};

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
        'Each Shahzore, Mazda, Sample, or Bedford is checked for brakes, tires, floor planks, and highway readiness before reaching your loading gate.',
      descUr:
        'روانگی سے پہلے ہر گاڑی کے ٹائرز، بریکس، باڈی فرش اور ہائی وے فٹنس کا باقاعدہ معائنہ کیا جاتا ہے۔',
    },
    {
      num: '02',
      titleEn: 'Waterproof Tarpaulins & Ropes',
      titleUr: 'ڈبل واٹر پروف ترپال اور مضبوط رسیاں',
      descEn:
        'Heavy PVC tarpaulin covers and strong tie-down ropes or ratchet straps shield grains, textiles, and furniture against rain and dust.',
      descUr:
        'بارش، نمی اور گرد و غبار سے تحفظ کے لیے موٹی واٹر پروف ترپال اور مضبوط رسیاں ہر ٹرک کے ساتھ ہوتی ہیں۔',
    },
    {
      num: '03',
      titleEn: 'Computerized Weighbridge & Axle Check',
      titleUr: 'کمپیوٹرائزڈ کانٹا پرچی اور ایکسل لوڈ چیک',
      descEn:
        'Loads are weighed immediately at loading to follow National Highway axle limits, with the printed scale slip shared alongside your dispatch.',
      descUr:
        'قومی شاہراہوں کے ایکسل لوڈ قوانین کے مطابق لوڈنگ کے فوراً بعد کمپیوٹرائزڈ وزن کی پرچی جاری کی جاتی ہے۔',
    },
    {
      num: '04',
      titleEn: 'Written Bilty & Direct Driver Link',
      titleUr: 'تحریری بلٹی اور ڈرائیور کا براہِ راست نمبر',
      descEn:
        'Every single-party FTL trip includes a numbered bilty receipt, FBR-registered NTN billing (7779394-1) on request, and the assigned driver’s mobile number.',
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
      {/* 1. Side-by-Side Commercial Truck Comparison Matrix */}
      <section
        id="fleet-specifications"
        className="py-12 sm:py-16 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-2 ${fontClass}`}>
              <Scale className="w-4 h-4 text-amber-600" />
              <span>{isUrdu ? 'تکنیکی موازنہ' : 'Truck Size & Body Comparison'}</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}>
              {isUrdu
                ? 'شہزور، مزدا، سیمپل اور بیڈفورڈ کا تفصیلی موازنہ'
                : 'Compare Payload, Body Size & Loading Access'}
            </h2>
            <p className={`mt-2 text-sm text-slate-600 leading-relaxed ${fontClass}`}>
              {isUrdu
                ? 'اپنے مال کے وزن، حجم اور لوڈنگ مقام کے مطابق ایک نظر میں درست گاڑی منتخب کریں۔'
                : 'Use this side-by-side specification guide to pick the right dedicated vehicle class before requesting a freight quote.'}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full min-w-[760px] border-collapse text-start bg-white">
              <thead>
                <tr className="bg-slate-950 text-white">
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'گاڑی کی قسم' : 'Truck Class'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'وزن گنجائش' : 'Payload Capacity'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'باڈی سائز' : 'Body Dimensions'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'باڈی اور ترپال' : 'Body & Weather Cover'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'لوڈنگ سہولت' : 'Loading Access'}
                  </th>
                  <th className={`px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-start ${fontClass}`}>
                    {isUrdu ? 'موزوں سامان و روٹ' : 'Best Cargo & Routes'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {FLEET_DATA.map((truck, idx) => {
                  const meta = TRUCK_MATRIX_DETAILS[truck.id];
                  return (
                    <tr
                      key={truck.id}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                    >
                      <td className="px-4 py-4 align-top">
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                          <span className={`font-bold text-sm text-slate-950 ${fontClass}`}>
                            {isUrdu ? truck.nameUrdu : truck.nameEnglish}
                          </span>
                        </div>
                        <span className={`block text-[11px] text-slate-500 mt-1 ${fontClass}`}>
                          {isUrdu ? meta.idealDistanceUr : meta.idealDistanceEn}
                        </span>
                      </td>
                      <td className={`px-4 py-4 align-top text-xs sm:text-sm font-bold text-slate-900 tabular-nums whitespace-nowrap ${fontClass}`}>
                        {isUrdu ? truck.capacityUrdu : truck.capacity}
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-slate-700 font-urdu">
                        {truck.dimensions}
                      </td>
                      <td className={`px-4 py-4 align-top text-xs text-slate-700 ${fontClass}`}>
                        {isUrdu ? meta.bodyStyleUr : meta.bodyStyleEn}
                      </td>
                      <td className={`px-4 py-4 align-top text-xs text-slate-700 ${fontClass}`}>
                        {isUrdu ? meta.loadingAccessUr : meta.loadingAccessEn}
                      </td>
                      <td className={`px-4 py-4 align-top text-xs text-slate-700 leading-relaxed ${fontClass}`}>
                        {isUrdu ? meta.bestCargoUr : meta.bestCargoEn}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl bg-amber-50/70 border border-amber-200 px-5 py-4">
            <p className={`text-xs sm:text-sm text-slate-800 ${fontClass}`}>
              {isUrdu
                ? 'کرایہ کن عوامل (ڈیزل، فاصلہ، ٹول ٹیکس اور بیک ہال) پر طے ہوتا ہے؟ مکمل گائیڈ اور فوری کوٹیشن بکنگ صفحے پر دیکھیں۔'
                : 'Looking for how truck rates are calculated from Samundri & Faisalabad or ready to book your vehicle?'}
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/booking/#truck-cost-guide"
                className={`inline-flex items-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white font-bold px-4 py-2.5 text-xs transition-colors whitespace-nowrap ${fontClass}`}
              >
                <span>{isUrdu ? 'کرایہ گائیڈ اور بکنگ' : 'Rate Guide & Booking'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
              </Link>
              <Link
                to="/goods-transport-faisalabad-samundri/"
                className={`inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-4 py-2.5 text-xs transition-colors whitespace-nowrap ${fontClass}`}
              >
                <span>{isUrdu ? 'فیصل آباد و سمندری روٹ' : 'Faisalabad Dispatch'}</span>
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
            <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-2 ${fontClass}`}>
              <ClipboardCheck className="w-4 h-4 text-blue-600" />
              <span>{isUrdu ? 'روانگی سے قبل حفاظتی معیار' : 'Pre-Dispatch Checklist'}</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}>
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
            <div className={`inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 mb-3 ${fontClass}`}>
              <HelpCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>{isUrdu ? 'گاڑیوں سے متعلق سوالات' : 'Fleet Selection FAQs'}</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-950 tracking-tight ${fontClass}`}>
              {isUrdu
                ? 'صحیح ٹرک سائز اور باڈی کے انتخاب سے متعلق عام سوالات'
                : 'Common Questions About Our Trucks & Body Options'}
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
                    className="w-full py-4 px-5 flex items-center justify-between gap-4 text-start hover:bg-slate-50 transition-colors cursor-pointer"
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
                      <div className={`px-5 pb-4 pt-2 text-slate-700 text-sm leading-relaxed border-t border-slate-100 bg-amber-50/20 ${fontClass}`}>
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
