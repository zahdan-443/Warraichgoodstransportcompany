import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLEET_DATA } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { TiltCard } from './MotionPrimitives';

export const FleetCardsSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const getSingleLineDesc = (id: string) => {
    switch (id) {
      case 'shehzore': return isUrdu ? 'تیز رفتار لوکل و انٹرسٹی سنگل پارٹی فل گاڑی لوڈنگ۔' : 'Fast Shahzore pickups for local and city-to-city loads.';
      case 'mazda': return isUrdu ? 'درمیانے درجے کا کارگو اور بین الصوبائی فل ٹرک لوڈ۔' : 'Mid-size 6-wheeler trucks for factory stock and intercity trips.';
      case 'sample': return isUrdu ? 'توسیع شدہ چیسز اور والیم بیسڈ بلک صنعتی لوڈنگ۔' : 'Extended-body trucks for bulky and high-volume cargo.';
      case 'bedford': return isUrdu ? 'انتہائی وزنی اور طویل فاصلاتی کارگو و بندرگاہ ٹرانسپورٹ۔' : 'Heavy haulers for steel, machinery, and Karachi Port runs.';
      default: return '';
    }
  };

  return (
    <section id="fleet-overview" className="py-14 sm:py-18 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className={`inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.16em] uppercase text-[#a16207] mb-3 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d9a441]" />
            {isUrdu ? 'کمرشل ٹرک فلیٹ' : 'Commercial Fleet'}
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d9a441]" />
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 font-urdu tracking-tight">
            {isUrdu ? 'ہر لوڈ کے لیے درست ٹرک، ہر سفر کے لیے مکمل اعتماد' : 'The Right Truck for Every Load'}
          </h2>
          <p className={`mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {isUrdu ? 'شہزور سے بیڈفورڈ تک — ہر گاڑی صرف آپ کے مال کے لیے مخصوص، صاف اور پیشہ ورانہ طریقے سے بک کی جاتی ہے۔' : 'From Shahzore pickups to Bedford haulers — every truck is booked exclusively for your cargo with professional handling.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FLEET_DATA.map((truck, idx) => {
            const title = isUrdu ? truck.nameUrdu : truck.nameEnglish;
            const capacity = isUrdu ? truck.capacityUrdu : truck.capacity;
            const altText = isUrdu ? (truck.altUrdu || truck.nameUrdu) : (truck.altEnglish || truck.nameEnglish);
            return (
              <TiltCard key={truck.id} id={`fleet-card-${truck.id}`} data-reveal="" data-reveal-variant="zoom-in" style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900 min-h-[300px] shadow-[0_10px_30px_-18px_rgba(15,23,42,0.65)] hover:shadow-[0_20px_45px_-18px_rgba(15,23,42,0.75)] transition-all duration-300">
                <img src={getAssetUrl(truck.image)} alt={altText} width={560} height={312} loading="lazy" decoding="async" referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center card-hover-zoom" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-900/10 group-hover:via-slate-950/45 transition-colors duration-300" />
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/25 to-transparent" />

                <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex rounded-full border border-white/15 bg-slate-950/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                      {isUrdu ? 'مخصوص FTL' : 'Dedicated FTL'}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#f3d38a] bg-slate-950/70 px-2.5 py-1.5 rounded-lg border border-amber-300/20 shadow-sm">
                      {capacity}
                    </span>
                  </div>

                  <div className="pt-16 space-y-2.5">
                    <h3 className={`text-lg sm:text-xl font-black text-white group-hover:text-[#f3d38a] transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {title}
                    </h3>
                    <p className={`text-xs sm:text-sm text-slate-100/95 leading-relaxed line-clamp-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {getSingleLineDesc(truck.id)}
                    </p>
                    <div className="pt-3 border-t border-white/15">
                      <Link to="/fleet/" className={`inline-flex items-center gap-1.5 text-xs font-bold text-[#f3d38a] hover:text-amber-200 transition-all ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                        <span>{isUrdu ? 'تفصیلات دیکھیں' : 'View details'}</span>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 ${isUrdu ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                      </Link>
                    </div>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        <div data-reveal="" className="mt-9 text-center">
          <Link to="/fleet/" className={`btn-animated inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-950 hover:text-white text-slate-900 font-bold px-6 py-3 text-sm shadow-sm transition-all ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            <span>{isUrdu ? 'تمام گاڑیاں اور تفصیلات دیکھیں' : 'View all trucks & specs'}</span>
            <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
};
