import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Cookie, FileText, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { openCookieSettingsModal } from '../utils/analytics';

export const PrivacyPolicyPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const sections = isUrdu
    ? [
        {
          title: '1. ہم کون سی معلومات حاصل کرتے ہیں',
          body: 'ہمارا آن لائن کرایہ اور بکنگ فارم آپ کے براؤزر میں واٹس ایپ کے لیے پیغام تیار کرتا ہے۔ جب آپ خود فون کال، واٹس ایپ یا ای میل کے ذریعے گاڑی بک کرواتے ہیں تو ہم صرف لوڈنگ/ان لوڈنگ شہروں، سامان کی قسم، گاڑی کے سائز اور رابطے کا نام و نمبر محفوظ کرتے ہیں تاکہ ٹرک بروقت روانہ کیا جا سکے۔',
        },
        {
          title: '2. آن لائن بلٹی تصدیق اور رازداری (Bilty Privacy)',
          body: 'آن لائن بلٹی تصدیقی پورٹل (/verify) پر صرف بلٹی نمبر، تاریخ، گاڑی نمبر، روانگی و منزل کا شہر، سامان کی مختصر تفصیل اور اسٹیٹس ظاہر کیا جاتا ہے۔ گاہک یا ڈرائیور کے شناختی کارڈ (CNIC)، ذاتی موبائل نمبر اور کرائے کی رقم عوامی ویب سائٹ پر ہرگز ظاہر نہیں کی جاتی۔',
        },
        {
          title: '3. کوکیز اور گوگل اینالیٹکس (Consent Mode)',
          body: 'ہم آپ کی منتخب کردہ زبان (انگریزی یا اردو) یاد رکھنے کے لیے ضروری لوکل اسٹوریج استعمال کرتے ہیں۔ گوگل ٹیگ مینیجر / اینالیٹکس کوکیز صرف اس صورت میں فعال ہوتی ہیں جب آپ کوکی بینر پر رضامندی دیں۔ آپ نیچے موجود بٹن سے کسی بھی وقت اپنی مرضی تبدیل کر سکتے ہیں۔',
        },
        {
          title: '4. معلومات کا تحفظ اور تیسرے فریق سے شیئرنگ',
          body: 'ہم آپ کا موبائل نمبر یا کاروباری تفصیلات کسی غیر متعلقہ بروکر، اشتہاری ایجنسی یا تیسرے فریق کو فروخت یا شیئر نہیں کرتے۔ تفصیلات صرف متعلقہ ڈرائیور، کانٹا/بلٹی ریکارڈ یا قانونی/ٹیکس تقاضوں (FBR NTN: 7779394-1) کے تحت استعمال ہوتی ہیں۔',
        },
        {
          title: '5. ڈیٹا کی درستگی یا حذف کرانے کا رابطہ',
          body: 'اگر آپ اپنے کسی سابقہ بکنگ ریکارڈ کی تصدیق، درستگی یا حذف کرانے کی درخواست کرنا چاہتے ہیں تو براہِ راست ہمارے سمندری ہیڈ آفس سے فون 0300-5370443 یا ای میل warraichgoods43@gmail.com پر رابطہ کریں۔',
        },
      ]
    : [
        {
          title: '1. Information We Collect',
          body: 'Our online Rate Calculator formats your booking inquiry locally inside your browser so you can copy or send it directly via WhatsApp or phone call. When you book a truck with our Samundri dispatch desk, we only record pickup and delivery cities, cargo description, vehicle requirement, and your contact details to dispatch your vehicle and issue a written bilty.',
        },
        {
          title: '2. Online Bilty Verification Confidentiality',
          body: 'Our public Bilty Verification tool (/verify) displays only safe consignment status records (bilty number, booking date, truck registration, origin, destination, cargo summary, and delivery status). Private customer CNIC numbers, personal telephone numbers, and freight financial charges are strictly excluded from public display.',
        },
        {
          title: '3. Cookies & Google Analytics (Consent Mode v2)',
          body: 'We store essential browser preferences for your selected language (English or Urdu) and consent choice. Optional Google Tag Manager analytics measurement runs only after you grant analytics consent in the cookie preferences bar. You may revoke or update your preference anytime using the button below.',
        },
        {
          title: '4. Data Security & Third-Party Disclosure',
          body: 'Warraich Goods Transport Company never sells or rents client phone numbers or shipment routes to outside brokers or marketing networks. Operational trip details are shared strictly with your assigned commercial driver and maintained for tax/accounting compliance (FBR NTN: 7779394-1).',
        },
        {
          title: '5. Your Privacy Rights & Contact',
          body: 'For any inquiry, correction, or removal request regarding dispatch records or website analytics, contact Proprietor Zahdan Nasar Warraich at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, call 0300-5370443, or email warraichgoods43@gmail.com.',
        },
      ];

  return (
    <div className="bg-slate-50">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Privacy Policy', labelUr: 'پرائیویسی پالیسی' },
        ]}
      />
      <section data-reveal="fade-up"
        dir={isUrdu ? 'rtl' : 'ltr'}
        className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-900 border-b border-slate-200"
      >
      <div data-reveal="fade-up" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className={`inline-flex items-center gap-2 bg-blue-50 text-blue-900 border border-blue-200 px-3 py-1 rounded-lg text-xs font-bold mb-3 ${fontClass}`}>
            <Lock className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
            <span>{isUrdu ? 'پرائیویسی اور ڈیٹا پروٹیکشن پالیسی' : 'Privacy & Data Protection Policy'}</span>
          </div>

          <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight ${fontClass}`}>
            {isUrdu ? 'پرائیویسی پالیسی — وڑائچ گڈز ٹرانسپورٹ کمپنی' : 'Privacy Policy — Warraich Goods Transport Company'}
          </h1>

          <p className={`mt-3 text-sm sm:text-base text-slate-600 leading-relaxed ${fontClass}`}>
            {isUrdu
              ? 'آخری اپڈیٹ: دسمبر 2026 · ہم اپنے گاہکوں اور کارپوریٹ کلائنٹس کے کاروباری ڈیٹا، موبائل نمبرز اور شپمنٹ تفصیلات کی رازداری کے مکمل پابند ہیں۔'
              : 'Effective Date: December 2026 · We respect the confidentiality of every commercial shipper, factory client, and household shifting customer across Pakistan.'}
          </p>

          <div className="mt-5 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCookieSettingsModal}
              className={`inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${fontClass}`}
            >
              <Cookie className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'کوکیز کی سیٹنگ تبدیل کریں' : 'Manage Cookie Preferences'}</span>
            </button>

            <Link
              to="/terms/"
              className={`inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 ${fontClass}`}
            >
              <FileText className="w-4 h-4 text-slate-700 flex-shrink-0" />
              <span>{isUrdu ? 'شرائط و ضوابط پڑھیں' : 'Read Terms & Conditions'}</span>
            </Link>
          </div>
        </header>

        <div className="space-y-4">
          {sections.map((section, idx) => (
            <article
              key={idx}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-2"
            >
              <h2 className={`text-base sm:text-lg font-bold text-slate-900 ${fontClass}`}>
                {section.title}
              </h2>
              <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${fontClass}`}>
                {section.body}
              </p>
            </article>
          ))}
        </div>

        <aside className="bg-slate-900 text-slate-100 rounded-2xl p-6 sm:p-7 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
            <span className={fontClass}>
              {isUrdu ? 'ہیڈ آفس اور پرائیویسی رابطہ' : 'Registered Office & Privacy Contact'}
            </span>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm ${fontClass}`}>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <span>{isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}</span>
            </div>
            <div className="flex items-start gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <span>{COMPANY_INFO.phone1}</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-sky-400 mt-0.5 flex-shrink-0" />
              <span className="break-all">{COMPANY_INFO.email}</span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/booking/"
              className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${fontClass}`}
            >
              <span>{isUrdu ? 'ٹرک بکنگ صفحہ پر جائیں' : 'Go to Truck Booking'}</span>
              <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </aside>
      </div>
      </section>
    </div>
  );
};
