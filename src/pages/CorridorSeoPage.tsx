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
  ShieldCheck,
  FileCheck2,
  Package,
  ArrowLeftRight,
  Compass,
} from 'lucide-react';
import {
  CORRIDOR_BY_PATH,
  CORRIDOR_SEO_PAGES,
  CorridorSeoEntry,
} from '../data/corridorsData';
import { CORRIDOR_ENHANCEMENTS } from '../data/corridorEnhancements';
import { CORRIDOR_DEEP_GUIDES } from '../data/corridorDeepGuides';
import { COMPANY_INFO, FLEET_DATA } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { buildBookingUrl } from '../utils/bookingLink';
import { buildQuoteWhatsAppText } from '../utils/whatsapp';
import { SamundriLocationPanel } from '../components/SamundriLocationPanel';
import { Breadcrumbs } from '../components/Breadcrumbs';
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
  const enhancement = CORRIDOR_ENHANCEMENTS[corridor.slug];
  const deepGuide = CORRIDOR_DEEP_GUIDES[corridor.slug];

  const whatsappText = buildQuoteWhatsAppText(isUrdu, {
    route: isUrdu ? corridor.titleUr : corridor.titleEn,
  });
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const highlights = isUrdu ? corridor.highlightsUr : corridor.highlightsEn;
  const cargoTags = isUrdu ? corridor.cargoTagsUr : corridor.cargoTagsEn;
  const pickupAreas = enhancement
    ? isUrdu
      ? enhancement.pickupAreasUr
      : enhancement.pickupAreasEn
    : isUrdu
    ? corridor.checkpointsUr
    : corridor.checkpointsEn;
  const dropAreas = enhancement
    ? isUrdu
      ? enhancement.dropAreasUr
      : enhancement.dropAreasEn
    : [];

  const relatedCorridors = corridor.relatedSlugs
    .map((slug) => CORRIDOR_SEO_PAGES.find((c) => c.slug === slug))
    .filter((c): c is CorridorSeoEntry => Boolean(c));

  const leadTruck =
    (enhancement && FLEET_DATA.find((t) => t.id === enhancement.leadVehicleId)) ||
    FLEET_DATA.find((t) => t.id === corridor.leadVehicleId) ||
    FLEET_DATA[0];

  const supportingTrucks = enhancement
    ? enhancement.supportingVehicleIds
        .map((id) => FLEET_DATA.find((t) => t.id === id))
        .filter((t): t is (typeof FLEET_DATA)[number] => Boolean(t) && t.id !== leadTruck.id)
    : FLEET_DATA.filter((t) => t.id !== leadTruck.id).slice(0, 3);

  const isBackhaulRoute =
    ['samundri', 'faisalabad', 'gojra', 'tandlianwala'].includes(corridor.destinationId) &&
    !['samundri', 'faisalabad', 'gojra', 'tandlianwala'].includes(corridor.originId);
  const bookingState = {
    originId: corridor.originId,
    destinationId: corridor.destinationId,
    vehicleId: leadTruck.id,
    goodsTypeId: enhancement?.bookingGoodsType,
    backhaul: isBackhaulRoute,
  };
  const bookingUrl = buildBookingUrl(bookingState);

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <section className="bg-slate-950 text-white py-10 sm:py-14 lg:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            variant="dark"
            embedded
            items={[
              { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
              { labelEn: 'Service Areas', labelUr: 'سروس کے علاقے', to: '/service-areas/' },
              {
                labelEn: corridor.shortLinkLabelEn,
                labelUr: corridor.shortLinkLabelUr,
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p
                  className={`text-xs font-semibold text-amber-400 tracking-wide ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {enhancement
                    ? isUrdu
                      ? enhancement.directionLabelUr
                      : enhancement.directionLabelEn
                    : isUrdu
                    ? corridor.badgeUr
                    : corridor.badgeEn}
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
                  <span>
                    {enhancement
                      ? isUrdu
                        ? enhancement.directionIntentUr
                        : enhancement.directionIntentEn
                      : isUrdu
                      ? corridor.twoWayNoteUr
                      : corridor.twoWayNoteEn}
                  </span>
                </p>
              </div>

              {/* Route Specs + Action Buttons */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                      <RouteIcon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{isUrdu ? 'ہائی وے روٹ' : 'Highway'}</span>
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
                      <span>{isUrdu ? 'متوقع سفر' : 'Transit'}</span>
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
                      <span>{isUrdu ? 'فاصلہ / کوریج' : 'Distance'}</span>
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

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={bookingUrl}
                    state={bookingState}
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm shadow-sm transition-colors whitespace-nowrap shrink-0 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <span>
                      {isUrdu ? 'اس روٹ کا کرایہ پوچھیں' : 'Book This Route'}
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
                    <span>{isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span>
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

            {/* Hero Image Card */}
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
                      className={`text-xs font-bold text-amber-400 leading-snug ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu ? corridor.shortLinkLabelUr : corridor.shortLinkLabelEn}
                    </p>
                    <p
                      className={`text-xs text-slate-300 leading-snug mt-0.5 tabular-nums ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      {isUrdu
                        ? `${corridor.transitUr} · صرف مکمل گاڑی`
                        : `${corridor.transitEn} · Dedicated FTL only`}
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

      {/* 2. Unique Route Intelligence: Pickup/Drop Split, Operational Note & Cargo */}
      <section className="py-10 sm:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Embedded Samundri Map Panel only on the actual Samundri HQ corridor page */}
          {corridor.slug === 'goods-transport-faisalabad-samundri' && (
            <SamundriLocationPanel compact headingAs="h2" />
          )}

          {/* Unique Corridor Operational Note */}
          {enhancement && (
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center flex-shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className={`space-y-1 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  {isUrdu ? enhancement.corridorNoteTitleUr : enhancement.corridorNoteTitleEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {isUrdu ? enhancement.corridorNoteBodyUr : enhancement.corridorNoteBodyEn}
                </p>
              </div>
            </div>
          )}

          {/* Pickup Areas & Drop-Off Areas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-700 flex-shrink-0" />
                <h2
                  className={`text-lg sm:text-xl font-black text-slate-950 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  {isUrdu ? 'پک اپ اور ڈراپ آف علاقے' : 'Pickup & Drop-Off Areas'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h3 className={`text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? 'لوڈنگ (پک اپ) پوائنٹس' : 'Pickup Areas'}
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {pickupAreas.map((point, idx) => (
                      <li key={idx} className={`flex items-start gap-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                        <span className="text-blue-600 font-bold" aria-hidden="true">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {dropAreas.length > 0 && (
                  <div>
                    <h3 className={`text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'ان لوڈنگ (ڈراپ آف) علاقے' : 'Drop-Off Areas'}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {dropAreas.map((point, idx) => (
                        <li key={idx} className={`flex items-start gap-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                          <span className="text-emerald-600 font-bold" aria-hidden="true">·</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-amber-600 flex-shrink-0" />
                  <h2
                    className={`text-lg sm:text-xl font-black text-slate-950 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    {isUrdu ? corridor.highlightsTitleUr : corridor.highlightsTitleEn}
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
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

      {/* 3. Corridor-Unique Editorial Sections */}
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

          {deepGuide && (
            <article
              data-reveal=""
              className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-sm space-y-6"
            >
              <div className="space-y-2">
                <p className={`text-xs font-bold uppercase tracking-wider text-amber-400 ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
                  {isUrdu ? 'روٹ آپریشنز اور کرایہ گائیڈ' : 'Route Operations & Freight Planning'}
                </p>
                <h2 className={`text-xl sm:text-2xl font-black text-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu
                    ? `${corridor.shortLinkLabelUr}: سیزن، لوڈنگ ہدایات اور کرایہ عوامل`
                    : `${corridor.shortLinkLabelEn}: Seasonal Demand, Loading Tips & Rate Factors`}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-slate-800/70 border border-slate-700/80 p-4 space-y-2">
                  <h3 className={`text-sm font-bold text-amber-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? 'سیزنل مال برداری کا رجحان' : 'Seasonal Cargo Demand'}
                  </h3>
                  <p className={`text-xs sm:text-sm text-slate-200 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? deepGuide.seasonalDemandUr : deepGuide.seasonalDemandEn}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-800/70 border border-slate-700/80 p-4 space-y-2">
                  <h3 className={`text-sm font-bold text-emerald-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? 'اس روٹ پر کرایہ کن باتوں پر طے ہوتا ہے' : 'What Drives the PKR Rate on This Lane'}
                  </h3>
                  <p className={`text-xs sm:text-sm text-slate-200 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {isUrdu ? deepGuide.rateFactorsUr : deepGuide.rateFactorsEn}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 sm:p-5 space-y-3">
                <h3 className={`text-sm font-bold text-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? 'ڈسپیچ سے پہلے عملی ہدایات' : 'Practical Dispatch & Loading Tips'}
                </h3>
                <ul className="space-y-2">
                  {(isUrdu ? deepGuide.loadingTipsUr : deepGuide.loadingTipsEn).map((tip, tIdx) => (
                    <li
                      key={tIdx}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed ${
                        isUrdu ? 'font-urdu' : 'font-sans'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 4. Curated Suitable Trucks From Exact 9-Vehicle Fleet (No Dumping All 8) */}
      <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className={`text-xs font-semibold text-amber-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu ? 'اس روٹ کے لیے موزوں گاڑیاں' : 'Suitable Vehicles for This Route'}
              </p>
              <h2
                className={`text-2xl sm:text-3xl font-black text-slate-950 text-balance ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                {isUrdu ? corridor.fleetHeadingUr : corridor.fleetHeadingEn}
              </h2>
            </div>

            <Link
              to="/fleet/"
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-600 whitespace-nowrap shrink-0 ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              <span>{isUrdu ? 'تمام 9 گاڑیاں دیکھیں' : 'Compare all 9 trucks'}</span>
              <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          {/* Lead Recommended Truck */}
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
                  {isUrdu ? 'تجویز کردہ گاڑی' : 'Lead Recommendation'} ·{' '}
                  {leadTruck.capacity !== '—'
                    ? `${isUrdu ? leadTruck.capacityUrdu : leadTruck.capacity} · `
                    : ''}
                  {isUrdu ? leadTruck.dimensionsUrdu : leadTruck.dimensions}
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
                  to={bookingUrl}
                  state={bookingState}
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <span>
                    {isUrdu
                      ? `${leadTruck.nameUrdu} کا کوٹ لیں`
                      : `Quote ${leadTruck.nameEnglish}`}
                  </span>
                  <ArrowRight
                    className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Curated 2–3 Supporting Alternatives */}
          <div
            className={`grid grid-cols-1 ${
              supportingTrucks.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
            } gap-5`}
          >
            {supportingTrucks.map((truck, idx) => (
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
                      {truck.capacity !== '—'
                        ? `${isUrdu ? truck.capacityUrdu : truck.capacity} · `
                        : ''}
                      {isUrdu ? truck.dimensionsUrdu : truck.dimensions}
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
                    to={buildBookingUrl({ ...bookingState, vehicleId: truck.id })}
                    state={{ ...bookingState, vehicleId: truck.id }}
                    className={`btn-animated w-full inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors whitespace-nowrap shrink-0 ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    }`}
                  >
                    <span>
                      {isUrdu
                        ? `${truck.nameUrdu} کا کوٹ لیں`
                        : `Quote ${truck.nameEnglish}`}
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

      {/* 5. Route-Unique FAQ Accordion */}
      <section className="py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <p className={`text-xs font-semibold text-blue-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu ? 'روٹ کے سوالات' : 'Route FAQs'}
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

      {/* 6. Related Corridors & Internal Cross-Links */}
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
                  ? 'متعلقہ روٹس اور واپسی لوڈ'
                  : 'Related Corridors & Backhaul Routes'}
              </h2>
              <p
                className={`text-xs sm:text-sm text-slate-600 mt-1 ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                {isUrdu
                  ? 'سمندری ہیڈ آفس اور 42 سے زائد شہروں کے درمیان دیگر مخصوص روٹس دیکھیں۔'
                  : 'Explore neighboring Punjab towns and national backhaul lanes served with full dedicated trucks.'}
              </p>
            </div>
            <Link
              to="/service-areas/"
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-600 whitespace-nowrap shrink-0 ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              <span>{isUrdu ? 'تمام شہر و روٹس' : 'All 42+ Service Areas'}</span>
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
                  <span>{isUrdu ? 'روٹ دیکھیں' : 'View route'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/motorway-road-conditions-pakistan/"
            className={`mt-6 flex items-center justify-between gap-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-white px-5 py-4 transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}
          >
            <span className="text-xs sm:text-sm font-bold leading-relaxed">
              {isUrdu
                ? 'روانگی سے پہلے موٹروے اور سڑکوں کی صورتحال چیک کریں — NHMP سرکاری اپڈیٹ، دھند کا خطرہ اور خبریں'
                : 'Before dispatch, check motorway & road conditions — official NHMP status, fog risk and news'}
            </span>
            <ArrowRight className={`w-4 h-4 flex-shrink-0 text-amber-400 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </section>
    </div>
  );
};
