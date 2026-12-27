import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BusinessIntroCard } from '../components/BusinessIntroCard';
import { WhyUsSection } from '../components/WhyUsSection';
import { DriverAppSection } from '../components/DriverAppSection';
import { useLanguage } from '../context/LanguageContext';

export const AboutPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <div className="motion-page bg-slate-50">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'About Us', labelUr: 'کاروباری تعارف' },
        ]}
      />

      {/* Company History (since 2008), Proprietor Zahdan Nasar Warraich, Office, Map & FBR/NTN */}
      <BusinessIntroCard headingAs="h1" />

      {/* Consolidated Guarantees Section (anchored for homepage summary links) */}
      <div id="guarantees" className="scroll-mt-28">
        <WhyUsSection />
      </div>

      {/* Consolidated Driver Dost Android App Summary (anchored for homepage summary links) */}
      <div id="driver-dost" className="scroll-mt-28">
        <DriverAppSection />
      </div>

      {/* Clear Cross-Links Back to Booking, Fleet & Bilty Verification */}
      <section className="py-10 sm:py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h2 className="text-lg sm:text-xl font-black text-slate-950">
                {isUrdu
                  ? 'گاڑی منتخب کریں، کرایہ پوچھیں یا بلٹی تصدیق کریں'
                  : 'Explore Our Fleet, Request a Quote, or Verify a Bilty'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isUrdu
                  ? 'ہمارے تمام 9 کمرشل ٹرکس دیکھیں یا واٹس ایپ کے ذریعے فوری بکنگ شروع کریں۔'
                  : 'Compare our exact 9 WhatsApp-verified trucks or jump straight to booking and bilty lookup.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              <Link
                to="/fleet/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <Truck className="w-4 h-4 text-slate-700 flex-shrink-0" />
                <span>{isUrdu ? 'ہماری گاڑیاں' : 'View Fleet'}</span>
              </Link>
              <Link
                to="/verify/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{isUrdu ? 'بلٹی تصدیق' : 'Verify Bilty'}</span>
              </Link>
              <Link
                to="/booking/"
                className={`btn-animated inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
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
