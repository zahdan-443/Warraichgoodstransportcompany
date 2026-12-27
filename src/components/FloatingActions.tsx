import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { MOTION_CONFIG } from '../config/motionConfig';
import { trackEvent } from '../utils/analytics';

const WhatsAppBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7 sm:w-8 sm:h-8' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.004 3C8.833 3 3 8.833 3 16.004c0 2.294.6 4.534 1.74 6.508L3 29l6.685-1.753a12.94 12.94 0 0 0 6.319 1.635h.005C23.175 28.882 29 23.048 29 15.877 29 12.404 27.648 9.139 25.195 6.683A12.91 12.91 0 0 0 16.004 3Zm0 23.694h-.004a10.74 10.74 0 0 1-5.475-1.5l-.393-.233-3.967 1.04 1.059-3.868-.256-.407a10.72 10.72 0 0 1-1.644-5.722c0-5.936 4.832-10.768 10.78-10.768 2.878 0 5.584 1.123 7.619 3.16 2.035 2.037 3.155 4.745 3.154 7.624 0 5.937-4.832 10.674-10.873 10.674Zm5.907-8.06c-.324-.162-1.915-.945-2.212-1.053-.297-.108-.513-.162-.729.162-.216.324-.837 1.053-1.026 1.269-.189.216-.378.243-.702.081-.324-.162-1.367-.504-2.604-1.607-.963-.858-1.613-1.918-1.802-2.242-.189-.324-.02-.499.142-.66.146-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.729-1.755-.999-2.403-.263-.631-.53-.546-.729-.556-.189-.009-.405-.011-.621-.011-.216 0-.567.081-.864.405-.297.324-1.134 1.107-1.134 2.7 0 1.593 1.161 3.132 1.323 3.348.162.216 2.285 3.488 5.535 4.892.773.334 1.377.533 1.848.682.776.247 1.483.212 2.042.129.623-.093 1.915-.783 2.185-1.539.27-.756.27-1.404.189-1.539-.081-.135-.297-.216-.621-.378Z"
    />
  </svg>
);

export const FloatingActions: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const prefilledText = isUrdu
    ? 'السلام علیکم! وڑائچ گڈز ٹرانسپورٹ کمپنی سے لوڈنگ، مکمل گاڑی (FTL) بکنگ اور کرایہ معلوم کرنا ہے۔'
    : 'Hello Warraich Goods! I would like to inquire about FTL truck booking, rates, and dispatch.';

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(prefilledText)}`;

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label={isUrdu ? 'فوری رابطہ اور اوپر جائیں' : 'Quick actions'}
      className={`fixed bottom-[76px] right-4 lg:bottom-7 lg:right-7 z-40 flex flex-col items-center gap-2.5 ${
        MOTION_CONFIG.footerAndFabMotion ? 'fab-enter' : ''
      }`}
    >
      {showTop && (
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label={isUrdu ? 'صفحے کے اوپر جائیں' : 'Back to top'}
          title={isUrdu ? 'اوپر جائیں' : 'Back to top'}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 shadow-md transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_fab_click', { language })}
        className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-emerald-900/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label={isUrdu ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Chat on WhatsApp'}
        title={isUrdu ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Chat on WhatsApp'}
      >
        {MOTION_CONFIG.footerAndFabMotion && (
          <span className="wa-soft-ring absolute inset-0 rounded-full bg-[#25D366]/60 pointer-events-none" aria-hidden="true" />
        )}
        <WhatsAppBrandIcon className="w-7 h-7 sm:w-8 sm:h-8 relative z-10" />
      </a>
    </aside>
  );
};

