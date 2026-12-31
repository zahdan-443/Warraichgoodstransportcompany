import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CloudFog,
  ExternalLink,
  Info,
  MessageCircle,
  Newspaper,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/companyData';
import {
  fetchGeoRoadAlerts,
  fetchMetarObservations,
  fetchOfficialRoadConditions,
  formatMetarObsTime,
  formatPktTime,
  isOfficialDataStale,
  METAR_STALE_MINUTES,
  METAR_STATIONS,
  metarObsAgeMinutes,
  NHMP_ADVISORY_URL,
  NHMP_HELPLINE,
  ROAD_PAGE_URL,
  type MetarObservation,
  type NewsRoadAlert,
  type OfficialFetchResult,
  type OfficialRoadStatus,
} from '../lib/roadConditions';

type LoadState<T> =
  | { phase: 'loading' }
  | { phase: 'ready'; value: T }
  | { phase: 'failed' };

const STATUS_LABEL: Record<OfficialRoadStatus, { en: string; ur: string }> = {
  open: { en: 'Open', ur: 'کھلا ہے' },
  partially_open: { en: 'Partially open', ur: 'جزوی طور پر کھلا' },
  closed: { en: 'Closed', ur: 'بند ہے' },
  heavy_vehicles_restricted: {
    en: 'Heavy vehicles restricted',
    ur: 'بھاری گاڑیوں پر پابندی',
  },
  unknown: { en: 'Status not confirmed', ur: 'صورتحال کنفرم نہیں' },
};

const STATUS_BADGE: Record<OfficialRoadStatus, string> = {
  open: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  partially_open: 'bg-amber-100 text-amber-900 border-amber-300',
  closed: 'bg-red-100 text-red-800 border-red-300',
  heavy_vehicles_restricted: 'bg-amber-100 text-amber-900 border-amber-300',
  unknown: 'bg-slate-100 text-slate-700 border-slate-300',
};

