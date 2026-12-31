import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Truck, Calculator, MapPin, ShieldCheck, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/companyData';

export const NotFoundPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  return (
    <section data-reveal="fade-up"
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="py-16 sm:py-24 bg-slate-50 text-slate-900 border-b border-slate-200"
    >
      <div data-reveal="fade-up" className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div data-reveal="fade-up" className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
            404 · {isUrdu ? 'صفحہ موجود نہیں' : 'Page Not Found'}
          </div>

          <div className="space-y-2">
            <h1 className={`text-2xl sm:text-3xl font-extrabold text-slate-900 ${fontClass}`}>
              {isUrdu
                ? 'معذرت، مطلوبہ صفحہ نہیں ملا'
                : 'Sorry, This Page Could Not Be Found'}
            </h1>
            <p className={`text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto ${fontClass}`}>
              {isUrdu
                ? 'ممکن ہے یہ لنک پرانا ہو گیا ہو یا پتہ غلط درج کیا گیا ہو۔ آپ نیچے دیے گئے اہم صفحات پر جا سکتے ہیں یا 0300-5370443 پر رابطہ کریں۔'
                : 'The page address may have changed or been mistyped. Choose one of our official dispatch pages below or call our Samundri desk directly.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link
              to="/"
              className={`inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <Home className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'مرکزی صفحہ' : 'Home Page'}</span>
            </Link>

            <Link
              to="/fleet/"
              className={`inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <Truck className="w-4 h-4 text-slate-700 flex-shrink-0" />
              <span>{isUrdu ? 'ہماری گاڑیاں' : 'Our Trucks'}</span>
            </Link>

            <Link
              to="/booking/"
              className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <Calculator className="w-4 h-4 flex-shrink-0" />
              <span>{isUrdu ? 'کرایہ و بکنگ' : 'Rates & Booking'}</span>
            </Link>

            <Link
              to="/service-areas/"
              className={`inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <MapPin className="w-4 h-4 text-slate-700 flex-shrink-0" />
              <span>{isUrdu ? 'سروس کے علاقے' : 'Service Areas'}</span>
            </Link>

            <Link
              to="/contact/"
              className={`inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <Phone className="w-4 h-4 text-slate-700 flex-shrink-0" />
              <span>{isUrdu ? 'رابطہ' : 'Contact'}</span>
            </Link>

            <Link
              to="/verify/"
              className={`inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm border border-slate-300 transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${fontClass}`}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>{isUrdu ? 'بلٹی تصدیق' : 'Verify Bilty'}</span>
            </Link>
          </div>

          <div className={`pt-5 border-t border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 tabular-nums ${fontClass}`}>
            <span>{isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}</span>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw1}`}
              className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:underline"
            >
              <Phone className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{COMPANY_INFO.phone1}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
