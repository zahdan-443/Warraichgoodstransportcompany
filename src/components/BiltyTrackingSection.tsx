import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  Loader2,
  ArrowRight, 
  ShieldCheck,
  Navigation,
  Scale,
  Clock,
  Truck,
  Calendar,
  Package,
  FileCheck2,
  Lock
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { verifyBiltyRecord, normalizeBiltyNo, VerificationResult, PublicBiltyRecord } from '../lib/firebase';
import { getAssetUrl } from '../utils/assetPath';
import { MOTION_CONFIG } from '../config/motionConfig';
import { trackEvent } from '../utils/analytics';

interface BiltyTrackingSectionProps {
  condensed?: boolean;
  headingAs?: 'h1' | 'h2';
}

export const BiltyTrackingSection: React.FC<BiltyTrackingSectionProps> = ({ condensed = false, headingAs = 'h2' }) => {
  const HeadingTag = headingAs;
  const SubHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';
  const ItemHeadingTag = headingAs === 'h1' ? 'h3' : 'h4';
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].tracking;

  const [searchParams] = useSearchParams();
  const [inputBilty, setInputBilty] = useState<string>('');
  const [activeReference, setActiveReference] = useState<string>('');

  // Verification states
  const [loading, setLoading] = useState<boolean>(false);
  const [verifiedRecord, setVerifiedRecord] = useState<PublicBiltyRecord | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState<string>('');
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const lastLookupAtRef = useRef<number>(0);

  // Parse QR Code URL parameters automatically on load
  // Supports: ?page=verify&bilty=WGT-1234 or ?bilty=WGT-1234
  useEffect(() => {
    const pageParam = searchParams.get('page');
    const biltyParam = searchParams.get('bilty') || searchParams.get('id') || searchParams.get('biltyNo');

    if (biltyParam || (pageParam === 'verify' && biltyParam)) {
      const targetBilty = biltyParam || '';
      setInputBilty(targetBilty);
      handlePerformVerification(targetBilty, true);
    }
  }, [searchParams]);

  const handlePerformVerification = async (codeToVerify: string, bypassThrottle = false) => {
    const cleaned = normalizeBiltyNo(codeToVerify).slice(0, 64);

    if (!cleaned || !/^[A-Z0-9_-]{3,64}$/.test(cleaned)) {
      setValidationError(
        language === 'ur'
          ? 'براہِ کرم درست بلٹی نمبر درج کریں (کم از کم 3 حروف یا ہندسے، مثال: WGT-1024)۔'
          : 'Please enter a valid bilty reference (3-64 letters, digits, hyphens, or underscores, e.g. WGT-1024).'
      );
      return;
    }

    if (!bypassThrottle) {
      if (honeypot.trim().length > 0) {
        return;
      }
      const now = Date.now();
      if (now - lastLookupAtRef.current < 2000) {
        setValidationError(
          language === 'ur'
            ? 'براہِ کرم اگلی تصدیق سے پہلے 2 سیکنڈ انتظار کریں۔'
            : 'Please wait a couple of seconds before checking another bilty.'
        );
        return;
      }
      lastLookupAtRef.current = now;
    }

    setValidationError(null);
    setActiveReference(cleaned);
    setLoading(true);
    setHasSearched(true);
    setVerifiedRecord(null);
    setNotFound(false);
    setErrorMessage(null);

    try {
      const result: VerificationResult = await verifyBiltyRecord(cleaned);
      trackEvent('bilty_verification_lookup', { status: result.status });

      if (result.status === 'VERIFIED') {
        setVerifiedRecord(result.record);
      } else if (result.status === 'NOT_FOUND') {
        setNotFound(true);
      } else {
        setErrorMessage(result.message);
      }
    } catch {
      setErrorMessage(
        language === 'ur'
          ? 'تصدیق ممکن نہیں ہو سکی — براہ کرم دوبارہ کوشش کریں'
          : 'Unable to Verify — Please Try Again'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handlePerformVerification(inputBilty, false);
  };

  const corridorsList = [
    {
      corridorUr: 'پنجاب ⇋ کراچی پورٹ (KPT / QICT)',
      corridorEn: 'Punjab ⇋ Karachi Port Hubs',
      highwayUr: 'براستہ M-4، M-5 سکھر ملتان موٹروے و نیشنل ہائی وے',
      highwayEn: 'Via M-4, M-5 Motorway & N-5 National Highway',
      transitUr: '24 تا 30 گھنٹے (نان اسٹاپ ایکسپریس FTL)',
      transitEn: '24 - 30 Hours (Dedicated FTL)',
      tagUr: 'بندرگاہ روٹ',
      tagEn: 'Port Hub',
      tagColor: 'bg-blue-100 text-blue-900 border-blue-200',
    },
    {
      corridorUr: 'لاہور ⇋ شیخوپورہ، فیصل آباد و گوجرانوالہ',
      corridorEn: 'Lahore ⇋ Faisalabad & Gujranwala Belts',
      highwayUr: 'براستہ M-3 و M-2 موٹروے کوریڈور',
      highwayEn: 'Via M-3 & M-2 Motorway Corridors',
      transitUr: '3 تا 4 گھنٹے (سیم ڈے ڈلیوری)',
      transitEn: '3 - 4 Hours (Same-Day Transit)',
      tagUr: 'انڈسٹریل روٹ',
      tagEn: 'Industrial',
      tagColor: 'bg-slate-100 text-slate-800 border-slate-200',
    },
    {
      corridorUr: 'وسطی پنجاب ⇋ راولپنڈی، اسلام آباد و پشاور',
      corridorEn: 'Central Punjab ⇋ Rawalpindi, Islamabad & KPK',
      highwayUr: 'براستہ M-4 تا M-2 موٹروے و ایم-1 برہان / پشاور کوریڈور',
      highwayEn: 'Via M-4, M-2 & M-1 Motorway Corridors',
      transitUr: '6 تا 8 گھنٹے (اسلام آباد) | 10 تا 12 گھنٹے (پشاور)',
      transitEn: '6 - 8 Hrs (Islamabad) | 10 - 12 Hrs (Peshawar)',
      tagUr: 'ناردرن ہب',
      tagEn: 'Northern Hub',
      tagColor: 'bg-amber-100 text-amber-900 border-amber-200',
    },
    {
      corridorUr: 'پنجاب ⇋ ملتان، بہاولپور، صادق آباد و سندھ',
      corridorEn: 'Punjab ⇋ Multan, Sadiqabad & Upper Sindh',
      highwayUr: 'براستہ M-4 و M-5 موٹروے ڈائریکٹ لنک',
      highwayEn: 'Via M-4 & M-5 Motorway Direct Link',
      transitUr: '3 تا 5 گھنٹے (ملتان/بہاولپور) | 8 تا 10 گھنٹے (سکھر)',
      transitEn: '3 - 5 Hrs (Multan) | 8 - 10 Hrs (Sukkur)',
      tagUr: 'جنوبی کوریڈور',
      tagEn: 'South Lane',
      tagColor: 'bg-slate-100 text-slate-800 border-slate-200',
    },
  ];

  return (
    <section 
      id="tracking" 
      className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div data-reveal="" className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs sm:text-sm font-bold text-blue-900 mb-3 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
            <ShieldCheck className="w-4 h-4 text-blue-700 flex-shrink-0" />
            <span>{language === 'ur' ? 'آن لائن سیکور بلٹی تصدیق و ٹریکنگ' : 'Secure Bilty Verification & Tracking'}</span>
          </div>

          <HeadingTag className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 ${language === 'ur' ? 'font-urdu' : 'font-sans'} tracking-tight`}>
            {language === 'ur' ? 'تصدیق بلٹی و لائیو لوکیشن سروس' : 'Verify Official Bilty Record'}
          </HeadingTag>

          <p className={`mt-2 text-sm sm:text-base text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} max-w-2xl mx-auto`}>
            {language === 'ur'
              ? 'ڈرائیور دوست ایپ سے جاری کردہ بلٹی کا QR کوڈ اسکین کریں یا بلٹی نمبر درج کر کے آفیشل فل ٹرک لوڈ ریکارڈ کی تصدیق کریں۔'
              : 'Scan the QR code printed on your bilty or enter your bilty number below to check your official trip record.'}
          </p>
        </div>

        {/* Search Input Box */}
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-7 mb-8">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            {/* Honeypot anti-spam trap */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="bilty-honeypot">Leave blank</label>
              <input
                id="bilty-honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="relative flex-1">
              <label
                htmlFor="bilty-number-input"
                className={`mb-1.5 block text-sm font-bold text-slate-800 ${language === 'ur' ? 'font-urdu text-right' : 'font-sans text-left'}`}
              >
                {language === 'ur' ? 'بلٹی نمبر' : 'Bilty Number'}
              </label>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Search className="w-5 h-5" />
              </div>
              <input
                id="bilty-number-input"
                type="text"
                value={inputBilty}
                onChange={(e) => {
                  setInputBilty(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                aria-label={language === 'ur' ? 'بلٹی نمبر درج کریں' : 'Enter Bilty Number'}
                aria-invalid={Boolean(validationError)}
                placeholder={t.inputPlaceholder}
                className={`w-full pl-11 pr-4 py-3.5 bg-slate-50 border rounded-lg text-slate-900 text-sm sm:text-base font-mono focus:bg-white focus:outline-none focus:ring-2 transition-colors uppercase placeholder:normal-case placeholder:font-sans placeholder:text-slate-500 ${
                  validationError
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-600'
                    : 'border-slate-300 focus:ring-blue-600 focus:border-blue-600'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn-animated inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold px-7 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-sm ${language === 'ur' ? 'font-urdu' : 'font-sans'} whitespace-nowrap min-h-[48px] cursor-pointer`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{language === 'ur' ? 'تصدیق جاری ہے...' : 'Verifying...'}</span>
                </>
              ) : (
                <>
                  <span>{language === 'ur' ? 'بلٹی تصدیق کریں' : 'Verify Bilty'}</span>
                  <ArrowRight className={`btn-arrow-icon w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
                </>
              )}
            </button>
          </form>
          {validationError && (
            <p role="alert" className={`mt-2.5 text-xs font-semibold text-red-700 ${language === 'ur' ? 'font-urdu' : 'font-sans'} flex items-center gap-1.5`}>
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
              <span>{validationError}</span>
            </p>
          )}
        </div>

        {/* RESULTS SECTION */}
        {hasSearched && (
          <div className="max-w-3xl mx-auto mb-12">

            {/* 1. LOADING STATE WITH SHIMMER */}
            {loading && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden" role="status" aria-live="polite">
                <div className="bg-slate-100 p-5 sm:p-6 border-b border-slate-200 flex items-center gap-3">
                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-3 w-32 rounded`} />
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-5 w-48 rounded`} />
                  </div>
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-14 rounded-lg`} />
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-14 rounded-lg`} />
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-14 rounded-lg`} />
                    <div className={`${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shimmer' : 'bg-slate-200'} h-14 rounded-lg`} />
                  </div>
                  <p className={`text-xs sm:text-sm font-bold text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} text-center pt-1`}>
                    {language === 'ur' ? 'ڈیٹا بیس سے بلٹی ریکارڈ کی تصدیق کی جا رہی ہے...' : 'Checking your bilty record...'}
                  </p>
                </div>
              </div>
            )}

            {/* 2. SUCCESS: VERIFIED BILTY RECORD WITH ANIMATED CHECK MARK */}
            {!loading && verifiedRecord && (
              <div
                key={`verified-${verifiedRecord.biltyNo}`}
                className={`bg-white rounded-xl shadow-md border-2 border-emerald-500 overflow-hidden ${MOTION_CONFIG.biltyShakeAndDraw ? 'route-transition' : ''}`}
              >
                {/* Header Banner */}
                <div className="bg-emerald-700 text-white p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 text-emerald-200" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" className={MOTION_CONFIG.biltyShakeAndDraw ? 'check-circle-draw' : undefined} />
                          <path d="m9 12 2 2 4-4" className={MOTION_CONFIG.biltyShakeAndDraw ? 'check-tick-draw' : undefined} />
                        </svg>
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-200 font-mono">
                          {language === 'ur' ? 'تصدیق شدہ بلٹی ریکارڈ' : 'VERIFIED BILTY RECORD'}
                        </span>
                        <SubHeadingTag className="text-xl sm:text-2xl font-black font-mono tracking-wide text-white">
                          {verifiedRecord.biltyNo}
                        </SubHeadingTag>
                      </div>
                    </div>

                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-900/60 text-emerald-100 border border-emerald-400/40 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                      <FileCheck2 className="w-4 h-4 text-emerald-300" />
                      <span>{language === 'ur' ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی — مصدقہ بلٹی' : 'Authentic Record Verified'}</span>
                    </div>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 sm:p-8 space-y-6">

                  {/* Public Details Grid */}
                  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 sm:p-5 rounded-lg border border-slate-200 ${language === 'ur' ? 'font-urdu' : 'font-sans'} text-sm`}>
                    {verifiedRecord.biltyDate && (
                      <div className="flex items-start gap-2.5">
                        <Calendar className="w-4 h-4 text-slate-500 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'تاریخِ بکنگ:' : 'Booking Date:'}
                          </span>
                          <span className="font-bold text-slate-900 font-mono">{verifiedRecord.biltyDate}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.vehicleNo && (
                      <div className="flex items-start gap-2.5">
                        <Truck className="w-4 h-4 text-slate-500 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'گاڑی نمبر:' : 'Vehicle No:'}
                          </span>
                          <span className="font-bold text-slate-900 font-mono">{verifiedRecord.vehicleNo}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.origin && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'روانگی (Origin):' : 'Origin:'}
                          </span>
                          <span className="font-bold text-slate-900">{verifiedRecord.origin}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.destination && (
                      <div className="flex items-start gap-2.5">
                        <Navigation className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'منزل (Destination):' : 'Destination:'}
                          </span>
                          <span className="font-bold text-slate-900">{verifiedRecord.destination}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.goodsDescription && (
                      <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-slate-200/80">
                        <Package className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'سامان کی تفصیل:' : 'Goods Description:'}
                          </span>
                          <span className="font-bold text-slate-900">{verifiedRecord.goodsDescription}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.weightOrQty && (
                      <div className="flex items-start gap-2.5 sm:col-span-2">
                        <Scale className="w-4 h-4 text-slate-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'وزن / تعداد:' : 'Weight / Quantity:'}
                          </span>
                          <span className="font-bold text-slate-900">{verifiedRecord.weightOrQty}</span>
                        </div>
                      </div>
                    )}

                    {verifiedRecord.status && (
                      <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-slate-200/80">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-slate-600 block">
                            {language === 'ur' ? 'موجودہ اسٹیٹس:' : 'Current Status:'}
                          </span>
                          <span className="font-bold text-emerald-800">{verifiedRecord.status}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Safety & Privacy Notice */}
                  <div className={`flex items-center gap-2 bg-slate-100 p-3 rounded-lg text-xs text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                    <Lock className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    <span>
                      {language === 'ur'
                        ? 'پرائیویسی سیکورٹی کی بنیاد پر شناختی کارڈ، پرسنل فون نمبرز اور کرایہ کی تفصیلات ظاہر نہیں کی جاتیں۔'
                        : 'For security and privacy, CNIC numbers, contact numbers, and payment details are strictly kept confidential.'}
                    </span>
                  </div>

                  {/* Helpful Navigation Links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link
                      to="/about/"
                      className={`btn-animated flex items-center justify-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold p-4 rounded-lg shadow-sm text-sm sm:text-base transition-colors ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}
                    >
                      <span>{language === 'ur' ? 'دفتر و رابطہ معلومات دیکھیں' : 'View Office & Contact Info'}</span>
                      <ArrowRight className={`btn-arrow-icon w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
                    </Link>

                    <Link
                      to="/booking/"
                      className={`btn-animated flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold p-4 rounded-lg shadow-sm text-sm sm:text-base transition-colors ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}
                    >
                      <span>{language === 'ur' ? 'گاڑی کوٹ اور بکنگ' : 'Get Quote & Book Truck'}</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* 3. NOT FOUND STATE */}
            {!loading && notFound && (
              <div
                key={`notfound-${activeReference}`}
                className={`bg-white rounded-xl shadow-sm border-2 border-red-200 p-6 sm:p-8 text-center space-y-4 ${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shake' : ''}`}
              >
                <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                  <XCircle className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <SubHeadingTag className={`text-xl font-bold text-red-700 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                    {language === 'ur' ? 'بلٹی نہیں ملی — تصدیق ناکام' : 'Bilty Not Found — Verification Failed'}
                  </SubHeadingTag>
                  <p className="text-sm font-mono text-slate-600 font-bold">
                    Ref: [{activeReference}]
                  </p>
                </div>

                <p className={`text-xs sm:text-sm text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} max-w-lg mx-auto leading-relaxed`}>
                  {language === 'ur'
                    ? 'کوئی ریکارڈ نہیں ملا۔ براہ کرم بلٹی نمبر چیک کریں یا اسکرین پر موجود فلوٹنگ واٹس ایپ بٹن یا کمپنی کوائف کے صفحے سے رابطہ کریں۔'
                    : 'No record found. Please check the bilty number or visit Company Information for Samundri office contact details.'}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/about/"
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-lg text-xs sm:text-sm ${language === 'ur' ? 'font-urdu' : 'font-sans'} transition-colors`}
                  >
                    <span>{language === 'ur' ? 'دفتر و رابطہ کوائف دیکھیں' : 'View Company Contact Info'}</span>
                  </Link>
                  <Link
                    to="/booking/"
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3 rounded-lg text-xs sm:text-sm ${language === 'ur' ? 'font-urdu' : 'font-sans'} transition-colors border border-slate-300`}
                  >
                    <span>{language === 'ur' ? 'کرایہ و بکنگ فارم' : 'Go to Rates & Booking'}</span>
                  </Link>
                </div>
              </div>
            )}

            {/* 4. ERROR / CONNECTION STATE */}
            {!loading && errorMessage && (
              <div
                key={`error-${activeReference}`}
                className={`bg-white rounded-xl shadow-sm border-2 border-amber-200 p-6 sm:p-8 text-center space-y-4 ${MOTION_CONFIG.biltyShakeAndDraw ? 'bilty-shake' : ''}`}
              >
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <SubHeadingTag className={`text-xl font-bold text-amber-800 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                    {language === 'ur' ? 'تصدیق ممکن نہیں ہو سکی — دوبارہ کوشش کریں' : 'Unable to Verify — Please Try Again'}
                  </SubHeadingTag>
                  <p className={`text-xs text-amber-700 ${language === 'ur' ? 'font-urdu' : 'font-sans'} font-medium`}>
                    {errorMessage}
                  </p>
                </div>

                <p className={`text-xs sm:text-sm text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} max-w-lg mx-auto leading-relaxed`}>
                  {language === 'ur'
                    ? 'انٹرنیٹ یا سرور کے عارضی مسئلے کی وجہ سے رابطہ نہیں ہو سکا۔ اس کا مطلب بلٹی کا جعلی ہونا نہیں ہے۔ براہ کرم انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔'
                    : 'Could not connect right now due to a network issue. This does not mean the bilty is invalid. Please check your internet connection and try again.'}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handlePerformVerification(activeReference)}
                    className={`btn-animated inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg text-xs sm:text-sm ${language === 'ur' ? 'font-urdu' : 'font-sans'} transition-colors shadow-sm cursor-pointer`}
                  >
                    <span>{language === 'ur' ? 'دوبارہ کوشش کریں' : 'Try Again'}</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* 3 Pillars of Authentic FTL Tracking (Sequential Timeline with Drawing Line) */}
        <div className="max-w-5xl mx-auto mt-6">
          <div data-reveal="" className="text-center mb-6">
            <p className={`text-lg sm:text-xl font-bold text-slate-900 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
              {language === 'ur' ? 'گاڑی اور مال کی تازہ معلومات کا طریقہ' : 'How to Check on Your Truck During the Trip'}
            </p>
            <p className={`text-xs sm:text-sm text-slate-600 mt-1 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
              {language === 'ur' 
                ? 'ہم آپ کو ڈرائیور سے براہ راست رابطے میں رکھتے ہیں:'
                : 'We keep you in direct touch with your driver on the road:'}
            </p>
          </div>

          <div data-reveal="" className="relative">
            {/* Desktop connecting timeline line drawing in sequence */}
            <div
              aria-hidden="true"
              className="hidden md:block timeline-connector absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-300 via-amber-400 to-emerald-400 z-0"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Pillar 1 */}
              <div
                data-reveal=""
                style={{ '--reveal-delay': '0ms' } as React.CSSProperties}
                className="relative overflow-hidden card-interactive group bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-800 hover:border-amber-400 shadow-sm hover:shadow-xl min-h-[250px] flex flex-col justify-end"
              >
                <img
                  src={getAssetUrl('images/trip-1-driver-mobile-number.webp')}
                  alt={language === 'ur' ? 'ڈرائیور کا موبائل نمبر' : 'Driver Mobile Number'}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center card-hover-zoom hover-pop-img"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/5 group-hover:via-slate-950/45 transition-colors"
                />
                <div className="relative z-10 pt-20">
                  <p className={`font-bold text-white text-base ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur' ? '1. ڈرائیور کا موبائل نمبر' : '1. Driver Mobile Number'}
                  </p>
                  <p className={`text-xs text-slate-100 leading-relaxed ${language === 'ur' ? 'font-urdu' : 'font-sans'} drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur'
                      ? 'گاڑی لوڈ ہو کر روانہ ہوتے ہی گاہک کو ڈرائیور کا موبائل نمبر فراہم کیا جاتا ہے تاکہ سفر کے دوران براہ راست بات کی جا سکے۔'
                      : 'Once the truck is loaded, you get the driver’s mobile number so you can call directly during the trip.'}
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div
                data-reveal=""
                style={{ '--reveal-delay': '160ms' } as React.CSSProperties}
                className="relative overflow-hidden card-interactive group bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-800 hover:border-amber-400 shadow-sm hover:shadow-xl min-h-[250px] flex flex-col justify-end"
              >
                <img
                  src={getAssetUrl('images/trip-2-whatsapp-live-location.webp')}
                  alt={language === 'ur' ? 'واٹس ایپ پر لائیو لوکیشن' : 'WhatsApp Live Location'}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center card-hover-zoom hover-pop-img"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/5 group-hover:via-slate-950/45 transition-colors"
                />
                <div className="relative z-10 pt-20">
                  <p className={`font-bold text-white text-base ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur' ? '2. واٹس ایپ پر لائیو لوکیشن' : '2. WhatsApp Live Location'}
                  </p>
                  <p className={`text-xs text-slate-100 leading-relaxed ${language === 'ur' ? 'font-urdu' : 'font-sans'} drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur'
                      ? 'موٹروے یا جی ٹی روڈ پر سفر کے دوران ڈرائیور واٹس ایپ پر لائیو لوکیشن شیئر کر سکتا ہے تاکہ آپ کو گاڑی کا صحیح مقام معلوم رہے۔'
                      : 'Your driver shares live WhatsApp location pins along the motorway so you know exactly where the truck is.'}
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div
                data-reveal=""
                style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
                className="relative overflow-hidden card-interactive group bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-800 hover:border-amber-400 shadow-sm hover:shadow-xl min-h-[250px] flex flex-col justify-end"
              >
                <img
                  src={getAssetUrl('images/trip-3-scale-slip-signed-bilty.webp')}
                  alt={language === 'ur' ? 'کانٹا پرچی اور بلٹی رسید' : 'Scale Slip & Signed Bilty'}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center card-hover-zoom hover-pop-img"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/5 group-hover:via-slate-950/45 transition-colors"
                />
                <div className="relative z-10 pt-20">
                  <p className={`font-bold text-white text-base ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur' ? '3. کانٹا پرچی اور بلٹی رسید' : '3. Scale Slip & Signed Bilty'}
                  </p>
                  <p className={`text-xs text-slate-100 leading-relaxed ${language === 'ur' ? 'font-urdu' : 'font-sans'} drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]`}>
                    {language === 'ur'
                      ? 'مال لوڈنگ پر کمپیوٹرائزڈ وزن پرچی اور منزل پر سامان پہنچنے پر گاہک کے دستخط شدہ بلٹی ثبوت کے طور پر فراہم کی جاتی ہے۔'
                      : 'You get a computer scale slip at loading and a signed bilty receipt upon safe delivery.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* If Condensed on Home Page: Show Summary CTA linking to Booking Page with Full Corridors */}
        {condensed ? (
          <div className="max-w-3xl mx-auto mt-8 p-5 bg-white border border-slate-200 rounded-lg shadow-sm text-center">
            <p className={`text-sm font-bold text-slate-900 ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-1`}>
              {language === 'ur' ? 'ملک گیر ہائی وے روٹس، کراچی پورٹ اور ٹرانزٹ شیڈول' : 'Nationwide Highway Routes, Karachi Port & Transit Times'}
            </p>
            <p className={`text-xs text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-4`}>
              {language === 'ur'
                ? 'کراچی پورٹ، لاہور، راولپنڈی، پشاور، ملتان، بہاولپور اور تمام قومی کوریڈورز کے ٹرانزٹ اوقات اور کرایہ معلوم کریں۔'
                : 'View transit times and calculate transparent freight rates for all national highway corridors.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/booking/"
                className={`inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg text-xs sm:text-sm ${language === 'ur' ? 'font-urdu' : 'font-sans'} transition-colors shadow-sm`}
              >
                <span>{language === 'ur' ? 'مکمل کوریڈورز اور بکنگ فارم دیکھیں' : 'View Full Corridors & Booking Form'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          /* Full National Corridors & Highway Transit Times Grid */
          <div className="max-w-5xl mx-auto mt-10 sm:mt-14 pt-8 border-t border-slate-200/80">
            <div className="text-center mb-6 sm:mb-8">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-bold ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-2`}>
                <Truck className="w-3.5 h-3.5 text-slate-700" />
                <span>{t.corridorsBadge}</span>
              </div>
              <SubHeadingTag className={`text-xl sm:text-2xl font-bold text-slate-900 ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                {t.corridorsTitle}
              </SubHeadingTag>
              <p className={`text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl mx-auto ${language === 'ur' ? 'font-urdu' : 'font-sans'}`}>
                {t.corridorsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {corridorsList.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${language === 'ur' ? 'font-urdu' : 'font-sans'} ${item.tagColor}`}>
                        {language === 'ur' ? item.tagUr : item.tagEn}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-600 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>{language === 'ur' ? item.transitUr : item.transitEn}</span>
                      </span>
                    </div>
                    <ItemHeadingTag className={`text-sm sm:text-base font-bold text-slate-900 ${language === 'ur' ? 'font-urdu' : 'font-sans'} mb-1`}>
                      {language === 'ur' ? item.corridorUr : item.corridorEn}
                    </ItemHeadingTag>
                    <p className={`text-xs text-slate-600 ${language === 'ur' ? 'font-urdu' : 'font-sans'} leading-relaxed`}>
                      {language === 'ur' ? item.highwayUr : item.highwayEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
