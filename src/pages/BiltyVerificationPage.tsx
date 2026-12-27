import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  Lock,
  PhoneCall,
  Mail,
  MapPin,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BiltyTrackingSection } from '../components/BiltyTrackingSection';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

const VERIFY_FIELDS = [
  {
    en: 'Bilty Reference Number',
    ur: 'بلٹی ریفرنس نمبر',
    descEn: 'Unique reference printed at the top of your official receipt or embedded in the QR code.',
    descUr: 'رسید کے اوپر پرنٹ یا QR کوڈ میں شامل منفرد بلٹی ریفرنس نمبر۔',
  },
  {
    en: 'Booking Date & Status',
    ur: 'تاریخِ بکنگ اور اسٹیٹس',
    descEn: 'Confirms when the full truckload dispatch was registered and its current recorded status.',
    descUr: 'ظاہر کرتا ہے کہ گاڑی کب بک ہوئی اور اس کا موجودہ ریکارڈ شدہ اسٹیٹس کیا ہے۔',
  },
  {
    en: 'Vehicle Registration Number',
    ur: 'گاڑی نمبر',
    descEn: 'Lets you match the arriving Shahzor, Mazda, Sample, or Bedford truck against your receipt.',
    descUr: 'آمد پر شہزور، مزدا، سیمپل یا بیڈفورڈ گاڑی کے نمبر کو بلٹی سے میچ کرنے کی سہولت۔',
  },
  {
    en: 'Origin & Destination Cities',
    ur: 'روانگی اور منزل شہر',
    descEn: 'Displays the recorded pickup city and unloading destination for your dedicated FTL trip.',
    descUr: 'آپ کی مخصوص فل ٹرک لوڈ کھیپ کا روانگی اور منزل شہر دکھاتا ہے۔',
  },
  {
    en: 'Goods Description & Quantity',
    ur: 'سامان کی تفصیل اور وزن / مقدار',
    descEn: 'Summary of cargo type and recorded weight or unit count matching your computerized scale slip.',
    descUr: 'لوڈ شدہ سامان کی قسم اور کمپیوٹرائزڈ کانٹا پرچی کے مطابق وزن یا تعداد۔',
  },
  {
    en: 'Private Details Stay Protected',
    ur: 'ذاتی معلومات کی مکمل رازداری',
    descEn: 'Driver CNIC, personal mobile numbers, customer addresses, and freight charges are never shown publicly.',
    descUr: 'ڈرائیور کا شناختی کارڈ، فون نمبر، پتے اور کرایہ کی رقم عوامی پیج پر ظاہر نہیں کی جاتی۔',
  },
];

const VERIFY_STEPS = [
  {
    num: '01',
    titleEn: 'Locate Your Bilty Number or QR Code',
    titleUr: 'بلٹی نمبر یا QR کوڈ تلاش کریں',
    bodyEn:
      'Enter the alphanumeric reference (letters, digits, hyphens, or underscores) from your written or printed Warraich Goods bilty receipt, or scan its printed QR code to auto-fill the lookup box.',
    bodyUr:
      'اپنی تحریری یا پرنٹ شدہ بلٹی سے نمبر (مثال: WGT-1024) درج کریں یا رسید پر موجود QR کوڈ اسکین کریں۔',
  },
  {
    num: '02',
    titleEn: 'Match Vehicle, Route & Cargo Details',
    titleUr: 'گاڑی، روٹ اور سامان کی تفصیل میچ کریں',
    bodyEn:
      'Compare the displayed booking date, vehicle registration number, origin, destination, and goods summary with the copy handed to your consignor or factory gate.',
    bodyUr:
      'سامنے آنے والی تاریخ، گاڑی نمبر، روانگی، منزل اور سامان کی تفصیل اپنی بلٹی کی کاپی سے ملا کر تصدیق کریں۔',
  },
  {
    num: '03',
    titleEn: 'Pair With Your Scale Slip & Signed POD',
    titleUr: 'کانٹا پرچی اور دستخط شدہ رسید (POD) محفوظ رکھیں',
    bodyEn:
      'For commercial audits and corporate accounting under NTN 7779394-1, retain your computerized weighbridge slip from loading together with the signed bilty upon unloading.',
    bodyUr:
      'تجارتی و ٹیکس ریکارڈ (NTN 7779394-1) کے لیے لوڈنگ کی کمپیوٹرائزڈ کانٹا پرچی اور ان لوڈنگ پر دستخط شدہ بلٹی محفوظ رکھیں۔',
  },
];

