import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  applyConsentChoice,
  ConsentChoice,
  getStoredConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
} from '../utils/analytics';

export const CookieConsentBanner: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const existing = getStoredConsent();
    if (!existing) {
      setVisible(true);
    }

    const handleOpenSettings = () => {
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    };
  }, []);

  const handleDecision = (choice: ConsentChoice) => {
    applyConsentChoice(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div data-nosnippet>
    <aside
      role="dialog"
      aria-label={isUrdu ? 'کوکیز کی رضامندی اور پرائیویسی' : 'Cookie Consent & Privacy Preferences'}
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-3 right-3 sm:left-5 sm:right-auto lg:bottom-6 lg:left-6 z-40 sm:max-w-md mb-[env(safe-area-inset-bottom)] lg:mb-0"
    >
      <div className="bg-slate-950 text-slate-100 border border-slate-700 rounded-xl shadow-2xl p-3 sm:p-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cookie className="w-4 h-4 text-amber-400" />
            </div>
            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-bold text-white ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'کوکیز اور پرائیویسی سیٹنگز' : 'Cookies & Analytics Preferences'}
              </p>
              <p className={`text-[11px] sm:text-xs text-slate-200 leading-relaxed ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? (
                  <>
                    ہم زبان کی ترجیح محفوظ رکھنے کے لیے ضروری کوکیز اور سروس کی بہتری کے لیے Google Analytics استعمال کرتے ہیں۔ تفصیل کے لیے{' '}
                    <Link to="/privacy-policy/" className="text-amber-300 underline hover:text-amber-200 font-semibold">
                      پرائیویسی پالیسی
                    </Link>{' '}
                    اور{' '}
                    <Link to="/terms/" className="text-amber-300 underline hover:text-amber-200 font-semibold">
                      شرائط و ضوابط
                    </Link>{' '}
                    دیکھیں۔
                  </>
                ) : (
                  <>
                    We use essential storage for language settings and optional Google Analytics to improve route guidance. Read our{' '}
                    <Link to="/privacy-policy/" className="text-amber-300 underline hover:text-amber-200 font-semibold">
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link to="/terms/" className="text-amber-300 underline hover:text-amber-200 font-semibold">
                      Terms
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleDecision('denied')}
            aria-label={isUrdu ? 'بند کریں' : 'Dismiss cookie notice'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleDecision('denied')}
            className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
              isUrdu ? 'font-urdu' : ''
            }`}
          >
            {isUrdu ? 'صرف ضروری کوکیز' : 'Essential Only'}
          </button>
          <button
            type="button"
            onClick={() => handleDecision('granted')}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
              isUrdu ? 'font-urdu' : ''
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{isUrdu ? 'تمام کوکیز قبول کریں' : 'Accept Analytics'}</span>
          </button>
        </div>
      </div>
    </aside>
    </div>
  );
};
