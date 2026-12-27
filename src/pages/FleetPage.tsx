import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FleetSection } from '../components/FleetSection';
import { CargoCategoriesSection } from '../components/CargoCategoriesSection';
import { FleetSpecificationsSection } from '../components/FleetSpecificationsSection';
import { useLanguage } from '../context/LanguageContext';

export const FleetPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <div className="motion-page" data-reveal="fade-up">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Fleet', labelUr: 'ہماری گاڑیاں' },
        ]}
      />

      {/* Full Exact 9-Vehicle Fleet Section */}
      <FleetSection preview={false} />

      {/* Cargo Categories & Industry Specializations */}
      <CargoCategoriesSection />

      {/* Fleet-Unique Comparison Matrix, Pre-Dispatch Checklist & Fleet FAQs */}
      <FleetSpecificationsSection />

      {/* Cross-Links to Booking, Services & Route Guides */}
      <section className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h2 className="text-lg sm:text-xl font-black text-slate-950">
                {isUrdu ? 'اپنی مطلوبہ گاڑی کے لیے کرایہ معلوم کریں' : 'Ready to Request a Quote for Your Truck?'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isUrdu
                  ? 'بکنگ فارم میں گاڑی پہلے سے منتخب کریں یا اپنے شہر کے روٹ کی تفصیل دیکھیں۔'
                  : 'Preselect your exact vehicle on the booking form or browse our dedicated corridor guides.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              <Link
                to="/service-areas/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>{isUrdu ? 'روٹس و شہر' : 'View Routes'}</span>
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
