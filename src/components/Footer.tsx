import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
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
  Linkedin
} from 'lucide-react';
import { COMPANY_INFO, GOOGLE_MAPS_URL, GOOGLE_REVIEW_URL, SITE_URL } from '../data/companyData';
import { CORRIDOR_SEO_PAGES } from '../data/corridorsData';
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
        navigator.clipboard.writeText(shareUrl).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }).catch(() => {
          // Fallback or ignore in restrictive iframe environments
        });
      }
    } catch {
      // Ignore if clipboard API is disallowed in sandbox
    }
  };

  return (
    <footer id="footer" className="bg-slate-950 text-slate-300 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* 1. Official Social Media & Verified Profiles Strip */}
        <div data-reveal="" className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800/80">
          <div className="text-center sm:text-start">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
              {isUrdu ? 'آفیشل سوشل میڈیا و نیٹ ورک' : 'Official Social Media & Channels'}
            </span>
            <p className={`text-xs text-slate-300 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu 
                ? 'تازہ ترین فلیٹ ویڈیوز، لوڈنگ اپڈیٹس اور کسٹمر ریویوز کے لیے ہمارے ساتھ جڑیں' 
                : 'Follow our pages for loading videos, truck updates, and customer reviews'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            {/* WhatsApp Direct */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods WhatsApp Contact"
            >
              <MessageCircle className="w-4 h-4 flex-shrink-0" />
              <span>WhatsApp</span>
            </a>

            {/* Facebook Page */}
            <a
              href={COMPANY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Facebook Page"
            >
              <Facebook className="w-4 h-4 fill-current" />
              <span>Facebook</span>
            </a>

            {/* Instagram Profile */}
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-600 to-amber-500 hover:opacity-90 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            {/* Threads Profile */}
            <a
              href={COMPANY_INFO.threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods Threads Profile"
            >
              <AtSign className="w-4 h-4 text-white" />
              <span>Threads</span>
            </a>

            {/* YouTube Channel */}
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods YouTube Channel"
            >
              <Youtube className="w-4 h-4 fill-current text-red-500" />
              <span>YouTube</span>
            </a>

            {/* X (Twitter) Profile */}
            <a
              href={COMPANY_INFO.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-black hover:bg-slate-800 text-white border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods X Profile"
            >
              <Twitter className="w-4 h-4 fill-current" />
              <span>X</span>
            </a>

            {/* LinkedIn Company Page */}
            <a
              href={COMPANY_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#0A66C2] hover:bg-[#0958a8] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods LinkedIn Company Page"
            >
              <Linkedin className="w-4 h-4 fill-current" />
              <span>LinkedIn</span>
            </a>

            {/* TikTok Profile */}
            <a
              href={COMPANY_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs"
              aria-label="Warraich Goods TikTok Profile"
            >
              <TikTokIcon className="w-4 h-4 flex-shrink-0" />
              <span>TikTok</span>
            </a>

            {/* Google Maps Office Location */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              aria-label="Warraich Goods Google Maps Location"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل میپس' : 'Google Maps'}</span>
            </a>

            {/* Review us on Google */}
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 hover:border-amber-400/50 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              aria-label="Review Warraich Goods Transport Company on Google"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل پر ریویو دیں' : 'Review on Google'}</span>
            </a>

            {/* Review on Trustpilot */}
            <a
              href={COMPANY_INFO.trustpilotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 hover:border-emerald-400/50 px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              aria-label="Review Warraich Goods Transport Company on Trustpilot"
            >
              <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 flex-shrink-0" />
              <span>Trustpilot</span>
            </a>
          </div>
        </div>

        {/* 2. Social Media Sharing Bar */}
        <div data-reveal="" style={{ '--reveal-delay': '70ms' } as React.CSSProperties} className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-4 sm:p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-start">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
              <Share2 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className={`font-bold text-white text-xs sm:text-sm block ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu ? 'ہماری سروس اپنے دوستوں اور کاروباری احباب کے ساتھ شیئر کریں:' : 'Share Warraich Goods with your business network:'}
              </span>
              <p className={`text-[11px] text-slate-300 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu 
                  ? 'فیس بک، لنکڈ ان یا ایکس پر شیئر کریں تاکہ دیگر تاجر بھی معیاری FTL ٹرانسپورٹ سے فائدہ اٹھا سکیں' 
                  : 'Spread the word across Facebook, LinkedIn & X'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* Share on Facebook */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
              aria-label="Share on Facebook"
            >
              <Facebook className="w-3.5 h-3.5 fill-current" />
              <span>{isUrdu ? 'فیس بک پر شیئر' : 'Share Facebook'}</span>
            </a>

            {/* Share on WhatsApp */}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
              aria-label="Share on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Share on Twitter / X */}
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-black hover:bg-slate-800 text-white border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
              aria-label="Share on X Twitter"
            >
              <Twitter className="w-3.5 h-3.5 fill-current" />
              <span>X (Twitter)</span>
            </a>

            {/* Copy Link Button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              aria-label="Copy website link"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-blue-400">{isUrdu ? 'لنک کاپی ہو گیا!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isUrdu ? 'لنک کاپی کریں' : 'Copy Link'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3. Quick Navigation Links Bar (Distinct Internal Page Links) */}
        <div data-reveal="" style={{ '--reveal-delay': '130ms' } as React.CSSProperties} className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs sm:text-sm text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
          <Link to="/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'مرکزی صفحہ' : 'Home'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/fleet/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'ہماری گاڑیاں' : 'Our Trucks'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/services/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'سروسز و حفاظت' : 'Services'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/guarantees/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'ضمانتیں و کارگو' : 'Guarantees'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/booking/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'کرایہ و بکنگ' : 'Rates & Booking'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/service-areas/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'سروس کے علاقے' : 'Service Areas'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/faq/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'عام سوالات' : 'FAQs'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/about/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'کاروباری تعارف' : 'About Us'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/verify/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'بلٹی تصدیق' : 'Verify Bilty'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <Link to="/driver-dost/" className="hover:text-amber-400 transition-colors py-1">
            {isUrdu ? 'ڈرائیور دوست ایپ' : 'Driver Dost App'}
          </Link>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <a 
            href={COMPANY_INFO.webAppUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-400 font-bold inline-flex items-center gap-1 hover:underline py-1"
          >
            <span>{isUrdu ? 'ڈرائیور پورٹل' : 'Driver Portal'}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* 4. Popular Routes & Backhaul Corridors */}
        <div className="mt-6 pt-5 border-t border-slate-800/70 text-center">
          <span className={`text-[11px] font-mono uppercase tracking-wider text-amber-400/90 font-bold block mb-2.5 ${isUrdu ? 'font-urdu' : 'font-mono'}`}>
            {isUrdu ? 'اہم روٹس اور واپسی لوڈ سروسز' : 'Popular Routes & Backhaul Guides'}
          </span>
          <div className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {CORRIDOR_SEO_PAGES.map((corridor) => (
              <Link
                key={corridor.slug}
                to={`/${corridor.slug}/`}
                className="hover:text-amber-300 transition-colors py-0.5 px-1.5 rounded bg-slate-900/70 border border-slate-800/90 hover:border-amber-400/40"
              >
                {isUrdu ? corridor.shortLinkLabelUr : corridor.shortLinkLabelEn}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal Links, Office Hours and Back to Top */}
        <div className={`mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
          <div className="text-center sm:text-start space-y-1.5">
            <p>
              {isUrdu 
                ? `© ${new Date().getFullYear()} ${COMPANY_INFO.nameUrdu} — جملہ حقوق بحقِ ادارہ محفوظ ہیں۔` 
                : `© ${new Date().getFullYear()} ${COMPANY_INFO.nameEnglish}. All rights reserved.`}
            </p>
            <p className="text-[11px] text-slate-300 tabular-nums">
              {isUrdu
                ? `${COMPANY_INFO.addressUrdu} · دفتری اوقات: ${COMPANY_INFO.officeHoursUrdu} (واٹس ایپ 24/7) · فون: ${COMPANY_INFO.phone1}`
                : `${COMPANY_INFO.addressEnglish} · Office Hours: ${COMPANY_INFO.officeHoursEnglish} (WhatsApp 24/7) · Tel: ${COMPANY_INFO.phone1}`}
            </p>
            <p className="text-[11px] text-slate-300">
              <Link
                to="/service-areas/#samundri-50km-radius"
                className="text-amber-300 hover:text-amber-200 underline-offset-4 hover:underline transition-colors"
              >
                {isUrdu
                  ? 'بنیادی ڈسپیچ دائرہ: سمندری (31.0638° N, 72.9522° E) کے گرد 50 کلومیٹر — ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ و تاندلیانوالہ'
                  : 'Primary Dispatch Area: 50 km radius of Samundri (31.0638° N, 72.9522° E) — Dijkot, Mureed Wala, Khiderwala, Rajana, Mamun Kanjan, Kanjwani, Gojra & Tandlianwala'}
              </Link>
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 pt-0.5 text-[11px]">
              <Link to="/privacy-policy/" className="text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors">
                {isUrdu ? 'پرائیویسی پالیسی' : 'Privacy Policy'}
              </Link>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <Link to="/terms/" className="text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors">
                {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
              </Link>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openCookieSettingsModal}
                className="text-slate-200 hover:text-amber-300 underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                {isUrdu ? 'کوکی سیٹنگز' : 'Cookie Preferences'}
              </button>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="btn-animated inline-flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3.5 py-1.5 rounded-lg border border-slate-700 cursor-pointer min-h-[38px] whitespace-nowrap shrink-0"
            aria-label="Back to top of page"
          >
            <span>{isUrdu ? 'اوپر جائیں' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5 flex-shrink-0 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
