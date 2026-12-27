import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLEET_CATEGORIES, FLEET_DATA } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { Vehicle360Viewer } from './Vehicle360Viewer';

export const FleetCardsSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const categories = FLEET_CATEGORIES.filter((c) => c.id !== 'all');

  const getCategoryMeta = (id: string) => {
    switch (id) {
      case 'small-pickup':
        return {
          titleEn: 'Small Pickup (Shahzor & JAC)',
          titleUr: 'چھوٹی پک اپ (Shahzor و JAC)',
          specEn: '2 Models · 9 ft body',
          specUr: '2 ماڈلز · 9 فٹ باڈی',
          descEn: 'Compact full-load pickups for quick city runs, 1–2 room shifting, and shop stock.',
          descUr: 'تیز شہری ڈلیوری، 1–2 کمروں کی شفٹنگ اور دکان کے سامان کے لیے کمپیکٹ پک اپ۔',
          targetId: 'shahzor',
        };
      case 'mazda':
        return {
          titleEn: 'Mazda Trucks (12–20 ft)',
          titleUr: 'مزدا ٹرکس (12 تا 20 فٹ)',
          specEn: '5 Sizes · up to 12+ Ton',
          specUr: '5 سائز · 12+ ٹن تک',
          descEn: '12 ft, 14 ft (on requirement), 16 ft, 18 ft (7 ft option), and 20 ft commercial trucks.',
          descUr: '12 و 14 فٹ (ضرورت پر)، 16 فٹ، 18 فٹ (7 فٹ آپشن) اور 20 فٹ کمرشل ٹرکس۔',
          targetId: 'mazda-16ft',
        };
      case 'bedford':
        return {
          titleEn: 'Bedford Truck',
          titleUr: 'Bedford Truck',
          specEn: '14–16 ft · 22 Ton',
          specUr: '14–16 فٹ · 22 ٹن',
          descEn: '14 ft "Rakat Rocket" & 16 ft "Tralo" heavy trucks for machinery, steel, and port runs.',
          descUr: 'بھاری مشینری، سریا اور کراچی پورٹ روٹس کے لیے 14 فٹ "Rakat Rocket" و 16 فٹ "Tralo"۔',
          targetId: 'bedford',
        };
      case 'sample':
      default:
        return {
          titleEn: 'Sample Truck',
          titleUr: 'Sample Truck',
          specEn: '18 Ton · Inter-City',
          specUr: '18 ٹن · انٹرسٹی',
          descEn: 'Popular Pakistani medium-to-heavy cargo truck sized between Mazda and Bedford.',
          descUr: 'مزدا اور بیڈفورڈ کے درمیان کی مقبول پاکستانی 18 ٹن کارگو گاڑی۔',
          targetId: 'sample',
        };
    }
  };

  return (
    <section
      id="fleet-overview"
      className="py-14 sm:py-18 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p
            className={`text-xs font-bold tracking-[0.14em] uppercase text-amber-700 mb-2 ${fontClass}`}
          >
            {isUrdu ? 'کمرشل ٹرک فلیٹ' : 'Our Fleet Categories'}
          </p>
          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight ${fontClass}`}
          >
            {isUrdu
              ? '4 کیٹگریز میں 9 مخصوص گاڑیاں'
              : '9 Dedicated Vehicles Across 4 Categories'}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed ${fontClass}`}
          >
            {isUrdu
              ? 'Shahzor اور JAC پک اپ سے لے کر 12–20 فٹ Mazda، Sample (18 ٹن) اور Bedford (22 ٹن) تک — ہر گاڑی صرف آپ کے لوڈ کے لیے مخصوص ہوتی ہے۔'
              : 'From Shahzor and JAC pickups to 12–20 ft Mazda, Sample (18 Ton), and Bedford (22 Ton) trucks — every vehicle is dedicated solely to your load.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const meta = getCategoryMeta(cat.id);
            const count = FLEET_DATA.filter((v) => v.category === cat.id).length;
            const img = cat.image || './images/fleet-mazda-6-wheeler.webp';
            return (
              <article
                key={cat.id}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col"
              >
                <div className="relative h-52 bg-white border-b border-slate-100 p-3 flex items-center justify-center overflow-hidden">
                  <Vehicle360Viewer
                    src={getAssetUrl(img)}
                    alt={isUrdu ? meta.titleUr : meta.titleEn}
                    width={840}
                    height={560}
                    contain
                    enlargeLabel={isUrdu ? 'تصویر کا بڑا منظر' : 'Photo Preview'}
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p
                      className={`text-[11px] font-bold text-amber-700 tabular-nums mb-1.5 ${fontClass}`}
                    >
                      {isUrdu ? meta.specUr : meta.specEn}
                    </p>
                    <h3
                      className={`text-lg font-black text-slate-950 leading-snug ${fontClass}`}
                    >
                      {isUrdu ? meta.titleUr : meta.titleEn}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed ${fontClass}`}
                    >
                      {isUrdu ? meta.descUr : meta.descEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/fleet/#fleet-card-${meta.targetId}`}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-amber-700 transition-colors ${fontClass}`}
                    >
                      <span>
                        {isUrdu
                          ? `تمام ${count} تفصیلات دیکھیں`
                          : `View ${count > 1 ? `${count} models` : 'details'}`}
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                          isUrdu ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                        }`}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/fleet/"
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold px-6 py-3 text-sm shadow-xs transition-colors ${fontClass}`}
          >
            <span>
              {isUrdu
                ? 'تمام 9 گاڑیوں اور موازنہ ٹیبل دیکھیں'
                : 'View All 9 Vehicles & Comparison Table'}
            </span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
};
