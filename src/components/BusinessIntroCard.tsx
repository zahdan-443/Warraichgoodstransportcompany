import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  FileCheck, 
  Truck, 
  UserCheck, 
  Clock, 
  Download, 
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { COMPANY_INFO, FOUNDED_YEAR, GOOGLE_MAPS_URL, MASTER_CITIES } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { useInView } from '../hooks/useMotion';
import { SamundriLocationPanel } from './SamundriLocationPanel';

const HOME_PREVIEW_CITY_IDS = [
  'samundri',
  'faisalabad',
  'toba-tek-singh',
  'gojra',
  'jhang',
  'lahore',
  'multan',
  'rawalpindi',
  'islamabad',
  'karachi',
];

interface BusinessIntroCardProps {
  headingAs?: 'h1' | 'h2';
}

export const BusinessIntroCard: React.FC<BusinessIntroCardProps> = ({ headingAs = 'h2' }) => {
  const HeadingTag = headingAs;
  const SubHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';
  const { language } = useLanguage();
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const isMarqueeInView = useInView(marqueeRef, '80px');

  const isUrdu = language === 'ur';

  const previewCities = HOME_PREVIEW_CITY_IDS
    .map((id) => MASTER_CITIES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const cardImageUrl = getAssetUrl('images/business-card.png');

  return (
    <section id="business-intro" className="py-14 sm:py-18 bg-gradient-to-b from-slate-100 to-slate-50 border-t border-slate-200 scroll-mt-20">
      <div id="about" className="sr-only" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div data-reveal="" className={`text-center max-w-3xl mx-auto mb-8 sm:mb-12 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
          <p className="text-xs font-semibold tracking-wide text-amber-700 mb-2">
            {isUrdu
              ? 'کمپنی کی معلومات و رابطہ کوائف · سمندری، ضلع فیصل آباد'
              : 'Official Company Information · Samundri, District Faisalabad'}
          </p>
          <HeadingTag className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight text-balance">
            {isUrdu ? 'کمپنی کا تعارف، دفتر کا پتہ اور رابطہ' : 'Company Information & Office Address'}
          </HeadingTag>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isUrdu 
              ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی کے مصدقہ کوائف، دفتر کا پتہ، موبائل نمبر، سروس نیٹ ورک اور قانونی رجسٹریشن'
              : 'Business details, Samundri office address, contact details, and nationwide service coverage.'}
          </p>
        </div>

        {/* Master Introduction Card Container */}
        <div className="relative bg-white rounded-2xl shadow-[0_18px_50px_-30px_rgba(15,23,42,0.45)] border border-slate-200/90 overflow-hidden print:shadow-none print:border-slate-400">
          <div className="h-1.5 bg-gradient-to-r from-[#d9a441] via-amber-400 to-sky-500" />

          <div className="p-6 sm:p-8 lg:p-10">
            
            {/* 1. Header Hero Banner: Logo, Company Name & FBR Compliance */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-slate-200">
              
              <div className="flex items-center gap-4 sm:gap-5">
                {/* Logo Box */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#d9a441] to-amber-500 p-0.5 shadow-sm flex-shrink-0 flex items-center justify-center overflow-hidden ring-1 ring-amber-200/60">
                  <div className="w-full h-full bg-white rounded-[14px] p-1.5 flex items-center justify-center">
                    <img 
                      src={getAssetUrl('images/logo-nav.webp')} 
                      alt="Warraich Goods Logo" 
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <Truck className="w-8 h-8 text-slate-900 absolute pointer-events-none -z-10" />
                  </div>
                </div>

                {/* Company Name & Registration */}
                <div>
                  {isUrdu ? (
                    <div className="font-urdu">
                      <SubHeadingTag className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-950 leading-relaxed">
                        {COMPANY_INFO.nameUrdu}
                      </SubHeadingTag>
                      <p className="text-xs text-slate-600 mt-1 font-urdu">
                        پاکستان بھر میں تیز رفتار اور محفوظ فل ٹرک لوڈ (FTL) مال برداری
                      </p>
                    </div>
                  ) : (
                    <div className="font-sans">
                      <SubHeadingTag className="text-lg sm:text-xl lg:text-2xl font-black text-slate-950 uppercase tracking-tight leading-tight">
                        {COMPANY_INFO.nameEnglish}
                      </SubHeadingTag>
                      <p className="text-xs text-slate-600 mt-1">
                        Nationwide Full Truckload (FTL) Freight Haulage Across Pakistan
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Badges & Print Profile Action */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#d9a441] to-amber-400 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs font-mono shadow-sm border border-amber-300/70">
                  <FileCheck className="w-4 h-4 text-slate-950" />
                  <span>NTN: {COMPANY_INFO.ntn}</span>
                </div>

                <div className={`inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-2 rounded-xl text-xs font-bold ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{isUrdu ? 'ایف بی آر ایکٹو ٹیکس پیئر' : 'Active Taxpayer (FBR)'}</span>
                </div>

                <a
                  href={cardImageUrl}
                  download="Warraich-Goods-Visiting-Card.png"
                  className={`btn-animated inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer print:hidden ${isUrdu ? 'font-urdu' : ''}`}
                  title={isUrdu ? 'وزٹنگ کارڈ ڈاؤن لوڈ کریں' : 'Download Visiting Card'}
                  aria-label={isUrdu ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی کا وزٹنگ کارڈ ڈاؤن لوڈ کریں' : 'Download Warraich Goods Business Card'}
                >
                  <Download className="w-3.5 h-3.5 text-slate-600" />
                  <span>{isUrdu ? 'پرنٹ کارڈ' : 'Print Card'}</span>
                </a>
              </div>

            </div>

            {/* 2. Three Pillars: Business Overview, Proprietor & Key Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-slate-200">
              
              {/* Pillar 1: Business Overview */}
              <div data-reveal="" data-reveal-variant="slide-left" className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between card-interactive hover:bg-white">
                <div>
                  <div className={`flex items-center gap-2 text-amber-800 font-bold text-sm mb-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <Building2 className="w-4 h-4 text-amber-600" />
                    <span>{isUrdu ? 'کاروباری تعارف و تاریخ' : 'Business Introduction'}</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] text-slate-700 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? COMPANY_INFO.profileDescriptionUrdu : COMPANY_INFO.profileDescriptionEnglish}
                  </p>
                </div>
                <div className={`mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? (
                    <span>
                      <span dir="ltr" className="font-sans font-bold tabular-nums">{FOUNDED_YEAR}</span> سے خدمت میں • احتیاط سے ہینڈلنگ اور واضح بلٹی ریکارڈ
                    </span>
                  ) : (
                    <span>
                      Serving since <span className="font-semibold tabular-nums">{FOUNDED_YEAR}</span> • Careful handling and clear bilty records
                    </span>
                  )}
                </div>
              </div>

              {/* Pillar 2: Proprietor Leadership */}
              <div data-reveal="" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between card-interactive hover:bg-white">
                <div>
                  <div className={`flex items-center gap-2 text-blue-900 font-bold text-sm mb-3 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <UserCheck className="w-4 h-4 text-blue-600" />
                    <span>{isUrdu ? 'پروپرائٹر و قیادت' : 'Proprietor & Leadership'}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                    {/* Enlarged Executive Portrait Frame */}
                    <div className="w-28 h-32 sm:w-28 sm:h-36 rounded-xl p-1 bg-gradient-to-br from-amber-400 via-amber-500 to-slate-900 shadow-md flex-shrink-0">
                      <div className="w-full h-full rounded-lg overflow-hidden bg-white border border-white/70">
                        <img 
                          src={getAssetUrl('images/proprietor-zahdan-nasar-warraich.webp')} 
                          alt={isUrdu ? COMPANY_INFO.proprietorUrdu : COMPANY_INFO.proprietorEnglish}
                          width={320}
                          height={427}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className={`space-y-1.5 text-center sm:text-start ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      <p className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                        {isUrdu ? COMPANY_INFO.proprietorUrdu : COMPANY_INFO.proprietorEnglish}
                      </p>
                      <p className="text-xs font-semibold text-amber-700">
                        {isUrdu ? COMPANY_INFO.proprietorRoleUrdu : COMPANY_INFO.proprietorRoleEnglish}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {isUrdu
                          ? 'تمام کارپوریٹ گاہکوں اور گاڑیوں کے شیڈول کی براہِ راست نگرانی پروپرائٹر خود کرتے ہیں، جس سے تاجر برادری کو مکمل شفافیت و تحفظ حاصل رہتا ہے۔'
                          : 'The proprietor personally oversees fleet operations and trip scheduling, so every booking has one person accountable.'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className={`mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  <span>{isUrdu ? 'براہِ راست ذمے داری و شفاف لین دین' : 'Direct accountability & transparent billing'}</span>
                </div>
              </div>

              {/* Pillar 3: Core Freight Capabilities */}
              <div data-reveal="" data-reveal-variant="slide-right" style={{ '--reveal-delay': '160ms' } as React.CSSProperties} className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between card-interactive hover:bg-white">
                <div>
                  <div className={`flex items-center gap-2 text-blue-900 font-bold text-sm mb-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>{isUrdu ? 'اہم خدمات و سہولیات' : 'Key Services & Fleet'}</span>
                  </div>
                  
                  <ul className={`space-y-2 text-xs text-slate-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                      <span>{isUrdu ? 'مکمل گاڑی (FTL) براہ راست ترسیل' : 'Dedicated Full Truckload (FTL)'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                      <span>{isUrdu ? 'زرعی اجناس، ٹیکسٹائل و فیکٹری خام مال' : 'Agricultural, textile & industrial cargo'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                      <span>{isUrdu ? 'شہزور، مزدا (12–20 فٹ)، سیمپل اور بیڈفورڈ ٹرک' : 'Shahzor, Mazda (12–20 ft), Sample & Bedford trucks'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                      <span>{isUrdu ? '100% واٹر پروف ترپال و موسمی تحفظ' : 'Waterproof tarpaulin & weather shield'}</span>
                    </li>
                  </ul>
                </div>

                <div className={`mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  <span>{isUrdu ? 'قانونی کمپیوٹرائزڈ بلٹی و وزن کی پرچی' : 'Computerized bilty & verified weight slips'}</span>
                </div>
              </div>

            </div>

            {/* 3. Service Areas (ہمارے سروس علاقے) */}
            <div id="branches" className="pt-8 border-t border-slate-200 scroll-mt-24">
              
              <div className="text-center sm:text-start mb-6">
                <p className={`text-xs font-semibold text-amber-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? 'ملک گیر سروس نیٹ ورک · 42+ شہر' : 'Nationwide Service Network · 42+ Cities'}
                </p>
                <h2 className={`text-xl sm:text-2xl lg:text-3xl font-black text-slate-950 tracking-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? 'ہمارے سروس علاقے' : 'Our Service Areas'}
                </h2>
                <p className={`text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu
                    ? 'سمندری سے پاکستان کے تمام بڑے شہروں اور صنعتی مراکز کے لیے مکمل گاڑی (FTL) بکنگ دستیاب ہے۔'
                    : 'Dedicated Full Truckload (FTL) haulage from Samundri to commercial hubs across Pakistan:'}
                </p>
              </div>

              {/* 10 City Chips Auto-Scrolling Row (pauses on hover & off-screen) + Link */}
              <div
                ref={marqueeRef}
                data-reveal=""
                className={`bg-slate-50 border border-slate-200 rounded-lg p-5 shadow-sm ${
                  isMarqueeInView ? '' : 'anim-paused'
                }`}
              >
                <div className="marquee-container overflow-hidden">
                  <div className="marquee-track">
                    <div className="flex items-center gap-2.5 pr-2.5 flex-shrink-0">
                      {previewCities.map((city) => (
                        <span
                          key={city.id}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                            isUrdu ? 'font-urdu' : 'font-sans'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                          <span>{isUrdu ? city.nameUrdu : city.nameEnglish}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 pr-2.5 flex-shrink-0" aria-hidden="true">
                      {previewCities.map((city) => (
                        <span
                          key={`dup-${city.id}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                            isUrdu ? 'font-urdu' : 'font-sans'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                          <span>{isUrdu ? city.nameUrdu : city.nameEnglish}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200">
                  <Link
                    to="/service-areas/"
                    className={`inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:text-blue-600 hover:underline transition ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <span>{isUrdu ? 'تمام سروس کے علاقے دیکھیں ←' : 'View all service areas →'}</span>
                  </Link>
                </div>
              </div>

            </div>

            {/* 4. Office Address & Single Written Contact Details */}
            <div className={`mt-6 bg-gradient-to-br from-slate-950 via-slate-900 to-[#111a2e] text-white rounded-2xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 ${headingAs === 'h1' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-5 border border-slate-800 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.9)]`}>
              {/* Office Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className={`text-[11px] text-slate-400 uppercase tracking-wider block ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
                    {isUrdu ? 'دفتر کا پتہ' : 'Office Address'}
                  </span>
                  <p className={`text-xs sm:text-sm font-bold text-white mt-0.5 leading-snug ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
                  </p>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 hover:underline mt-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                  >
                    <span>{isUrdu ? 'گوگل میپس پر لوکیشن دیکھیں' : 'View on Google Maps'}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                </div>
              </div>

              {/* Single Written Mobile Number */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className={`text-[11px] text-slate-400 uppercase tracking-wider block ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
                    {isUrdu ? 'موبائل نمبر' : 'Mobile Number'}
                  </span>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw1}`}
                    dir="ltr"
                    className="inline-block text-sm sm:text-base font-black font-mono text-amber-400 hover:text-amber-300 transition-colors mt-0.5 select-all"
                  >
                    {COMPANY_INFO.phone1}
                  </a>
                  <div>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 hover:text-emerald-200 hover:underline mt-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    >
                      <MessageCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{isUrdu ? 'واٹس ایپ چیٹ' : 'WhatsApp Chat'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <span className={`text-[11px] text-slate-400 uppercase tracking-wider block ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
                    {isUrdu ? 'آفیشل ای میل' : 'Official Email'}
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-block text-xs sm:text-sm font-bold font-mono text-white hover:text-amber-300 transition-colors mt-0.5 break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              {/* Office Hours (Shown on About Page Only) */}
              {headingAs === 'h1' && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <span className={`text-[11px] text-slate-400 uppercase tracking-wider block ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
                      {isUrdu ? 'دفتری اوقات' : 'Office Hours'}
                    </span>
                    <p className={`text-xs sm:text-sm font-bold text-slate-100 mt-0.5 tabular-nums ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? COMPANY_INFO.officeHoursUrdu : COMPANY_INFO.officeHoursEnglish}
                    </p>
                    <p className={`text-[11px] text-emerald-300 mt-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? COMPANY_INFO.whatsappHoursUrdu : COMPANY_INFO.whatsappHoursEnglish}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {headingAs === 'h1' && <SamundriLocationPanel headingAs="h2" />}

          </div>

        </div>

      </div>
    </section>
  );
};