export const RoadConditionsPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';
  const alignClass = isUrdu ? 'text-right' : 'text-left';

  const [official, setOfficial] = useState<LoadState<OfficialFetchResult>>({
    phase: 'loading',
  });
  const [metar, setMetar] = useState<
    LoadState<Record<string, MetarObservation>>
  >({ phase: 'loading' });
  const [news, setNews] = useState<LoadState<NewsRoadAlert[]>>({
    phase: 'loading',
  });
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setOfficial({ phase: 'loading' });
    setMetar({ phase: 'loading' });
    setNews({ phase: 'loading' });
    fetchOfficialRoadConditions().then((result) => {
      if (!cancelled) setOfficial({ phase: 'ready', value: result });
    });
    fetchMetarObservations().then((map) => {
      if (cancelled) return;
      setMetar(map ? { phase: 'ready', value: map } : { phase: 'failed' });
    });
    fetchGeoRoadAlerts().then((alerts) => {
      if (cancelled) return;
      setNews(
        alerts ? { phase: 'ready', value: alerts } : { phase: 'failed' }
      );
    });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const shareText = isUrdu
    ? `موٹروے اور سڑکوں کی صورتحال — روانگی سے پہلے چیک کریں: ${ROAD_PAGE_URL}`
    : `Motorway & road conditions Pakistan — check before dispatch: ${ROAD_PAGE_URL}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const whatsappBookingUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    isUrdu
      ? 'السلام علیکم وڑائچ گڈز! مجھے مکمل گاڑی (FTL) بکنگ کے لیے روٹ اور لوڈ تفصیلات بھیجنی ہیں۔'
      : 'Hello Warraich Goods! I want to share route and load details for a dedicated full-truck (FTL) booking.'
  )}`;

  const officialData =
    official.phase === 'ready' && official.value.state === 'ok'
      ? official.value.data
      : null;
  const officialStale = officialData ? isOfficialDataStale(officialData) : false;
  const isReported = officialData?.sourceType === 'reported';

  const fogChecklist: { en: string; ur: string }[] = [
    {
      en: 'Check NHMP advisory and call 130 before entering the motorway — fog closures can change within an hour.',
      ur: 'موٹروے میں داخلے سے پہلے NHMP ایڈوائزری دیکھیں اور 130 پر کال کریں — دھند کی بندش ایک گھنٹے میں بدل سکتی ہے۔',
    },
    {
      en: 'Delay dispatch of loaded trucks in dense fog where possible; a late start is cheaper than a pile-up or a night stuck at an interchange.',
      ur: 'شدید دھند میں لوڈ گاڑی کی روانگی ممکن ہو تو مؤخر کریں؛ دیر سے روانگی حادثے یا انٹرچینج پر رات گزارنے سے سستی ہے۔',
    },
    {
      en: 'Keep headlights and fog lamps on, hazard lights only when stopped, and double the following distance for loaded vehicles.',
      ur: 'ہیڈ لائٹس اور فوگ لیمپ آن رکھیں، ہیزرڈ لائٹس صرف رکنے پر، اور لوڈ گاڑی کے لیے فاصلہ دوگنا رکھیں۔',
    },
    {
      en: 'Secure tarpaulin and load before departure — sudden braking in fog shifts loose cargo.',
      ur: 'روانگی سے پہلے ترپال اور لوڈ مضبوط باندھیں — دھند میں اچانک بریک سے ڈھیلا سامان سرک جاتا ہے۔',
    },
    {
      en: 'Share live location on WhatsApp and agree a check-in time, so the receiver can plan unloading around delays.',
      ur: 'واٹس ایپ پر لائیو لوکیشن شیئر کریں اور چیک اِن وقت طے کریں تاکہ وصول کنندہ تاخیر کے حساب سے ان لوڈنگ پلان کر سکے۔',
    },
    {
      en: 'Keep fuel, water and warm clothing for driver and helper in case of long interchange queues.',
      ur: 'انٹرچینج پر لمبی قطار کی صورت میں ڈرائیور اور ہیلپر کے لیے فیول، پانی اور گرم کپڑے ساتھ رکھیں۔',
    },
  ];

  return (
    <div className="motion-page" data-reveal="fade-up">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          {
            labelEn: 'Motorway & Road Conditions',
            labelUr: 'موٹروے اور سڑکوں کی صورتحال',
          },
        ]}
      />

      {/* Hero */}
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className={`${fontClass} ${alignClass} max-w-3xl`}>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400">
              {isUrdu
                ? 'M-3 · M-4 پہلے — پھر M-2، M-5، M-1 اور N-5'
                : 'M-3 · M-4 first — then M-2, M-5, M-1 & N-5'}
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-black leading-snug">
              {isUrdu
                ? 'موٹروے اور سڑکوں کی صورتحال — پاکستان'
                : 'Motorway & Road Conditions Pakistan'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {isUrdu
                ? 'لوڈ گاڑی روانہ کرنے سے پہلے سرکاری صورتحال، دھند کا خطرہ اور تازہ خبریں ایک ہی صفحے پر دیکھیں۔ سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ، مرید والا، کھدر والا اور قریبی شہروں سے مکمل گاڑی (FTL) لوڈنگ کے لیے یہ صفحہ ڈسپیچ سے پہلے چیک کریں۔'
                : 'Check official status, fog risk and fresh news on one page before dispatching a loaded truck. Built for dedicated full-truckload (FTL) dispatch from Samundri, Dijkot, Gojra, Tandlianwala, Mureedwala, Khiderwala and nearby cities.'}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={NHMP_ADVISORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 text-xs sm:text-sm transition-colors ${fontClass}`}
            >
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>{isUrdu ? 'NHMP سرکاری ایڈوائزری' : 'NHMP Official Advisory'}</span>
              <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
            </a>
            <a
              href={`tel:${NHMP_HELPLINE}`}
              className={`inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors ${fontClass}`}
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>
                {isUrdu ? 'NHMP ہیلپ لائن 130' : 'NHMP Helpline 130'}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setRefreshKey((k) => k + 1)}
              className={`inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${fontClass}`}
            >
              <RefreshCw className="w-4 h-4 flex-shrink-0" />
              <span>{isUrdu ? 'تازہ کریں' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 1. Official status */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass} ${alignClass}`}
          >
            {isReported
              ? isUrdu
                ? 'رپورٹ شدہ صورتحال — سرکاری نہیں'
                : 'Reported Status — Not Official'
              : isUrdu
                ? 'سرکاری صورتحال (تصدیق شدہ)'
                : 'Official Status (Verified)'}
          </h2>
          <p className={`mt-1 text-xs sm:text-sm text-slate-600 ${fontClass} ${alignClass}`}>
            {isReported
              ? isUrdu
                ? 'یہ اپڈیٹ تازہ خبروں کے کم از کم دو ذرائع سے ملتی جلتی ہے، سرکاری NHMP تصدیق نہیں۔ روانگی سے پہلے NHMP ایڈوائزری یا 130 سے ضرور کنفرم کریں۔'
                : 'Reported — not official: at least two fresh news sources agree, but this is not NHMP-verified. Confirm on the NHMP advisory or helpline 130 before dispatch.'
              : isUrdu
                ? 'یہ سیکشن سرکاری ذریعے سے تصدیق شدہ اپڈیٹ دکھاتا ہے۔ حتمی اتھارٹی NHMP اور ہیلپ لائن 130 ہے۔'
                : 'This section shows updates verified from an official source. NHMP and helpline 130 remain the final authority.'}
          </p>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            {official.phase === 'loading' && (
              <p className={`text-sm text-slate-600 ${fontClass} ${alignClass}`}>
                {isUrdu ? 'سرکاری اپڈیٹ لوڈ ہو رہی ہے…' : 'Loading official update…'}
              </p>
            )}

            {official.phase === 'ready' && !officialData && (
              <div className={`${fontClass} ${alignClass}`}>
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-950">
                      {isUrdu
                        ? 'ابھی کوئی تصدیق شدہ سرکاری اپڈیٹ شائع نہیں'
                        : 'No verified official update published yet'}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isUrdu
                        ? 'روانگی سے پہلے NHMP ٹریول ایڈوائزری دیکھیں یا 130 پر کال کر کے اپنے روٹ (M-3/M-4، M-2، M-5، M-1، N-5) کی صورتحال کنفرم کریں۔ نیچے دھند کا خطرہ اور خبریں صرف رہنمائی کے لیے ہیں، سرکاری بندش نہیں۔'
                        : 'Before dispatch, check the NHMP travel advisory or call 130 to confirm your route (M-3/M-4, M-2, M-5, M-1, N-5). The fog-risk and news sections below are guidance only, not an official closure.'}
                    </p>
                    <a
                      href={NHMP_ADVISORY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-600"
                    >
                      <span>nhmp.gov.pk/travel-advisory</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {officialData && (
              <div className={`${fontClass} ${alignClass}`}>
                {isReported && (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-orange-300 bg-orange-50 px-4 py-3">
                    <AlertTriangle className="w-5 h-5 text-orange-700 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-bold text-orange-900 leading-relaxed">
                      {isUrdu
                        ? 'رپورٹ شدہ — سرکاری نہیں۔ روانگی سے پہلے NHMP 130 سے کنفرم کریں۔'
                        : 'Reported — not official, confirm NHMP 130 before dispatch.'}
                      {officialData.headline ? ` ${officialData.headline}` : ''}
                    </p>
                  </div>
                )}
                {officialStale && (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">
                    <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
                      {isReported
                        ? isUrdu
                          ? 'انتباہ: یہ رپورٹ شدہ اپڈیٹ پرانی ہو چکی ہے (3 گھنٹے سے زیادہ پرانے ذرائع یا میعاد ختم)۔ NHMP ایڈوائزری یا 130 سے تازہ صورتحال کنفرم کریں۔'
                          : 'Warning: this reported update is stale (sources over 3 hours old, or past expiry). Confirm the current status on the NHMP advisory or helpline 130.'
                        : isUrdu
                          ? 'انتباہ: یہ اپڈیٹ پرانی ہو سکتی ہے (90 منٹ سے زیادہ وقت سے دوبارہ تصدیق نہیں ہوئی یا میعاد ختم ہو چکی ہے)۔ روانگی سے پہلے NHMP ایڈوائزری یا 130 سے تازہ صورتحال کنفرم کریں۔'
                          : 'Warning: this update may be stale (not re-verified within 90 minutes, or past its expiry). Confirm the current status on the NHMP advisory or helpline 130 before dispatch.'}
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-black ${STATUS_BADGE[officialData.status]}`}
                  >
                    {isUrdu
                      ? STATUS_LABEL[officialData.status].ur
                      : STATUS_LABEL[officialData.status].en}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-950">
                    {officialData.road} — {officialData.section}
                    {officialData.direction ? ` (${officialData.direction})` : ''}
                  </h3>
                </div>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm">
                  {officialData.reason && (
                    <div>
                      <dt className="font-bold text-slate-500">
                        {isUrdu ? 'وجہ' : 'Reason'}
                      </dt>
                      <dd className="text-slate-800 mt-0.5">{officialData.reason}</dd>
                    </div>
                  )}
                  {officialData.heavyVehicleRestriction && (
                    <div>
                      <dt className="font-bold text-slate-500">
                        {isUrdu ? 'بھاری گاڑیوں کی پابندی' : 'Heavy-vehicle restriction'}
                      </dt>
                      <dd className="text-slate-800 mt-0.5">
                        {officialData.heavyVehicleRestriction}
                      </dd>
                    </div>
                  )}
                  {officialData.freightImpact && (
                    <div>
                      <dt className="font-bold text-slate-500">
                        {isUrdu ? 'مال برداری پر اثر' : 'Freight impact'}
                      </dt>
                      <dd className="text-slate-800 mt-0.5">
                        {officialData.freightImpact}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-bold text-slate-500">
                      {isUrdu ? 'آخری تصدیق (PKT)' : 'Last verified (PKT)'}
                    </dt>
                    <dd className="text-slate-800 mt-0.5 tabular-nums">
                      {formatPktTime(officialData.lastVerifiedAt, isUrdu) ||
                        officialData.lastVerifiedAt}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-slate-500">
                      {isReported
                        ? isUrdu
                          ? 'رپورٹ کا وقت (PKT)'
                          : 'Reported time (PKT)'
                        : isUrdu
                          ? 'سرکاری وقت (PKT)'
                          : 'Official time (PKT)'}
                    </dt>
                    <dd className="text-slate-800 mt-0.5 tabular-nums">
                      {formatPktTime(officialData.officialAt, isUrdu) ||
                        officialData.officialAt}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-slate-500">
                      {isUrdu ? 'ذریعہ' : 'Source'}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={officialData.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-600"
                      >
                        <span>{officialData.sourceName}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>
                {isReported && officialData.reportedSources && (
                  <div className="mt-4">
                    <p className="text-xs sm:text-sm font-bold text-slate-500">
                      {isUrdu ? 'رپورٹ کے ذرائع' : 'Reported sources'}
                    </p>
                    <ul className="mt-1.5 space-y-1.5">
                      {officialData.reportedSources.map((s) => (
                        <li key={`${s.name}-${s.url}`} className="text-xs sm:text-sm">
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-600"
                          >
                            <span>{s.name}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <span className="text-slate-600 tabular-nums">
                            {' — '}
                            {formatPktTime(s.publishedAt, isUrdu) || s.publishedAt} PKT
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. METAR fog risk */}
      <section className="py-10 sm:py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-start gap-3 ${isUrdu ? 'flex-row-reverse' : ''}`}>
            <CloudFog className="w-6 h-6 text-slate-700 flex-shrink-0 mt-1" />
            <div className={`${fontClass} ${alignClass}`}>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                {isUrdu
                  ? 'دھند / حدِ نگاہ کا خطرہ (METAR سینسر)'
                  : 'Fog / Visibility Risk (METAR Sensors)'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isUrdu
                  ? 'یہ ایئرپورٹ گراؤنڈ سینسرز کی حدِ نگاہ ہے — صرف دھند کے خطرے کا اشارہ، سرکاری بندش نہیں۔ بندش کا فیصلہ صرف NHMP کرتا ہے؛ روانگی سے پہلے 130 کنفرم کریں۔'
                  : 'Airport ground-sensor visibility — a fog-risk signal only, never an official closure. Only NHMP decides closures; confirm on 130 before dispatch.'}
              </p>
            </div>
          </div>

          {metar.phase === 'loading' && (
            <p className={`mt-5 text-sm text-slate-600 ${fontClass} ${alignClass}`}>
              {isUrdu ? 'سینسر ڈیٹا لوڈ ہو رہا ہے…' : 'Loading sensor data…'}
            </p>
          )}
          {metar.phase === 'failed' && (
            <p className={`mt-5 text-sm text-slate-600 ${fontClass} ${alignClass}`}>
              {isUrdu
                ? 'سینسر ڈیٹا اس وقت دستیاب نہیں۔ NHMP ایڈوائزری یا 130 سے صورتحال کنفرم کریں۔'
                : 'Sensor data is unavailable right now. Confirm conditions via the NHMP advisory or helpline 130.'}
            </p>
          )}
          {metar.phase === 'ready' && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {METAR_STATIONS.map((station) => {
                const obs = metar.value[station.icao];
                const obsAgeMinutes = obs ? metarObsAgeMinutes(obs.obsTimeCode) : null;
                const isStale =
                  obsAgeMinutes !== null && obsAgeMinutes > METAR_STALE_MINUTES;
                const severity = isStale ? null : obs?.fogSeverity ?? null;
                const badge =
                  severity === 'dense_fog_alert'
                    ? 'bg-red-100 text-red-800 border-red-300'
                    : severity === 'mist_caution'
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : severity === 'none'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-slate-100 text-slate-600 border-slate-300';
                const badgeLabel =
                  severity === 'dense_fog_alert'
                    ? isUrdu
                      ? 'شدید دھند کا خطرہ'
                      : 'Dense fog risk'
                    : severity === 'mist_caution'
                      ? isUrdu
                        ? 'دھند / کم حدِ نگاہ'
                        : 'Mist / low visibility'
                      : severity === 'none'
                        ? isUrdu
                          ? 'حدِ نگاہ بہتر'
                          : 'Visibility OK'
                        : isStale
                          ? isUrdu
                            ? 'پرانا ڈیٹا — 130 کنفرم کریں'
                            : 'Stale data — confirm on 130'
                          : isUrdu
                            ? 'ڈیٹا نہیں'
                            : 'No data';
                const visLabel =
                  obs && obs.visibilityMeters !== null
                    ? obs.visibilityMeters >= 10000
                      ? isUrdu
                        ? '10 کلومیٹر یا زیادہ'
                        : '10 km or more'
                      : `${(obs.visibilityMeters / 1000).toFixed(1)} km`
                    : '—';
                const obsTime = obs ? formatMetarObsTime(obs.obsTimeCode) : '';
                return (
                  <article
                    key={station.icao}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <div className={`${fontClass} ${alignClass}`}>
                      <p className="text-[11px] font-mono font-bold text-amber-700 tabular-nums">
                        {station.corridors} · {station.icao}
                      </p>
                      <h3 className="mt-1 text-sm sm:text-base font-black text-slate-950">
                        {isUrdu ? station.nameUr : station.nameEn}
                      </h3>
                      <span
                        className={`mt-2.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-black ${badge}`}
                      >
                        {badgeLabel}
                      </span>
                      <dl className="mt-3 space-y-1 text-xs text-slate-600">
                        <div className="flex justify-between gap-2">
                          <dt>{isUrdu ? 'حدِ نگاہ' : 'Visibility'}</dt>
                          <dd className="font-bold text-slate-900 tabular-nums">
                            {visLabel}
                          </dd>
                        </div>
                        {obs && obs.tempC !== null && (
                          <div className="flex justify-between gap-2">
                            <dt>{isUrdu ? 'درجہ حرارت' : 'Temperature'}</dt>
                            <dd className="font-bold text-slate-900 tabular-nums">
                              {obs.tempC}°C
                              {obs.dewPointC !== null
                                ? ` / ${obs.dewPointC}°C`
                                : ''}
                            </dd>
                          </div>
                        )}
                        {obsTime && (
                          <div className="flex justify-between gap-2">
                            <dt>{isUrdu ? 'مشاہدہ وقت' : 'Observed'}</dt>
                            <dd className="font-bold text-slate-900 tabular-nums">
                              {obsTime}
                              {obsAgeMinutes !== null
                                ? isUrdu
                                  ? ` (${obsAgeMinutes} منٹ پہلے)`
                                  : ` (${obsAgeMinutes} min ago)`
                                : ''}
                            </dd>
                          </div>
                        )}
                        {isStale && (
                          <p role="alert" className="pt-1 font-bold text-amber-800">
                            {isUrdu
                              ? 'یہ مشاہدہ پرانا ہے؛ موجودہ حدِ نگاہ اس سے مختلف ہو سکتی ہے۔ روانگی سے پہلے NHMP 130 کنفرم کریں۔'
                              : 'This observation is stale; current visibility may differ. Confirm with NHMP on 130 before dispatch.'}
                          </p>
                        )}
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. News alerts */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-start gap-3 ${isUrdu ? 'flex-row-reverse' : ''}`}>
            <Newspaper className="w-6 h-6 text-slate-700 flex-shrink-0 mt-1" />
            <div className={`${fontClass} ${alignClass}`}>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                {isUrdu ? 'تازہ خبریں (جیو نیوز)' : 'News Alerts (Geo News)'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isUrdu
                  ? 'موٹروے/دھند سے متعلق حالیہ سرخیاں — یہ خبر ہے، سرکاری اعلان نہیں۔ تصدیق NHMP/130 سے کریں۔'
                  : 'Recent motorway/fog headlines — news reporting, not an official announcement. Verify with NHMP/130.'}
              </p>
            </div>
          </div>

          {news.phase === 'loading' && (
            <p className={`mt-5 text-sm text-slate-600 ${fontClass} ${alignClass}`}>
              {isUrdu ? 'خبریں لوڈ ہو رہی ہیں…' : 'Loading news…'}
            </p>
          )}
          {news.phase === 'failed' && (
            <p className={`mt-5 text-sm text-slate-600 ${fontClass} ${alignClass}`}>
              {isUrdu
                ? 'نیوز فیڈ اس وقت دستیاب نہیں۔'
                : 'The news feed is unavailable right now.'}
            </p>
          )}
          {news.phase === 'ready' && news.value.length === 0 && (
            <p className={`mt-5 text-sm text-slate-600 ${fontClass} ${alignClass}`}>
              {isUrdu
                ? 'پچھلے 8 گھنٹوں میں موٹروے/دھند کی کوئی خبر نہیں ملی۔ روانگی سے پہلے پھر بھی 130 کنفرم کریں۔'
                : 'No motorway/fog headline in the last 8 hours. Still confirm on 130 before dispatch.'}
            </p>
          )}
          {news.phase === 'ready' && news.value.length > 0 && (
            <ul className="mt-5 space-y-3">
              {news.value.map((alert, idx) => (
                <li
                  key={`${alert.link}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
                >
                  <div className={`${fontClass} ${alignClass}`}>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-black ${
                        alert.kind === 'closed'
                          ? 'bg-red-100 text-red-800 border-red-300'
                          : alert.kind === 'reopened'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                      }`}
                    >
                      {alert.kind === 'closed'
                        ? isUrdu
                          ? 'خبر: بندش'
                          : 'News: closure'
                        : alert.kind === 'reopened'
                          ? isUrdu
                            ? 'خبر: بحالی'
                            : 'News: reopened'
                          : isUrdu
                            ? 'خبر: ایڈوائزری'
                            : 'News: advisory'}
                    </span>
                    <a
                      href={alert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-sm sm:text-base font-bold text-slate-950 hover:text-blue-700 leading-relaxed"
                    >
                      {alert.title}
                    </a>
                    <p className="mt-1 text-xs text-slate-500 tabular-nums">
                      {isUrdu ? 'جیو نیوز · ' : 'Geo News · '}
                      {formatPktTime(alert.pubDateMs, isUrdu)} PKT
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 4. Freight impact + fog checklist */}
      <section className="py-10 sm:py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className={`${fontClass} ${alignClass}`}>
              <div className={`flex items-center gap-2.5 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <Truck className="w-6 h-6 text-amber-600 flex-shrink-0" />
                <h2 className="text-lg sm:text-xl font-black text-slate-950">
                  {isUrdu ? 'مال برداری پر اثر' : 'Freight Impact'}
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed list-none">
                <li>
                  {isUrdu
                    ? 'M-3/M-4 بندش سمندری سے لاہور، ملتان اور کراچی جانے والے لوڈ کو N-5/GT روڈ یا انتظار پر مجبور کر سکتی ہے — ڈلیوری وقت پہلے سے زیادہ رکھیں۔'
                    : 'An M-3/M-4 closure can push Samundri-area loads for Lahore, Multan and Karachi onto N-5/GT Road or into a wait — allow extra delivery time.'}
                </li>
                <li>
                  {isUrdu
                    ? 'بھاری گاڑیوں کی پابندی میں مکمل گاڑی (FTL) لوڈ انٹرچینج پر رک سکتا ہے؛ لوڈنگ وقت اسی حساب سے طے کریں اور وصول کنندہ کو پہلے بتائیں۔'
                    : 'During heavy-vehicle restrictions a full-truckload (FTL) can be held at the interchange; plan loading time around it and warn the receiver early.'}
                </li>
                <li>
                  {isUrdu
                    ? 'دھند کے موسم میں صبح سویرے روانگی کے بجائے حدِ نگاہ بہتر ہونے پر روانگی اکثر مجموعی طور پر تیز اور محفوظ رہتی ہے۔'
                    : 'In fog season, departing after visibility improves is often faster overall — and safer — than a pre-dawn start.'}
                </li>
                <li>
                  {isUrdu
                    ? 'واپسی لوڈ (بیک ہال) کے لیے بھی یہی چیک کریں: خالی گاڑی کو بند روٹ پر بھیجنے سے فیول اور وقت ضائع ہوتا ہے۔'
                    : 'Check the same for return/backhaul loads: sending an empty truck onto a closed route wastes fuel and a day.'}
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/booking/"
                  className="btn-animated inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 text-xs sm:text-sm transition-colors"
                >
                  <span>{isUrdu ? 'بکنگ / کوٹ' : 'Booking / Quote'}</span>
                  <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                </Link>
                <Link
                  to="/service-areas/"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors"
                >
                  <span>{isUrdu ? 'روٹس و شہر' : 'Routes & Cities'}</span>
                </Link>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className={`${fontClass} ${alignClass}`}>
              <div className={`flex items-center gap-2.5 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <h2 className="text-lg sm:text-xl font-black text-slate-950">
                  {isUrdu
                    ? 'لوڈ گاڑی کے لیے دھند چیک لسٹ'
                    : 'Fog Checklist for Loaded Trucks'}
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed list-none">
                {fogChecklist.map((item, idx) => (
                  <li key={idx} className={`flex items-start gap-2.5 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{isUrdu ? item.ur : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Share / booking / disclaimer */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-950 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className={`${fontClass} ${alignClass} max-w-2xl`}>
              <h2 className="text-lg sm:text-xl font-black">
                {isUrdu
                  ? 'روانگی سے پہلے یہ صفحہ ڈرائیور کو بھیجیں'
                  : 'Send this page to your driver before dispatch'}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isUrdu
                  ? 'مکمل گاڑی (FTL) بکنگ کے لیے روٹ اور لوڈ تفصیلات واٹس ایپ پر بھیجیں؛ کرایہ تفصیلات دیکھ کر کنفرم کیا جاتا ہے۔'
                  : 'For a dedicated full-truckload (FTL) booking, send route and load details on WhatsApp; the rate is confirmed after checking the details.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 flex-shrink-0">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black px-5 py-2.5 text-xs sm:text-sm transition-colors ${fontClass}`}
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                <span>{isUrdu ? 'واٹس ایپ پر شیئر' : 'Share on WhatsApp'}</span>
              </a>
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors ${fontClass}`}
              >
                <Truck className="w-4 h-4 flex-shrink-0" />
                <span>{isUrdu ? 'واٹس ایپ بکنگ' : 'WhatsApp Booking'}</span>
              </a>
            </div>
          </div>

          <p
            className={`mt-6 text-[11px] sm:text-xs text-slate-500 leading-relaxed ${fontClass} ${alignClass}`}
          >
            {isUrdu
              ? 'دستبرداری: یہ صفحہ رہنمائی کے لیے ہے۔ موٹروے بندش/بحالی کی سرکاری اتھارٹی صرف نیشنل ہائی ویز اینڈ موٹروے پولیس (NHMP) ہے — تازہ صورتحال کے لیے nhmp.gov.pk/travel-advisory دیکھیں یا ہیلپ لائن 130 پر کال کریں۔ METAR سینسر اور خبریں سرکاری اعلان نہیں ہیں۔'
              : 'Disclaimer: this page is guidance only. The official authority for motorway closures/reopenings is the National Highways & Motorway Police (NHMP) — check nhmp.gov.pk/travel-advisory or call helpline 130 for the current status. METAR sensors and news headlines are not official announcements.'}
          </p>
        </div>
      </section>
    </div>
  );
};
