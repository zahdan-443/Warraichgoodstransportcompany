import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  Star,
  ArrowRight,
  Truck,
  Home,
  Building2,
  Factory,
  Repeat2,
  MapPin,
  Phone,
  Smartphone,
  FileCheck2,
  Info,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FOUNDED_YEAR,
  GOOGLE_MAPS_URL,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

export const HomeTrustStrip: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <section
      aria-label={isUrdu ? 'اعتماد اور رجسٹریشن' : 'Company trust credentials'}
      className="bg-white border-b border-slate-200 py-5 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
            <Award className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-950 leading-snug">
                {isUrdu ? `${FOUNDED_YEAR} سے خدمت میں` : `Trusted Since ${FOUNDED_YEAR}`}
              </p>
              <p className="text-xs text-slate-600 leading-snug">
                {isUrdu ? 'سمندری، فیصل آباد سے ملک بھر میں' : 'Samundri, Faisalabad & Nationwide'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
            <ShieldCheck className="w-5 h-5 text-blue-700 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-950 leading-snug">
                {isUrdu ? 'ایف بی آر رجسٹرڈ' : 'FBR Registered Carrier'}
              </p>
              <p className="text-xs text-slate-600 font-mono leading-snug tabular-nums">
                NTN: {COMPANY_INFO.ntn}
              </p>
            </div>
          </div>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-xl bg-amber-50/70 border border-amber-200 hover:border-amber-400 px-4 py-3 transition-colors"
          >
            <Star className="w-5 h-5 text-amber-500 fill-amber-500 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-950 group-hover:text-amber-800 leading-snug transition-colors">
                {isUrdu ? '5.0 ★ گوگل ریٹنگ' : '5.0 ★ on Google'}
              </p>
              <p className="text-xs text-slate-700 leading-snug">
                {isUrdu ? '18 تصدیق شدہ کسٹمر ریویوز' : '18 verified customer reviews'}
              </p>
            </div>
            <ArrowRight
              className={`w-4 h-4 text-amber-700 flex-shrink-0 ${
                isUrdu ? 'rotate-180' : ''
              }`}
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export const HomeServicesCompact: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const services = [
    {
      icon: Truck,
      titleEn: 'Goods Transport',
      titleUr: 'گڈز ٹرانسپورٹ',
      descEn: 'Dedicated full-truck FTL loads',
      descUr: 'مکمل گاڑی FTL مال برداری',
      to: '/booking/',
    },
    {
      icon: Home,
      titleEn: 'Home Shifting',
      titleUr: 'ہوم شفٹنگ',
      descEn: 'Safe household furniture moves',
      descUr: 'گھریلو سامان کی محفوظ شفٹنگ',
      to: '/booking/',
    },
    {
      icon: Building2,
      titleEn: 'Office Relocation',
      titleUr: 'آفس ری لوکیشن',
      descEn: 'Desks, files & IT equipment',
      descUr: 'دفتری فرنیچر و سامان کی منتقلی',
      to: '/booking/',
    },
    {
      icon: Factory,
      titleEn: 'Factory & Commercial',
      titleUr: 'فیکٹری و کمرشل لوڈ',
      descEn: 'Mills, textiles & mandi cargo',
      descUr: 'ملز، ٹیکسٹائل اور غلہ منڈی لوڈ',
      to: '/services/',
    },
    {
      icon: Repeat2,
      titleEn: 'Return Load (Backhaul)',
      titleUr: 'واپسی لوڈ (بیک ہال)',
      descEn: 'Backhaul trips to Samundri',
      descUr: 'پاکستان بھر سے سمندری واپسی لوڈ',
      to: '/service-areas/',
    },
  ];

  return (
    <section
      id="services-overview"
      className="py-10 sm:py-14 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {isUrdu ? 'ہماری بنیادی سروسز' : 'Our Core Services'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {isUrdu
                ? 'صرف مکمل گاڑی — کوئی پارسل یا مکس مال نہیں۔'
                : 'Dedicated full-truck service only — no loose parcels or shared loads.'}
            </p>
          </div>
          <Link
            to="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap"
          >
            <span>{isUrdu ? 'تمام سروسز اور کارپوریٹ بلنگ' : 'View all services & B2B billing'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.titleEn}
                to={svc.to}
                className={`group rounded-xl border border-slate-200 hover:border-blue-500 bg-slate-50/70 hover:bg-blue-50/40 p-4 transition-all flex flex-col justify-between gap-3 ${
                  isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
                }`}
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-slate-950 text-amber-400 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-blue-700 leading-snug transition-colors">
                    {isUrdu ? svc.titleUr : svc.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    {isUrdu ? svc.descUr : svc.descEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>{isUrdu ? 'آگے بڑھیں' : 'Learn more'}</span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                      isUrdu ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const HomeHowBookingWorks: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const steps = [
    {
      num: '01',
      titleEn: 'Share Route & Load',
      titleUr: 'روٹ اور سامان بتائیں',
      descEn: 'Send pickup, drop city & load details on WhatsApp or form.',
      descUr: 'واٹس ایپ یا فارم پر لوڈنگ شہر، منزل اور سامان کی تفصیل دیں۔',
    },
    {
      num: '02',
      titleEn: 'Confirm Fair Rate',
      titleUr: 'مناسب کرایہ کنفرم کریں',
      descEn: 'Our dispatch team confirms your full-truck PKR rate.',
      descUr: 'ہماری ٹیم مکمل گاڑی کا واضح کرایہ فوری کنفرم کرتی ہے۔',
    },
    {
      num: '03',
      titleEn: 'Load & Cover Safely',
      titleUr: 'محفوظ لوڈنگ و ترپال',
      descEn: 'Dedicated truck arrives with waterproof tarpaulin & ropes.',
      descUr: 'مخصوص گاڑی واٹر پروف ترپال اور مضبوط رسیوں کے ساتھ پہنچتی ہے۔',
    },
    {
      num: '04',
      titleEn: 'Direct Delivery & Bilty',
      titleUr: 'براہِ راست ترسیل و بلٹی',
      descEn: 'Non-stop delivery with written bilty & driver phone number.',
      descUr: 'ڈرائیور نمبر، تحریری بلٹی اور نان اسٹاپ ترسیل۔',
    },
  ];

  return (
    <section
      id="how-booking-works"
      className="py-10 sm:py-14 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {isUrdu ? 'بکنگ کا آسان طریقہ کار' : 'How Booking Works'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {isUrdu
                ? 'صرف 4 سادہ مراحل میں پوری گاڑی بک کریں۔'
                : 'Book a dedicated full truck in 4 simple steps.'}
            </p>
          </div>
          <Link
            to="/booking/"
            className="btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap"
          >
            <span>{isUrdu ? 'کرایہ و بکنگ شروع کریں' : 'Get Free Quote'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs ${
                isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
              }`}
            >
              <span className="inline-block font-mono text-lg font-black text-blue-700 mb-2">
                {step.num}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
                {isUrdu ? step.titleUr : step.titleEn}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {isUrdu ? step.descUr : step.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomePopularRoutesCompact: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const routes = [
    { slug: 'lahore-to-samundri', en: 'Lahore ↔ Samundri', ur: 'لاہور ↔ سمندری', transitEn: '2.5 – 3.5 hrs', transitUr: '2.5 تا 3.5 گھنٹے' },
    { slug: 'karachi-to-samundri', en: 'Karachi ↔ Samundri', ur: 'کراچی ↔ سمندری', transitEn: '24 – 30 hrs', transitUr: '24 تا 30 گھنٹے' },
    { slug: 'islamabad-to-samundri', en: 'Islamabad ↔ Samundri', ur: 'اسلام آباد ↔ سمندری', transitEn: '4.5 – 5.5 hrs', transitUr: '4.5 تا 5.5 گھنٹے' },
    { slug: 'multan-to-samundri', en: 'Multan ↔ Samundri', ur: 'ملتان ↔ سمندری', transitEn: '3.5 – 4.5 hrs', transitUr: '3.5 تا 4.5 گھنٹے' },
    { slug: 'rawalpindi-to-samundri', en: 'Rawalpindi ↔ Samundri', ur: 'راولپنڈی ↔ سمندری', transitEn: '4.5 – 5.5 hrs', transitUr: '4.5 تا 5.5 گھنٹے' },
    { slug: 'peshawar-to-samundri', en: 'Peshawar ↔ Samundri', ur: 'پشاور ↔ سمندری', transitEn: '7 – 8.5 hrs', transitUr: '7 تا 8.5 گھنٹے' },
  ];

  const regionalRoutes = [
    { slug: 'goods-transport-faisalabad-samundri', en: 'Faisalabad ↔ Samundri', ur: 'فیصل آباد ↔ سمندری' },
    { slug: 'full-truckload-services-pakistan', en: 'Full Truckload Pakistan', ur: 'فل ٹرک لوڈ پاکستان' },
    { slug: 'goods-transport-gojra', en: 'Gojra Transport', ur: 'گوجرہ ٹرانسپورٹ' },
    { slug: 'goods-transport-toba-tek-singh', en: 'Toba Tek Singh', ur: 'ٹوبہ ٹیک سنگھ' },
    { slug: 'goods-transport-tandlianwala', en: 'Tandlianwala', ur: 'تاندلیانوالہ' },
    { slug: 'goods-transport-kamalia', en: 'Kamalia Khaddar & Cargo', ur: 'کمالیہ کھدر و کارگو' },
    { slug: 'goods-transport-jaranwala', en: 'Jaranwala Transport', ur: 'جڑانوالہ ٹرانسپورٹ' },
    { slug: 'goods-transport-okara', en: 'Okara Heavy FTL', ur: 'اوکاڑہ ہیوی FTL' },
    { slug: 'goods-transport-sahiwal', en: 'Sahiwal Transport', ur: 'ساہیوال ٹرانسپورٹ' },
    { slug: 'goods-transport-jhang', en: 'Jhang Sugar & Grain', ur: 'جھنگ شوگر و غلہ' },
  ];

  return (
    <section
      id="popular-routes"
      className="py-10 sm:py-14 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {isUrdu ? 'مقبول روٹس اور واپسی لوڈ' : 'Popular Two-Way Routes'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {isUrdu
                ? 'سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ اور قریبی شہروں سے لوڈنگ، پورے پاکستان میں ڈلیوری۔'
                : 'Pickup from Samundri, Faisalabad, Gojra, Tandlianwala and nearby cities, delivery across Pakistan.'}
            </p>
          </div>
          <Link
            to="/service-areas/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap"
          >
            <span>{isUrdu ? 'تمام 42+ شہر اور روٹس دیکھیں' : 'View all 42+ cities & routes'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {routes.map((r) => (
            <Link
              key={r.slug}
              to={`/${r.slug}/`}
              className={`group flex items-center justify-between gap-3 rounded-xl border border-slate-200 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 px-4 py-3.5 transition-all ${
                isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-950 group-hover:text-amber-800 truncate transition-colors">
                    {isUrdu ? r.ur : r.en}
                  </p>
                  <p className="text-xs font-mono text-slate-600">
                    {isUrdu ? r.transitUr : r.transitEn}
                  </p>
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 text-slate-400 group-hover:text-amber-700 flex-shrink-0 ${
                  isUrdu ? 'rotate-180' : ''
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Regional Hub & Nearby Punjab Town Corridors (Direct 1-click links to all 16 guides) */}
        <div
          className={`mt-6 pt-5 border-t border-slate-200 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            {isUrdu
              ? 'قریبی پنجاب شہر اور علاقائی کوریڈور گائیڈز'
              : 'Regional Hub & Nearby Punjab Dispatch Guides'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {regionalRoutes.map((r) => (
              <Link
                key={r.slug}
                to={`/${r.slug}/`}
                className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 hover:border-blue-400 bg-white hover:bg-blue-50/40 px-3 py-2 text-xs font-bold text-slate-800 hover:text-blue-700 transition-colors"
              >
                <span className="truncate">{isUrdu ? r.ur : r.en}</span>
                <ArrowRight
                  className={`w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 flex-shrink-0 ${
                    isUrdu ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomeExploreMoreContact: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const links = [
    {
      icon: Info,
      titleEn: 'About Our Company',
      titleUr: 'کاروباری تعارف و تاریخ',
      descEn: 'Proprietor profile, Samundri office map & 2008 history.',
      descUr: 'پروپرائٹر، سمندری دفتر کا نقشہ اور 2008 سے سفر۔',
      to: '/about/',
    },
    {
      icon: ShieldCheck,
      titleEn: 'FTL Guarantees & Cargo',
      titleUr: 'ضمانتیں اور کارگو اقسام',
      descEn: 'Waterproof tarpaulins, weighbridge slips & cargo types.',
      descUr: 'واٹر پروف ترپال، کانٹا پرچی اور لوڈ کی تفصیلات۔',
      to: '/about/#guarantees',
    },
    {
      icon: FileCheck2,
      titleEn: 'Bilty Verification',
      titleUr: 'آن لائن بلٹی تصدیق',
      descEn: 'Scan QR or enter bilty number to verify trip records.',
      descUr: 'QR اسکین یا بلٹی نمبر سے سرکاری ریکارڈ چیک کریں۔',
      to: '/verify/',
    },
    {
      icon: Smartphone,
      titleEn: 'Driver Dost App',
      titleUr: 'ڈرائیور دوست ایپ',
      descEn: 'Download our Android app for trip logs & bilty records.',
      descUr: 'ٹرپ لاگز اور بلٹی ریکارڈ کے لیے اینڈرائیڈ ایپ ڈاؤن لوڈ کریں۔',
      to: '/about/#driver-dost',
    },
  ];

  return (
    <section
      id="explore-and-contact"
      className="py-10 sm:py-14 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-4 shadow-xs transition-all flex flex-col justify-between gap-2.5 ${
                  isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon className="w-4 h-4 text-blue-700 flex-shrink-0" />
                    <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {isUrdu ? item.titleUr : item.titleEn}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isUrdu ? item.descUr : item.descEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>{isUrdu ? 'مزید دیکھیں' : 'Learn more'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Compact Direct Contact Bar */}
        <div
          className={`bg-slate-950 text-white rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            isUrdu ? 'font-urdu text-right' : 'font-sans text-left'
          }`}
        >
          <div className="space-y-1 min-w-0">
            <p className="text-base sm:text-lg font-black text-white">
              {isUrdu ? 'براہِ راست رابطہ اور بکنگ دفتر' : 'Direct Dispatch & Samundri Office'}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-snug">
              {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw1}`}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>{COMPANY_INFO.phone1}</span>
            </a>
            <Link
              to="/booking/"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
            >
              <span>{isUrdu ? 'کرایہ پوچھیں' : 'Get Quote'}</span>
              <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
