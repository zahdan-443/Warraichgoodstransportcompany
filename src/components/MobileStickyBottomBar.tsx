import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calculator } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { trackEvent } from '../utils/analytics';

const WhatsAppCompactIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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

export const MobileStickyBottomBar: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const whatsappText = isUrdu
    ? 'السلام علیکم! مجھے مکمل گاڑی (FTL) بکنگ اور کرایہ معلوم کرنا ہے۔'
    : 'Hello Warraich Goods! I need an FTL truck quote and availability.';

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <nav
      aria-label={isUrdu ? 'فوری موبائل رابطہ' : 'Quick mobile actions'}
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_-8px_rgba(15,23,42,0.18)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 gap-1.5 px-2 py-1.5 min-h-[56px] items-stretch">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw1}`}
          onClick={() => trackEvent('mobile_bar_call_click', { language })}
          className={`flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-slate-900 active:bg-slate-800 text-white font-bold text-xs px-2 transition-colors ${
            isUrdu ? 'font-urdu' : ''
          }`}
          aria-label={isUrdu ? 'کال کریں' : 'Call Warraich Goods'}
        >
          <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span className="truncate">{isUrdu ? 'کال' : 'Call'}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('mobile_bar_whatsapp_click', { language })}
          className={`flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-[#25D366] active:bg-[#1ebe5d] text-slate-950 font-extrabold text-xs px-2 transition-colors ${
            isUrdu ? 'font-urdu' : ''
          }`}
          aria-label={isUrdu ? 'واٹس ایپ' : 'WhatsApp Warraich Goods'}
        >
          <WhatsAppCompactIcon className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span>
        </a>

        <Link
          to="/booking/"
          onClick={() => trackEvent('mobile_bar_quote_click', { language })}
          className={`flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-amber-500 active:bg-amber-600 text-slate-950 font-extrabold text-xs px-2 transition-colors ${
            isUrdu ? 'font-urdu' : ''
          }`}
          aria-label={isUrdu ? 'کرایہ معلوم کریں' : 'Get Quote'}
        >
          <Calculator className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{isUrdu ? 'کوٹ لیں' : 'Get Quote'}</span>
        </Link>
      </div>
    </nav>
  );
};
