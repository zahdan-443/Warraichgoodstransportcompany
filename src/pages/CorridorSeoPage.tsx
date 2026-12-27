import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Route as RouteIcon,
  Truck,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  FileCheck2,
  Package,
  ArrowLeftRight,
  Scale,
  Home,
  ExternalLink,
  Star,
} from 'lucide-react';
import {
  CORRIDOR_BY_PATH,
  CORRIDOR_SEO_PAGES,
  CorridorSeoEntry,
} from '../data/corridorsData';
import {
  COMPANY_INFO,
  FLEET_DATA,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { SamundriLocationPanel } from '../components/SamundriLocationPanel';
import { TiltCard } from '../components/MotionPrimitives';

interface CorridorSeoPageProps {
  corridorPath?: string;
}

export const CorridorSeoPage: React.FC<CorridorSeoPageProps> = ({ corridorPath }) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const normalizedPath =
    (corridorPath || location.pathname).replace(/\/+$/, '') ||
    '/goods-transport-faisalabad-samundri';
  const corridor: CorridorSeoEntry =
    CORRIDOR_BY_PATH[normalizedPath] || CORRIDOR_SEO_PAGES[0];

  const whatsappText = isUrdu
    ? `السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی! مجھے ${corridor.titleUr} کے لیے گاڑی اور کرایہ معلوم کرنا ہے۔`
    : `Hello Warraich Goods Transport Company, I need a truck quote for ${corridor.titleEn}.`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const highlights = isUrdu ? corridor.highlightsUr : corridor.highlightsEn;
  const cargoTags = isUrdu ? corridor.cargoTagsUr : corridor.cargoTagsEn;
  const checkpoints = isUrdu ? corridor.checkpointsUr : corridor.checkpointsEn;
  const relatedCorridors = corridor.relatedSlugs
    .map((slug) => CORRIDOR_SEO_PAGES.find((c) => c.slug === slug))
    .filter((c): c is CorridorSeoEntry => Boolean(c));

  const leadTruck =
    FLEET_DATA.find((t) => t.id === corridor.leadVehicleId) || FLEET_DATA[1];
  const secondaryTrucks = FLEET_DATA.filter((t) => t.id !== leadTruck.id);

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <section className="bg-slate-950 text-white py-10 sm:py-14 lg:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-1.5 text-xs text-slate-300 mb-5 ${
              isUrdu ? 'font-urdu' : 'font-sans'
            }`}
          >
            <Link to="/" className="hover:text-amber-400 transition-colors">
              {isUrdu ? 'مرکزی صفحہ' : 'Home'}
            </Link>
            <ChevronRight className={`w-3.5 h-3.5 text-slate-500 flex-shrink-0 ${isUrdu ? 'rotate-180' : ''}`} aria-hidden="true" />
            <Link to="/service-areas/" className="hover:text-amber-400 transition-colors">
              {isUrdu ? 'سروس کے علاقے' : 'Service Areas'}
            </Link>
            <ChevronRight className={`w-3.5 h-3.5 text-slate-500 flex-shrink-0 ${isUrdu ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span className="text-amber-400 font-semibold">
              {isUrdu ? corridor.shortLinkLabelUr : corridor.shortLinkLabelEn}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p
                  className={`text-xs font-semibold text-amber-400 tracking-wide ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? corridor.badgeUr : corridor.badgeEn}
                </p>

                <h1
                  className={`text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight text-white text-balance ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? corridor.h1Ur : corridor.h1En}
                </h1>

                <p
                  className={`text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? corridor.heroSummaryUr : corridor.heroSummaryEn}
                </p>

                <p
                  className={`flex items-start gap-2 text-xs sm:text-sm text-amber-200/90 pt-1 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <ArrowLeftRight className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{isUrdu ? corridor.twoWayNoteUr : corridor.twoWayNoteEn}</span>
                </p>
              </div>

              {/* Corridor Key Specs */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                      <RouteIcon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{isUrdu ? 'ہائی وے روٹ' : 'Highway Corridor'}</span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold text-white leading-snug ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? corridor.highwayUr : corridor.highwayEn}
                    </p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-blue-400 font-bold">
                      <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{isUrdu ? 'متوقع سفر' : 'Estimated Transit'}</span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold text-white leading-snug tabular-nums ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? corridor.transitUr : corridor.transitEn}
                    </p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                      <Truck className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{isUrdu ? 'کوریج' : 'Coverage'}</span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold text-white leading-snug tabular-nums ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? corridor.distanceUr : corridor.distanceEn}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/booking/"
                    state={{
                      originId: corridor.originId,
                      destinationId: corridor.destinationId,
                      vehicleId: leadTruck.id,
                    }}
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm shadow-sm transition-colors whitespace-nowrap shrink-0 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <span>
                      {isUrdu ? 'اس روٹ کا کرایہ معلوم کریں' : 'Get Route Freight Rate'}
                    </span>
                    <ArrowRight
                      className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`}
                    />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors whitespace-nowrap shrink-0 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{isUrdu ? 'واٹس ایپ بکنگ' : 'WhatsApp'}</span>
                  </a>

                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw1}`}
                    className={`btn-animated inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/70 bg-white/5 hover:bg-white/10 text-white font-bold px-4 py-3 rounded-xl text-sm transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <PhoneCall className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>{COMPANY_INFO.phone1}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hero Dedicated Image Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl flex flex-col justify-between">
                <div className="relative flex-1 min-h-[240px]">
                  <img
                    src={getAssetUrl(corridor.image)}
                    alt={isUrdu ? corridor.imageAltUr : corridor.imageAltEn}
                    width={800}
                    height={600}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center hover-pop-img"
                  />
                </div>
                <div className="bg-slate-900 border-t border-slate-800 p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold text-amber-400 leading-snug break-words ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? COMPANY_INFO.nameUrdu : COMPANY_INFO.nameEnglish}
                    </p>
                    <p
                      className={`text-xs text-slate-300 leading-snug break-words mt-0.5 ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
                    </p>
                  </div>
                  <span className="flex-shrink-0 text-xs font-mono font-semibold text-slate-300 tabular-nums whitespace-nowrap">
                    NTN {COMPANY_INFO.ntn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Archetype-Specific Operations & Local Relevance Module */}
      <section className="py-10 sm:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Hub HQ: Embedded Samundri Map Panel */}
          {corridor.layoutVariant === 'hub-hq' && <SamundriLocationPanel compact headingAs="h2" />}

          {/* Non-Hub Pages: Compact Samundri Google Business Profile HQ Verification Bar */}
          {corridor.layoutVariant !== 'hub-hq' && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-amber-700" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p
                    className={`text-xs font-bold text-amber-800 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu
                      ? 'سمندری گوگل بزنس پروفائل ہیڈ آفس سے مرکزی ڈسپیچ'
                      : 'Dispatched from Verified Samundri Google Business Profile HQ'}
                  </p>
                  <p
                    className={`text-xs sm:text-sm font-semibold text-slate-900 tabular-nums ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu
                      ? `${COMPANY_INFO.addressUrdu} · فون: ${COMPANY_INFO.phone1} · NTN ${COMPANY_INFO.ntn}`
                      : `${COMPANY_INFO.addressEnglish} · Dispatch: ${COMPANY_INFO.phone1} · FBR NTN ${COMPANY_INFO.ntn}`}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <span>{isUrdu ? 'گوگل میپس ہیڈ آفس' : 'Samundri HQ on Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                </a>
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 bg-white hover:bg-amber-50 border border-slate-300 text-slate-900 font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <Star className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>{isUrdu ? 'گوگل ریویوز دیکھیں' : 'Google Reviews'}</span>
                </a>
              </div>
            </div>
          )}

          {/* National FTL: Dedicated Truck vs Mixed Adda Comparison Table */}
          {corridor.layoutVariant === 'national-ftl' && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-amber-700">
                    {isUrdu
                      ? 'آپ کے کارگو کی حفاظت کا فرق'
                      : 'FTL Charter vs. Shared Adda Comparison'}
                  </p>
                  <h2
                    className={`text-lg sm:text-xl font-black text-slate-950 mt-0.5 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu
                      ? 'مکمل مخصوص گاڑی بمقابلہ عام اڈہ پارسل لوڈنگ'
                      : 'Why Businesses Choose Dedicated FTL Trucks'}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {isUrdu ? '9 گاڑیوں کے آپشنز' : '9 Truck Options'}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                      <th className="py-2.5 pr-4">
                        {isUrdu ? 'پیمانہ' : 'Dispatch Factor'}
                      </th>
                      <th className="py-2.5 px-4 text-slate-950">
                        {isUrdu ? 'وڑائچ گڈز FTL سروس' : 'Warraich Goods Dedicated FTL'}
                      </th>
                      <th className="py-2.5 pl-4">
                        {isUrdu ? 'عام اڈہ مکس لوڈنگ' : 'Shared Adda Parcel Loader'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 text-slate-700">
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {isUrdu ? 'گاڑی کی ملکیت' : 'Cargo Allocation'}
                      </td>
                      <td className="py-3 px-4 font-semibold text-emerald-800">
                        {isUrdu
                          ? '100% ایک پارٹی کی مخصوص گاڑی'
                          : 'Single-party exclusive truck (zero mixing)'}
                      </td>
                      <td className="py-3 pl-4 text-slate-500">
                        {isUrdu
                          ? 'متعدد گاہکوں کا مال اکٹھا'
                          : 'Mixed alongside unknown drums & parcels'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {isUrdu ? 'روانگی کا وقت' : 'Dispatch Timing'}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {isUrdu
                          ? 'لوڈنگ کے فوراً بعد نان اسٹاپ روانگی'
                          : 'Departs immediately once your load is tied'}
                      </td>
                      <td className="py-3 pl-4 text-slate-500">
                        {isUrdu
                          ? 'گاڑی بھرنے تک 1–3 دن انتظار'
                          : 'Waits 1–3 days at stand until truck fills'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        {isUrdu ? 'ریٹ و کاغذات' : 'Billing & Proof'}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 tabular-nums">
                        {isUrdu
                          ? 'تحریری بلٹی (NTN 7779394-1)، کانٹا پرچی و POD'
                          : 'FBR NTN 7779394-1 bilty, scale slip & signed POD'}
                      </td>
                      <td className="py-3 pl-4 text-slate-500">
                        {isUrdu
                          ? 'اضافی اترائی و گودام چارجز'
                          : 'Extra cross-docking & broker markups'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Express Corridor (Lahore / Multan): 3-Step Same-Day Turnaround Strip */}
          {corridor.layoutVariant === 'express-corridor' && (
            <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800">
                <h2
                  className={`text-lg sm:text-xl font-black text-white ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu
                    ? 'سیم ڈے دو طرفہ ڈسپیچ ورک فلو'
                    : 'Same-Day Two-Way Corridor Turnaround'}
                </h2>
                <span className="text-xs font-mono text-amber-400 tabular-nums">
                  {isUrdu ? corridor.transitUr : corridor.transitEn}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
                  <span className="text-xs font-mono text-amber-400">01</span>
                  <h3 className="font-bold text-white">
                    {isUrdu ? 'گیٹ یا منڈی سے فوری لوڈنگ' : 'Factory, Mandi or Market Pickup'}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {isUrdu
                      ? 'طے شدہ وقت پر گاڑی لوڈنگ پوائنٹ پر پہنچتی ہے اور ڈبل ترپال باندھ دی جاتی ہے۔'
                      : 'Matched Shahzor, Mazda, or Sample truck positions directly at your market lane or factory gate.'}
                  </p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
                  <span className="text-xs font-mono text-amber-400">02</span>
                  <h3 className="font-bold text-white">
                    {isUrdu ? 'نان اسٹاپ موٹروے سفر' : 'Direct Motorway Express Run'}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {isUrdu
                      ? 'بغیر کسی اڈے پر رکے موٹروے کے ذریعے براہِ راست منزل کا سفر اور کانٹا پرچی۔'
                      : 'Bypasses intermediate stands directly onto the motorway with computerized weight verification.'}
                  </p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
                  <span className="text-xs font-mono text-amber-400">03</span>
                  <h3 className="font-bold text-white">
                    {isUrdu ? 'اسی روز وصولی و واپسی بیک ہال' : 'Same-Day Unloading & Return Slots'}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {isUrdu
                      ? 'مال اتارنے کے بعد وہی گاڑی واپسی لوڈ (بیک ہال) کے لیے مناسب کرائے پر دستیاب ہوتی ہے۔'
                      : 'Signed POD handed over on arrival while return backhaul slots open cleanly for reverse cargo.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Long Haul (Karachi / Peshawar): Axle, Checkpoint & Weather Readiness Bar */}
          {corridor.layoutVariant === 'long-haul' && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <Scale className="w-5 h-5 text-amber-700 flex-shrink-0" />
                <h2
                  className={`text-lg sm:text-xl font-black text-slate-950 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu
                    ? 'لانگ ہال ایکسل لوڈ اور چیک پوسٹ معیارات'
                    : 'Long-Haul Axle, Checkpoint & Moisture Compliance'}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs sm:text-sm">
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                  <p className="font-bold text-slate-950">
                    {isUrdu ? 'کمپیوٹرائزڈ کانٹا پرچی' : 'NHA Scale Compliance'}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'موٹروے وزن کے قوانین کے عین مطابق لوڈنگ اور فوری کانٹا پرچی۔'
                      : 'Axle loads calibrated before motorway entry with digital scale slips shared on WhatsApp.'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                  <p className="font-bold text-slate-950">
                    {isUrdu ? 'چیک پوسٹ بلٹی ریکارڈ' : 'Verified NTN Bilty'}
                  </p>
                  <p className="text-slate-600 leading-relaxed tabular-nums">
                    {isUrdu
                      ? 'NTN 7779394-1 کے ساتھ مکمل بین الصوبائی بلٹی و ڈرائیور کوائف۔'
                      : 'FBR NTN 7779394-1 paperwork & verified driver CNIC for smooth provincial checks.'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                  <p className="font-bold text-slate-950">
                    {isUrdu ? 'ڈبل واٹر پروف ترپال' : 'Double Tarpaulin Seal'}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'نمی، بارش اور گرد و غبار سے بچاؤ کے لیے دوہری واٹر پروف ترپال۔'
                      : 'Double heavy PVC tarpaulins tied tight against coastal humidity, heat & highway rain.'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                  <p className="font-bold text-slate-950">
                    {isUrdu ? 'ڈرائیور سے براہِ راست رابطہ' : 'Direct Driver Access'}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'پورے سفر کے دوران ڈرائیور کا ذاتی موبائل نمبر اور وقتاً فوقتاً اپڈیٹ۔'
                      : 'Direct phone & WhatsApp location check-ins from loading gate to final unloading.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Shifting Corridor (Islamabad / Rawalpindi): Room-to-Truck Sizing Guide */}
          {corridor.layoutVariant === 'shifting-corridor' && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <Home className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <h2
                  className={`text-lg sm:text-xl font-black text-slate-950 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu
                    ? 'گھر یا دفتر کے سائز کے مطابق گاڑی کا انتخاب'
                    : 'House & Office Size to Truck Capacity Guide'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-mono text-amber-700 tabular-nums">
                    {isUrdu ? '1 – 2 کمرے / فلیٹ' : '1–2 Rooms / Studio Flat'}
                  </p>
                  <h3 className="font-bold text-slate-950">
                    {isUrdu ? 'شہزور پک اپ' : 'Shahzor Pickup'}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'بیچلر سامان، سنگل بیڈروم فرنیچر، فریج اور کارٹنز کے لیے موزوں اور تنگ گلیوں میں آسان رسائی۔'
                      : 'Fits apartment appliances, beds, cartons, and compact market pickups easily.'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-mono text-amber-700 tabular-nums">
                    {isUrdu ? '5 مرلہ تا 1 کنال گھر' : '3-Bedroom / 5 Marla – 1 Kanal Home'}
                  </p>
                  <h3 className="font-bold text-slate-950">
                    {isUrdu ? 'مزدا (12–20 فٹ)' : 'Mazda (12–20 ft)'}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'مکمل گھر کے فرنیچر، الماریوں، صوفہ سیٹ اور برقی آلات کی ایک ہی ٹرپ میں محفوظ منتقلی۔'
                      : 'Most chosen size for full family furniture, wardrobes, kitchenware & office desks.'}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-mono text-amber-700 tabular-nums">
                    {isUrdu ? 'بڑا گھر یا مکمل دفتر' : 'Large Residence or Corporate Office'}
                  </p>
                  <h3 className="font-bold text-slate-950">
                    {isUrdu ? 'سیمپل ٹرک' : 'Sample Truck'}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {isUrdu
                      ? 'زیادہ حجم والے کارپوریٹ دفتری فرنیچر، آئی ٹی ریکس اور کمرشل اسٹاک کے لیے۔'
                      : 'High-volume body for multi-department office moves or combined stock transfers.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Route Highlights + Common Cargo + Loading Gates */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <h2
                  className={`text-lg sm:text-xl font-black text-slate-950 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? corridor.highlightsTitleUr : corridor.highlightsTitleEn}
                </h2>
              </div>
              <ul className="space-y-3">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <h2
                    className={`text-lg sm:text-xl font-black text-slate-950 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu ? corridor.checkpointsTitleUr : corridor.checkpointsTitleEn}
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-700">
                  {checkpoints.map((point, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    >
                      <span className="text-amber-600 font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-slate-600 flex-shrink-0" />
                  <h3
                    className={`text-sm font-bold text-slate-900 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu ? corridor.cargoTitleUr : corridor.cargoTitleEn}
                  </h3>
                </div>
                <p
                  className={`text-xs sm:text-sm text-slate-600 leading-relaxed ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {cargoTags.join(' · ')}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-start gap-2 text-xs text-slate-600">
                  <FileCheck2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span className={isUrdu ? 'font-urdu' : 'font-sans'}>
                    {isUrdu ? corridor.specLabelUr : corridor.specLabelEn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Editorial Route Guide (3 Clean Operational Sections) */}
      <section className="py-10 sm:py-14 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          {corridor.sections.map((sec, idx) => (
            <article
              key={idx}
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-3"
            >
              <h2
                className={`text-xl sm:text-2xl font-black text-slate-950 ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                {isUrdu ? sec.headingUr : sec.headingEn}
              </h2>
              {(isUrdu ? sec.bodyUr : sec.bodyEn).map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-sm sm:text-base text-slate-700 leading-relaxed ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {para}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {/* 4. Route-Matched Lead Truck Spotlight + Supporting 3-Truck Fleet */}
      <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-700 mb-1">
              {isUrdu
                ? 'اس روٹ کے لیے تجارتی فلیٹ'
                : 'Route-Matched Commercial Fleet'}
            </p>
            <h2
              className={`text-2xl sm:text-3xl font-black text-slate-950 text-balance ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              {isUrdu ? corridor.fleetHeadingUr : corridor.fleetHeadingEn}
            </h2>
          </div>

          {/* Primary Recommended Truck Spotlight */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-slate-900 min-h-[220px]">
              <img
                src={getAssetUrl(leadTruck.image)}
                alt={
                  isUrdu
                    ? leadTruck.altUrdu || leadTruck.nameUrdu
                    : leadTruck.altEnglish || leadTruck.nameEnglish
                }
                width={560}
                height={312}
                loading="lazy"
                className="w-full h-full object-cover object-center hover-pop-img"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <p
                  className={`text-xs font-semibold text-amber-700 tabular-nums ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? 'اس روٹ کی تجویز کردہ گاڑی' : 'Primary Recommended Truck'} ·{' '}
                  {isUrdu ? leadTruck.capacityUrdu : leadTruck.capacity} · {leadTruck.dimensions}
                </p>
                <h3
                  className={`text-xl sm:text-2xl font-black text-slate-950 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? leadTruck.nameUrdu : leadTruck.nameEnglish}
                </h3>
                <p
                  className={`text-sm text-slate-600 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? leadTruck.subtitleUrdu : leadTruck.subtitleEnglish}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm text-slate-700">
                  {(isUrdu ? leadTruck.idealForUrdu : leadTruck.idealForEnglish).map(
                    (use, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{use}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <Link
                  to="/booking/"
                  state={{
                    originId: corridor.originId,
                    destinationId: corridor.destinationId,
                    vehicleId: leadTruck.id,
                  }}
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <span>
                    {isUrdu
                      ? `${leadTruck.nameUrdu} کا کرایہ معلوم کریں`
                      : `Get Rate for ${leadTruck.nameEnglish}`}
                  </span>
                  <ArrowRight
                    className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Supporting 3 Fleet Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondaryTrucks.map((truck, idx) => (
              <TiltCard
                key={truck.id}
                data-reveal=""
                data-reveal-variant="zoom-in"
                style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                className="bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm card-interactive"
              >
                <div>
                  <div className="h-44 bg-slate-900">
                    <img
                      src={getAssetUrl(truck.image)}
                      alt={
                        isUrdu
                          ? truck.altUrdu || truck.nameUrdu
                          : truck.altEnglish || truck.nameEnglish
                      }
                      width={560}
                      height={312}
                      loading="lazy"
                      className="w-full h-full object-cover object-center hover-pop-img"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs font-mono font-semibold text-amber-700 tabular-nums">
                      {isUrdu ? truck.capacityUrdu : truck.capacity} · {truck.dimensions}
                    </p>
                    <h3
                      className={`text-base sm:text-lg font-black text-slate-950 ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? truck.nameUrdu : truck.nameEnglish}
                    </h3>
                    <p
                      className={`text-xs text-slate-600 leading-relaxed ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? truck.subtitleUrdu : truck.subtitleEnglish}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    to="/booking/"
                    state={{
                      originId: corridor.originId,
                      destinationId: corridor.destinationId,
                      vehicleId: truck.id,
                    }}
                    className={`btn-animated w-full inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors whitespace-nowrap shrink-0 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <span>
                      {isUrdu
                        ? `${truck.nameUrdu} کا کرایہ لیں`
                        : `Quote ${truck.nameEnglish.split(' ')[0]}`}
                    </span>
                    <ArrowRight
                      className={`btn-arrow-icon w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`}
                    />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Route-Specific FAQ Accordion */}
      <section className="py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold text-blue-700 mb-1">
              {isUrdu ? 'روٹ سے متعلق سوالات' : 'Route Questions'}
            </p>
            <h2
              className={`text-2xl sm:text-3xl font-black text-slate-950 text-balance ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              {isUrdu
                ? `${corridor.titleUr} کے عام سوالات`
                : `Frequently Asked Questions — ${corridor.shortLinkLabelEn}`}
            </h2>
          </div>

          <div className="space-y-3">
            {corridor.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-4 px-5 flex items-center justify-between gap-4 text-start hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-bold text-sm sm:text-base text-slate-900 leading-relaxed ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? faq.questionUr : faq.questionEn}
                    </span>
                    <ChevronDown
                      className={`faq-chevron w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`faq-accordion ${isOpen ? 'faq-accordion-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-accordion-inner">
                      <div
                        className={`px-5 pb-4 pt-2 text-slate-700 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50 ${
                          isUrdu ? 'font-urdu' : 'font-sans'
                        }`}
                      >
                        {isUrdu ? faq.answerUr : faq.answerEn}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Corridors & Internal Links */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2
                className={`text-xl sm:text-2xl font-black text-slate-950 ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                {isUrdu
                  ? 'دیگر اہم روٹس اور بیک ہال سروسز'
                  : 'Explore Related Pakistan Corridors & Backhaul Routes'}
              </h2>
              <p
                className={`text-xs sm:text-sm text-slate-600 mt-1 ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                {isUrdu
                  ? 'سمندری، فیصل آباد اور ملک بھر کے اہم تجارتی شہروں کے لیے براہِ راست ٹرک بکنگ۔'
                  : 'Direct city pages served from our Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 office.'}
              </p>
            </div>
            <Link
              to="/service-areas/"
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-600 whitespace-nowrap shrink-0 ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              <span>{isUrdu ? 'تمام 42+ شہر دیکھیں' : 'View All 42+ Service Areas'}</span>
              <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCorridors.map((rel) => (
              <Link
                key={rel.slug}
                to={`/${rel.slug}/`}
                className="group bg-slate-50 hover:bg-amber-50/60 border border-slate-200 hover:border-amber-400 rounded-xl p-4 transition-colors flex flex-col justify-between gap-2 card-interactive"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-amber-700 block tabular-nums">
                    {isUrdu ? rel.transitUr : rel.transitEn}
                  </span>
                  <h3
                    className={`text-sm sm:text-base font-black text-slate-950 mt-1 group-hover:text-amber-700 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu ? rel.titleUr : rel.titleEn}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold text-blue-700 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <span>{isUrdu ? 'روٹ کی تفصیل دیکھیں' : 'View route details'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
