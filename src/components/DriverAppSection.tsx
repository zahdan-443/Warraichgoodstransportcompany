import React from 'react';
import { 
  Smartphone, 
  Download, 
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';

export const DriverAppSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const APP_DOWNLOAD_URL = 'https://zahdan-443.github.io/Warraich-Goods';

  const featureLines = [
    {
      titleEn: '1. Direct Driver & Trip Updates',
      titleUr: '1. ڈرائیور اور ٹرپ کی تازہ معلومات',
      descEn: 'Stay in touch with your driver on the road for location and timing updates.',
      descUr: 'سفر کے دوران ڈرائیور کا براہِ راست رابطہ اور لوکیشن اپڈیٹس۔'
    },
    {
      titleEn: '2. Loading Details & Bilty Records',
      titleUr: '2. لوڈنگ تفصیلات اور بلٹی ریکارڈ',
      descEn: 'Check bilty numbers, computer scale slips, and delivery receipts online.',
      descUr: 'کانٹا پرچی، بلٹی نمبرز اور ترسیلی رسیدوں تک فوری رسائی۔'
    },
    {
      titleEn: '3. Direct Office Support',
      titleUr: '3. دفتر سے براہِ راست رابطہ',
      descEn: 'Connect with our Samundri office for quick truck booking and dispatch help.',
      descUr: 'گاڑی بک کرنے اور رہنمائی کے لیے ہمارے دفتر سے رابطہ۔'
    }
  ];

  return (
    <section id="app-download" className="py-14 sm:py-18 md:py-20 bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-reveal="" data-reveal-variant="slide-left" className="lg:col-span-7 space-y-5">
            <div className={`inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 px-3.5 py-1.5 rounded-full text-xs font-bold ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              <Smartphone className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>{isUrdu ? 'ڈرائیور دوست — آفیشل موبائل ایپ' : 'Driver Dost — Official Android App'}</span>
            </div>

            {isUrdu ? (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight font-urdu">
                ہماری اینڈرائیڈ ایپ <span className="text-[#a16207]">ڈرائیور دوست (Driver Dost)</span> ڈاؤن لوڈ کریں
              </h2>
            ) : (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight font-sans">
                Download <span className="text-[#a16207]">Driver Dost</span> Android App
              </h2>
            )}

            <p className={`text-base sm:text-lg font-bold text-slate-700 leading-normal ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu 
                ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی کی آفیشل "ڈرائیور دوست" ایپ ڈاؤن لوڈ کریں اور لوڈنگ مینجمنٹ آسان بنائیں'
                : 'Warraich Goods official "Driver Dost" app for drivers, bilty slips, and daily trip records.'}
            </p>

            <p className={`text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu
                ? 'روزمرہ ٹرپس، ڈرائیور لاگز، ڈسپیچ اپڈیٹس اور کمپیوٹرائزڈ بلٹی ریکارڈز تک اپنے موبائل سے براہِ راست رسائی حاصل کریں۔'
                : 'Check daily trips, driver logs, dispatch updates, and official bilty records directly from your Android phone or tablet.'}
            </p>

            {/* 3 Short Feature Lines */}
            <div className="space-y-3 pt-2">
              {featureLines.map((feat, idx) => (
                <div
                  key={idx}
                  data-reveal=""
                  style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                  className="flex items-start gap-3 bg-slate-50/80 border border-slate-200 rounded-2xl p-3.5 shadow-xs card-interactive group hover:bg-white"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-950 text-[#f3d38a] flex items-center justify-center flex-shrink-0 mt-0.5 font-mono text-xs font-bold card-icon-nudge">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className={`text-xs sm:text-sm font-bold text-slate-900 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? feat.titleUr : feat.titleEn}
                    </h3>
                    <p className={`text-xs text-slate-600 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? feat.descUr : feat.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download CTA Button linking to APP_DOWNLOAD_URL */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                id="app-download-btn"
                href={APP_DOWNLOAD_URL}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className={`btn-animated inline-flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-800 active:bg-slate-950 text-white font-bold px-7 py-3.5 rounded-2xl text-sm sm:text-base transition-all shadow-[0_14px_30px_-16px_rgba(15,23,42,0.8)] cursor-pointer min-h-[50px] ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                aria-label="Download Driver Dost Android App"
              >
                <Download className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{isUrdu ? 'ڈرائیور دوست ایپ ڈاؤن لوڈ کریں' : 'Download Driver Dost App'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

          </div>

          {/* Right Column: Smartphone Frame Mockup displaying /images/app-driver-dost-preview.webp */}
          <div data-reveal="" data-reveal-variant="slide-right" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} className="lg:col-span-5 flex justify-center">
            
            {/* Phone Outer Chassis Frame */}
            <div className="relative w-64 sm:w-72 rounded-[40px] bg-slate-950 p-3 shadow-[0_25px_60px_-25px_rgba(15,23,42,0.85)] border-4 border-slate-800 card-interactive ring-1 ring-amber-300/10">
              
              {/* Speaker / Camera Notch */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-950 rounded-full z-20 flex items-center justify-center gap-1.5 border border-slate-800/80">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                <div className="w-10 h-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Phone Screen Preview Image */}
              <div className="relative rounded-[32px] bg-slate-900 overflow-hidden border border-slate-800 aspect-[9/19] flex items-center justify-center">
                <img
                  src={getAssetUrl('images/app-driver-dost-preview.webp')}
                  alt="Driver Dost Official Android App Screen Preview - Warraich Goods"
                  width={400}
                  height={889}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />

                {/* Bottom Home Indicator Bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-white/40 rounded-full"
                />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