const VERIFY_FAQS = [
  {
    qEn: 'What should I do if my bilty number shows "Not Found"?',
    qUr: 'اگر میرا بلٹی نمبر "Not Found" دکھائے تو کیا کروں؟',
    aEn:
      'Double-check the spelling, digits, and hyphens on your receipt—newly issued manual dispatches may also take a short time to appear online. If it still does not show, call our Samundri office on 0300-5370443 during office hours (Mon–Sun, 9:00 AM – 6:00 PM) or share a clear photo via WhatsApp for manual confirmation.',
    aUr:
      'پہلے بلٹی نمبر کے حروف، ہندسے اور ہائفن دوبارہ چیک کریں۔ نئی جاری ہونے والی مینول بلٹی آن لائن اپڈیٹ ہونے میں تھوڑا وقت لے سکتی ہے۔ مزید تصدیق کے لیے 0300-5370443 پر کال یا واٹس ایپ کے ذریعے رسید کی تصویر بھیجیں۔',
  },
  {
    qEn: 'Why are freight rates, driver CNIC, and phone numbers hidden?',
    qUr: 'کرایہ، ڈرائیور کا شناختی کارڈ اور فون نمبر آن لائن کیوں نہیں دکھائے جاتے؟',
    aEn:
      'Public bilty verification only confirms trip authenticity using non-sensitive details. Personal contact information, CNIC copies, and agreed freight amounts remain confidential between Warraich Goods Transport Company and the booking party.',
    aUr:
      'آن لائن بلٹی تصدیق صرف ضروری اور محفوظ تفصیلات دکھاتی ہے تاکہ صارفین اور ڈرائیورز کا ذاتی ڈیٹا، شناختی کارڈ اور کرایہ کی تفصیلات مکمل طور پر خفیہ رہیں۔',
  },
  {
    qEn: 'How do I report a discrepancy in cargo weight, vehicle number, or delivery status?',
    qUr: 'اگر وزن، گاڑی نمبر یا اسٹیٹس میں کوئی فرق ہو تو کس سے رابطہ کریں؟',
    aEn:
      'Contact our head office directly at 0300-5370443 or email warraichgoods43@gmail.com with your bilty number and computerized weighbridge slip so our dispatch team can review and resolve the record promptly.',
    aUr:
      'کسی بھی فرق یا رہنمائی کے لیے اپنا بلٹی نمبر اور کانٹا پرچی کے ساتھ 0300-5370443 یا warraichgoods43@gmail.com پر براہِ راست رابطہ کریں تاکہ فوری جانچ کی جا سکے۔',
  },
];

export const BiltyVerificationPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div data-reveal="fade-up" className="min-h-[70vh] bg-slate-50 motion-page">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Verify Bilty', labelUr: 'بلٹی تصدیق' },
        ]}
      />
      <div className="py-6 sm:py-10">
        <BiltyTrackingSection condensed={false} headingAs="h1" />
      </div>

      {/* Unique Verification Guide & Field Reference */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 3-Step Verification Process */}
          <div>
            <div className={`max-w-3xl mb-8 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1.5">
                {isUrdu ? 'مکمل رہنمائی' : 'Step-by-Step Guide'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                {isUrdu ? 'وڑائچ گڈز کی بلٹی کیسے تصدیق کریں' : 'How to Verify a Warraich Goods Bilty Receipt'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                {isUrdu
                  ? 'یہ صفحہ کارپوریٹ اکاؤنٹس، فیکٹری گیٹ سپروائزرز اور گھریلو گاہکوں کے لیے بلٹی ریکارڈ چیک کرنے کا آسان طریقہ فراہم کرتا ہے۔'
                  : 'Use this checklist to confirm dispatch authenticity before releasing payment, updating factory gate logs, or receiving cargo.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {VERIFY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className={`rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2.5 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}
                >
                  <span className="text-xs font-mono font-black text-amber-700">{step.num}</span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950">
                    {isUrdu ? step.titleUr : step.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isUrdu ? step.bodyUr : step.bodyEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Fields Shown on Verified Bilty */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  {isUrdu ? 'آن لائن بلٹی ریکارڈ میں کون سی تفصیلات شامل ہوتی ہیں' : 'What Appears on Your Verified Bilty Record'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {isUrdu
                    ? 'صرف محفوظ اور ضروری تجارتی کوائف دکھائے جاتے ہیں تاکہ آپ کی پرائیویسی برقرار رہے۔'
                    : 'Only essential dispatch fields are displayed online while sensitive personal and financial details stay private.'}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg flex-shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>{isUrdu ? 'پرائیویسی محفوظ' : 'Privacy Protected'}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VERIFY_FIELDS.map((field) => (
                <div
                  key={field.en}
                  className={`bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}
                >
                  <div className="flex items-center gap-2 text-slate-950 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{isUrdu ? field.ur : field.en}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isUrdu ? field.descUr : field.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verification FAQs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className={`mb-4 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  {isUrdu ? 'بلٹی تصدیق کے عام سوالات' : 'Bilty Verification Support FAQs'}
                </h2>
              </div>

              {VERIFY_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.qEn}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className={`w-full px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}
                    >
                      <span className="font-bold text-sm sm:text-base text-slate-900 leading-snug">
                        {isUrdu ? item.qUr : item.qEn}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-blue-600 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className={`px-5 pb-4 pt-2 border-t border-slate-100 bg-slate-50 text-xs sm:text-sm text-slate-700 leading-relaxed ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
                        {isUrdu ? item.aUr : item.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Office Help Card */}
            <aside className={`lg:col-span-5 rounded-2xl bg-slate-900 text-white border border-slate-800 p-6 sm:p-7 space-y-5 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
                  <FileCheck2 className="w-4 h-4" />
                  <span>{isUrdu ? 'سمندری ہیڈ آفس مدد' : 'Manual Bilty Desk'}</span>
                </div>
                <h2 className="text-xl font-black text-white">
                  {isUrdu ? 'بلٹی یا رسید کی فوری تصدیق درکار ہے؟' : 'Need Manual Confirmation From Our Office?'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isUrdu
                    ? 'اگر آپ کی بلٹی آن لائن نظر نہ آئے یا کسی تفصیل کی تصدیق درکار ہو تو براہِ راست ہمارے سمندری دفتر سے رابطہ کریں۔'
                    : 'Share your bilty photo or reference number with our Samundri dispatch desk for direct verification during office hours.'}
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200 pt-2 border-t border-slate-800">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a href={`tel:${COMPANY_INFO.phoneRaw1}`} dir="ltr" className="font-mono font-bold text-white hover:text-amber-300">
                    {COMPANY_INFO.phone1}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-mono text-white hover:text-amber-300 break-all">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  to="/booking/"
                  className="btn-animated inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-2.5 text-xs sm:text-sm transition-colors"
                >
                  <span>{isUrdu ? 'نئی گاڑی بک کریں' : 'Book a New Truck'}</span>
                  <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                </Link>
                <Link
                  to="/terms/"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors"
                >
                  {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
