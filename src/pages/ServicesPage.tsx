import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CorporateCredibilitySection } from '../components/CorporateCredibilitySection';
import { FtlWorkflowSection } from '../components/FtlWorkflowSection';
import { CargoSafetySection } from '../components/CargoSafetySection';
import { useLanguage } from '../context/LanguageContext';

export const ServicesPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <div className="motion-page" data-reveal="fade-up">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Services', labelUr: 'سروسز' },
        ]}
      />

      {/* Corporate Credibility, Clickable Service Cards & Tax Compliance (FBR NTN) */}
      <CorporateCredibilitySection />

      {/* Dedicated FTL Booking Workflow & Non-Stop Transit Advantages */}
      <FtlWorkflowSection />

      {/* 100% Waterproof Tarpaulin & Cargo Safety */}
      <CargoSafetySection />

      {/* Cross-Links to Fleet, Service Areas & Booking */}
      <section className="py-10 sm:py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h2 className="text-lg sm:text-xl font-black text-slate-950">
                {isUrdu ? 'موزوں گاڑی اور روٹ منتخب کر کے کوٹ لیں' : 'Match Your Service With the Right Truck & Route'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isUrdu
                  ? 'ہمارے 9 گاڑیوں کے فلیٹ کا موازنہ کریں یا واٹس ایپ کے ذریعے لوڈ تفصیلات بھیج کر کرایہ پوچھیں۔'
                  : 'Compare our 9 dedicated vehicles, check covered routes, or send your load details on WhatsApp.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              <Link
                to="/fleet/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <Truck className="w-4 h-4 text-slate-700 flex-shrink-0" />
                <span>{isUrdu ? 'فلیٹ دیکھیں' : 'Compare Fleet'}</span>
              </Link>
              <Link
                to="/service-areas/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>{isUrdu ? 'سروس ایریاز' : 'Service Areas'}</span>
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
