import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Info } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAndReviewsSection } from '../components/FaqAndReviewsSection';
import { useLanguage } from '../context/LanguageContext';

export const FaqPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  return (
    <div className="motion-page" data-reveal="fade-up">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'FAQ', labelUr: 'عام سوالات' },
        ]}
      />

      <FaqAndReviewsSection headingAs="h1" isHomePreview={false} />

      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className={isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}>
              <h2 className="text-lg font-black text-slate-950">
                {isUrdu ? 'مزید معلومات درکار ہیں؟' : 'Still Have a Route or Truck Question?'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isUrdu
                  ? 'گاڑیوں کا موازنہ دیکھیں، ہمارے بارے میں پڑھیں یا براہِ راست کوٹ حاصل کریں۔'
                  : 'Compare our 9 trucks, read about our company guarantees, or request a WhatsApp quote.'}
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
                <span>{isUrdu ? 'فلیٹ' : 'Fleet'}</span>
              </Link>
              <Link
                to="/about/"
                className={`inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold px-4 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <Info className="w-4 h-4 text-blue-700 flex-shrink-0" />
                <span>{isUrdu ? 'تعارف' : 'About'}</span>
              </Link>
              <Link
                to="/booking/"
                className={`btn-animated inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <span>{isUrdu ? 'کوٹ لیں' : 'Get Quote'}</span>
                <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
