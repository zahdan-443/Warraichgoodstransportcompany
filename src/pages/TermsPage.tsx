import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, Truck, Scale, ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const TermsPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const clauses = isUrdu
    ? [
        {
          title: '1. صرف مکمل ٹرک لوڈ (Dedicated FTL) سروس',
          body: 'وڑائچ گڈز ٹرانسپورٹ کمپنی صرف مکمل گاڑی (Full Truckload) بک کرتی ہے۔ پوری گاڑی ایک ہی گاہک یا کمپنی کے لیے مختص ہوتی ہے۔ ہم کھلے پارسل، پرچون بلٹیاں یا دو مختلف گاہکوں کا مال ایک گاڑی میں مکس نہیں کرتے۔',
        },
        {
          title: '2. تحریری بلٹی اور کمپیوٹرائزڈ کانٹا پرچی',
          body: 'ہر بکنگ پر باقاعدہ تحریری بلٹی (FBR NTN: 7779394-1) جاری کی جاتی ہے جس پر گاڑی نمبر، روانگی و منزل اور مال کی تفصیل درج ہوتی ہے۔ کمرشل و زرعی لوڈنگ کے بعد سرکاری کمپیوٹرائزڈ کانٹا پرچی اور این ایچ اے (NHA) ایکسل لوڈ قوانین کی پابندی لازمی ہے۔',
        },
        {
          title: '3. واٹر پروف ترپال اور لوڈنگ کی ذمہ داری',
          body: 'ہماری تمام اوپن و جالی باڈی گاڑیاں ڈبل واٹر پروف ترپال اور مضبوط رسیوں سے لیس ہوتی ہیں۔ تاہم خطرناک، غیر قانونی، آتش گیر یا حکومتی پابندی والا سامان لوڈ کرنے کی اجازت نہیں ہے اور مال کی صحیح تفصیل فراہم کرنا بھیجنے والے (Consignor) کی ذمہ داری ہے۔',
        },
        {
          title: '4. کرایہ، ٹیکس انوائس اور ادائیگی کی شرائط',
          body: 'گاڑی روانہ ہونے سے قبل طے شدہ کرایہ، لیبر/کانٹا اور راستے کی تفصیل واضح طور پر طے کی جاتی ہے۔ کارپوریٹ کلائنٹس کے لیے FBR NTN کے ساتھ باقاعدہ انوائسنگ اور بینک ٹرانسفر/کیش کی سہولت دستیاب ہے۔ ڈیمانڈ پر غیر ضروری ہولڈنگ/ڈیٹینشن چارجز طے شدہ وقت کے بعد لاگو ہو سکتے ہیں۔',
        },
        {
          title: '5. سفر کے اوقات اور ناگہانی حالات',
          body: 'موٹروے و ہائی وے سفر کے اوقات تخمینی ہوتے ہیں۔ شدید دھند، بارش، موٹروے بندش، ٹریفک پابندی یا مکینیکل خرابی جیسی ناگہانی صورتحال میں کمپنی ڈرائیور کے ذریعے گاہک کو بروقت آگاہ رکھنے کی پابند ہے، تاہم قدرتی تاخیر پر جرمانہ عائد نہیں کیا جائے گا۔',
        },
        {
          title: '6. قانونی دائرہ اختیار',
          body: 'کسی بھی کمرشل تنازعے یا بلٹی کلیم کی صورت میں معاملہ باہمی مشاورت سے حل کیا جائے گا، بصورتِ دیگر سمندری / ضلع فیصل آباد کی متعلقہ عدالتوں کا دائرہ اختیار لاگو ہوگا۔',
        },
      ]
    : [
        {
          title: '1. Dedicated Full-Truckload (FTL) Policy',
          body: 'Warraich Goods Transport Company books whole dedicated trucks exclusively for a single shipper per trip (Shahzor, JAC, Mazda, Sample, and Bedford). We do not accept mixed loose parcels or shared LTL packages.',
        },
        {
          title: '2. Official Written Bilty & Weighbridge Slips',
          body: 'Every dispatched trip receives an official written bilty receipt (FBR NTN: 7779394-1) recording vehicle registration, route, and consignment details. Commercial loads undergo computerized weighbridge verification in compliance with National Highway & Motorway Authority (NHA) axle-load rules.',
        },
        {
          title: '3. Weather Protection & Prohibited Goods',
          body: 'All open-body trucks carry heavy-duty waterproof PVC tarpaulins and lashing ropes. The consignor is responsible for accurate cargo declaration, safe packaging of fragile goods, and ensuring no contraband, hazardous, or legally restricted materials are loaded.',
        },
        {
          title: '4. Freight Quotes, Tax Invoices & Payment Terms',
          body: 'Freight charges are agreed transparently prior to vehicle dispatch based on route distance, truck capacity, and cargo category. Official FBR NTN invoices are issued for corporate B2B clients via cash or bank transfer. Excess loading/unloading waiting beyond agreed hours may incur standard detention charges.',
        },
        {
          title: '5. Transit Estimates & Force Majeure',
          body: 'Transit durations shown on our website (such as M-3, M-4, and M-5 corridors) are standard estimates. Delays caused by motorway fog closures, severe weather, road blockades, or highway enforcement inspections are communicated directly via driver contact and do not constitute breach of contract.',
        },
        {
          title: '6. Governing Law & Jurisdiction',
          body: 'All transport contracts, bilty receipts, and freight settlements are governed by the laws of Pakistan under the jurisdiction of courts in Samundri / District Faisalabad, Punjab.',
        },
      ];

  return (
    <div className="bg-slate-50">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Terms & Conditions', labelUr: 'شرائط و ضوابط' },
        ]}
      />
      <section data-reveal="fade-up"
        dir={isUrdu ? 'rtl' : 'ltr'}
        className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-900 border-b border-slate-200"
      >
      <div data-reveal="fade-up" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className={`inline-flex items-center gap-2 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-lg text-xs font-bold mb-3 ${fontClass}`}>
            <FileCheck2 className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
            <span>{isUrdu ? 'تجارتی شرائط و ضوابط' : 'Commercial Freight Terms & Conditions'}</span>
          </div>

          <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight ${fontClass}`}>
            {isUrdu ? 'شرائط و ضوابط — وڑائچ گڈز ٹرانسپورٹ کمپنی' : 'Terms & Conditions — Warraich Goods Transport Company'}
          </h1>

          <p className={`mt-3 text-sm sm:text-base text-slate-600 leading-relaxed ${fontClass}`}>
            {isUrdu
              ? `آخری اپڈیٹ: دسمبر 2026 · رجسٹرڈ دفتر: ${COMPANY_INFO.addressUrdu} · FBR NTN: ${COMPANY_INFO.ntn}`
              : `Effective Date: December 2026 · Head Office: ${COMPANY_INFO.addressEnglish} · FBR NTN: ${COMPANY_INFO.ntn}`}
          </p>

          <div className="mt-5 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <Link
              to="/booking/"
              className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${fontClass}`}
            >
              <Truck className="w-4 h-4 flex-shrink-0" />
              <span>{isUrdu ? 'کرایہ و بکنگ فارم' : 'Rates & Truck Booking'}</span>
            </Link>

            <Link
              to="/privacy-policy/"
              className={`inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 ${fontClass}`}
            >
              <Lock className="w-4 h-4 text-slate-700 flex-shrink-0" />
              <span>{isUrdu ? 'پرائیویسی پالیسی' : 'Privacy Policy'}</span>
            </Link>
          </div>
        </header>

        <div className="space-y-4">
          {clauses.map((clause, idx) => (
            <article
              key={idx}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-2"
            >
              <h2 className={`text-base sm:text-lg font-bold text-slate-900 ${fontClass}`}>
                {clause.title}
              </h2>
              <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${fontClass}`}>
                {clause.body}
              </p>
            </article>
          ))}
        </div>

        <aside className="bg-slate-900 text-slate-100 rounded-2xl p-6 sm:p-7 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Scale className="w-4 h-4 flex-shrink-0" />
              <span className={fontClass}>
                {isUrdu ? 'آفیشل بلٹی کی تصدیق درکار ہے؟' : 'Need to verify an official bilty slip?'}
              </span>
            </div>
            <p className={`text-xs text-slate-200 ${fontClass}`}>
              {isUrdu
                ? 'بلٹی نمبر درج کریں یا 0300-5370443 پر براہِ راست رابطہ کریں۔'
                : 'Check your bilty record online or call Samundri dispatch on 0300-5370443.'}
            </p>
          </div>

          <Link
            to="/verify/"
            className={`inline-flex items-center gap-2 bg-white hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${fontClass}`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
            <span>{isUrdu ? 'بلٹی تصدیق کریں' : 'Verify Bilty'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </aside>
      </div>
      </section>
    </div>
  );
};
