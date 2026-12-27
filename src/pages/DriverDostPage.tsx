import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, ArrowRight, ShieldCheck } from 'lucide-react';
import { DriverAppSection } from '../components/DriverAppSection';
import { useLanguage } from '../context/LanguageContext';

export const DriverDostPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-slate-950 text-white py-10 sm:py-14 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className={`inline-flex items-center gap-2 bg-amber-500/15 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-full text-xs font-bold mb-4 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            <Smartphone className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>{isUrdu ? 'آفیشل اینڈرائیڈ ایپ' : 'Official Android App'}</span>
          </div>

          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {isUrdu ? 'ڈرائیور دوست اینڈرائیڈ ایپ' : 'Driver Dost Android App'}
          </h1>

          <p className={`mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {isUrdu
              ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی کے ڈرائیورز، روزمرہ ٹرپ لاگز، ڈسپیچ اپڈیٹس اور ڈیجیٹل بلٹی ریکارڈ کے لیے ہماری آفیشل موبائل ایپ۔'
              : 'Our official mobile app built for Warraich Goods drivers, dispatch updates, daily trip logs, and digital bilty records across Pakistan.'}
          </p>
        </div>
      </section>

      {/* Main Driver Dost Showcase */}
      <DriverAppSection />

      {/* Related Links */}
      <section className="py-10 sm:py-14 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className={`text-center sm:text-start ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              <h2 className="text-lg sm:text-xl font-black text-slate-950">
                {isUrdu ? 'بلٹی تصدیق کریں یا گاڑی بک کریں' : 'Verify a Bilty or Book a Dedicated Truck'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isUrdu
                  ? 'ڈرائیور دوست سے جاری کردہ بلٹی نمبر آن لائن تصدیق کریں یا فوری کرایہ حاصل کریں۔'
                  : 'Check an official bilty issued through Driver Dost or request a direct freight quote.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
              <Link
                to="/verify/"
                className={`btn-animated inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{isUrdu ? 'بلٹی تصدیق' : 'Verify Bilty'}</span>
              </Link>
              <Link
                to="/booking/"
                className={`btn-animated inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors shadow-sm ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                <span>{isUrdu ? 'کرایہ و بکنگ' : 'Get Quote'}</span>
                <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
