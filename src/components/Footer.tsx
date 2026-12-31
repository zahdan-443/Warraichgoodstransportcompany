import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  Youtube,
  Facebook,
  Instagram,
  Star,
  Share2,
  Check,
  Twitter,
  AtSign,
  MapPin,
  MessageCircle,
  Linkedin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FOUNDED_YEAR,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  SITE_URL,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { openCookieSettingsModal } from '../utils/analytics';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
  </svg>
);

const FOOTER_COMPANY_LINKS = [
  { to: '/', en: 'Home', ur: 'مرکزی صفحہ' },
  { to: '/about/', en: 'About Us', ur: 'کاروباری تعارف' },
  { to: '/contact/', en: 'Contact', ur: 'رابطہ' },
  { to: '/faq/', en: 'FAQs', ur: 'عام سوالات' },
  { to: '/verify/', en: 'Verify Bilty', ur: 'بلٹی تصدیق' },
  {
    to: '/motorway-road-conditions-pakistan/',
    en: 'Motorway & Road Conditions',
    ur: 'موٹروے اور سڑکوں کی صورتحال',
  },
];

const FOOTER_SERVICE_LINKS = [
  { to: '/fleet/', en: 'Fleet (9 Vehicles)', ur: 'فلیٹ (9 گاڑیاں)' },
  { to: '/services/', en: 'Services', ur: 'سروسز' },
  { to: '/booking/', en: 'Booking & Quote', ur: 'کرایہ و بکنگ' },
  { to: '/service-areas/', en: 'Service Areas', ur: 'سروس ایریاز' },
];

const FOOTER_ROUTE_LINKS = [
  { to: '/goods-transport-faisalabad-samundri/', en: 'Faisalabad – Samundri', ur: 'فیصل آباد – سمندری' },
  { to: '/full-truckload-services-pakistan/', en: 'Full Truckload Pakistan', ur: 'فل ٹرک لوڈ پاکستان' },
  { to: '/lahore-to-samundri/', en: 'Lahore to Samundri', ur: 'لاہور سے سمندری' },
  { to: '/karachi-to-samundri/', en: 'Karachi to Samundri', ur: 'کراچی سے سمندری' },
  { to: '/islamabad-to-samundri/', en: 'Islamabad to Samundri', ur: 'اسلام آباد سے سمندری' },
  { to: '/multan-to-samundri/', en: 'Multan to Samundri', ur: 'ملتان سے سمندری' },
  { to: '/rawalpindi-to-samundri/', en: 'Rawalpindi to Samundri', ur: 'راولپنڈی سے سمندری' },
  { to: '/peshawar-to-samundri/', en: 'Peshawar to Samundri', ur: 'پشاور سے سمندری' },
];

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shareUrl = SITE_URL;
  const shareTitle = isUrdu
    ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی - پورے پاکستان کے لیے محفوظ اور بروقت مال برداری اور شفٹنگ'
    : 'Warraich Goods Transport Company - Nationwide Goods Transport, Shifting & Truck Booking';

  const handleCopyLink = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(shareUrl)
          .then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          })
          .catch(() => {});
      }
    } catch {
      // Ignore if clipboard API is restricted
    }
  };

  return (
    <footer
      id="footer"
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="bg-slate-950 text-slate-300 text-sm border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Top Directory: Contact Info + Grouped Links (Company 5 / Services 4 / Routes 8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800/80">
          {/* Contact & Credentials Block */}
          <div className={`lg:col-span-4 space-y-4 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
            <div>
              <p className="text-base sm:text-lg font-black text-white tracking-tight">
                {isUrdu ? COMPANY_INFO.nameUrdu : COMPANY_INFO.nameEnglish}
              </p>
              <p className="text-xs text-amber-400 mt-0.5 tabular-nums">
                {isUrdu
                  ? `${FOUNDED_YEAR} سے خدمت میں · FBR NTN ${COMPANY_INFO.ntn}`
                  : `Serving since ${FOUNDED_YEAR} · FBR NTN ${COMPANY_INFO.ntn}`}
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center hover:text-amber-300 transition-colors leading-relaxed"
                >
                  {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  dir="ltr"
                  className="inline-flex min-h-[44px] items-center font-mono font-bold text-white hover:text-amber-300 transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone1}
                </a>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-emerald-300 hover:text-emerald-200 font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center font-mono text-slate-200 hover:text-amber-300 transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {isUrdu
                    ? `${COMPANY_INFO.officeHoursUrdu} (${COMPANY_INFO.whatsappHoursUrdu})`
                    : `${COMPANY_INFO.officeHoursEnglish} (WhatsApp 24/7)`}
                </span>
              </div>
            </div>
          </div>

          {/* Grouped Links Across 3 Columns: Company (5) · Services (4) · Routes (8) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {/* Column 1: Company (5 links) */}
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                {isUrdu ? 'کمپنی' : 'Company'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[44px] items-center text-slate-300 hover:text-amber-300 transition-colors"
                    >
                      {isUrdu ? link.ur : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Services (4 links) */}
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                {isUrdu ? 'سروسز' : 'Services'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {FOOTER_SERVICE_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[44px] items-center text-slate-300 hover:text-amber-300 transition-colors"
                    >
                      {isUrdu ? link.ur : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Routes (8 links, split nicely on sm+) */}
            <div className={`col-span-2 ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                {isUrdu ? 'اہم روٹس' : 'Routes'}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                {FOOTER_ROUTE_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[44px] items-center text-slate-300 hover:text-amber-300 transition-colors"
                    >
                      {isUrdu ? link.ur : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Verified Social Media Profiles & Review Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 border-b border-slate-800/80">
          <div className="text-center md:text-start">
            <span className={`text-[11px] uppercase tracking-widest text-amber-400 font-bold block ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
              {isUrdu ? 'آفیشل سوشل میڈیا و نیٹ ورک' : 'Official Social Profiles & Reviews'}
            </span>
            <p className={`text-xs text-slate-300 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu
                ? 'تازہ ترین فلیٹ ویڈیوز، لوڈنگ اپڈیٹس اور تصدیق شدہ ریویوز'
                : 'Follow verified updates, truck videos, and customer reviews'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            <a
              href={COMPANY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Facebook Page"
            >
              <Facebook className="w-3.5 h-3.5 fill-current" />
              <span>Facebook</span>
            </a>

            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-600 to-amber-500 hover:opacity-90 text-white px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Instagram Profile"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>

            <a
              href={COMPANY_INFO.threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Threads Profile"
            >
              <AtSign className="w-3.5 h-3.5 text-white" />
              <span>Threads</span>
            </a>

            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods YouTube Channel"
            >
              <Youtube className="w-3.5 h-3.5 fill-current text-red-500" />
              <span>YouTube</span>
            </a>

            <a
              href={COMPANY_INFO.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-black hover:bg-slate-800 text-white border border-slate-700 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods X Profile"
            >
              <Twitter className="w-3.5 h-3.5 fill-current" />
              <span>X</span>
            </a>

            <a
              href={COMPANY_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#0A66C2] hover:bg-[#0958a8] text-white px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods LinkedIn Company Page"
            >
              <Linkedin className="w-3.5 h-3.5 fill-current" />
              <span>LinkedIn</span>
            </a>

            <a
              href={COMPANY_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods TikTok Profile"
            >
              <TikTokIcon className="w-3.5 h-3.5 flex-shrink-0" />
              <span>TikTok</span>
            </a>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
              aria-label="Warraich Goods Google Maps Location"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل میپس' : 'Google Maps'}</span>
            </a>

            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 hover:border-amber-400/50 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
              aria-label="Review Warraich Goods Transport Company on Google"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل پر ریویو دیں' : 'Review on Google'}</span>
            </a>

            <a
              href={COMPANY_INFO.trustpilotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 hover:border-emerald-400/50 px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Review Warraich Goods Transport Company on Trustpilot"
            >
              <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 flex-shrink-0" />
              <span>Trustpilot</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal, Share & Back to Top Bar */}
        <div
          className={`pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300 ${
            isUrdu ? 'font-urdu' : 'font-sans'
          }`}
        >
          <div className="text-center sm:text-start space-y-1.5">
            <p>
              {isUrdu
                ? `© ${new Date().getFullYear()} ${COMPANY_INFO.nameUrdu} — جملہ حقوق بحقِ ادارہ محفوظ ہیں۔`
                : `© ${new Date().getFullYear()} ${COMPANY_INFO.nameEnglish}. All rights reserved.`}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-[11px]">
              <Link
                to="/privacy-policy/"
                className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors"
              >
                {isUrdu ? 'پرائیویسی پالیسی' : 'Privacy Policy'}
              </Link>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <Link
                to="/terms/"
                className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors"
              >
                {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
              </Link>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openCookieSettingsModal}
                className="inline-flex min-h-[44px] items-center text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                {isUrdu ? 'کوکی سیٹنگز' : 'Cookie Preferences'}
              </button>
              <span className="text-slate-600 hidden sm:inline" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[44px] items-center gap-1 text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
                aria-label="Copy website link"
                title={shareTitle}
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">{isUrdu ? 'کاپی ہو گیا' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3 h-3 text-amber-400" />
                    <span>{isUrdu ? 'لنک کاپی' : 'Copy Link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-animated inline-flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3.5 py-2 rounded-lg border border-slate-700 cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
            aria-label="Back to top of page"
          >
            <span>{isUrdu ? 'اوپر جائیں' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5 flex-shrink-0" />
          </button>
        </div>
      </div>
    </footer>
  );
};
