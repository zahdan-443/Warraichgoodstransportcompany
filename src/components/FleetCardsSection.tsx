import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLEET_DATA } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { TiltCard } from './MotionPrimitives';
import { Vehicle360Viewer } from './Vehicle360Viewer';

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

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {FLEET_DATA.map((truck, idx) => {
            const title = isUrdu ? truck.nameUrdu : truck.nameEnglish;
            const capacity = isUrdu ? truck.capacityUrdu : truck.capacity;
            const altText = isUrdu ? (truck.altUrdu || truck.nameUrdu) : (truck.altEnglish || truck.nameEnglish);
            return (
              <TiltCard key={truck.id} id={`fleet-card-${truck.id}`} data-reveal="" data-reveal-variant="zoom-in" style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white min-h-[360px] xl:min-h-[380px] shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] hover:shadow-[0_24px_55px_-18px_rgba(15,23,42,0.35)] transition-all duration-300">
                <div className="relative h-[250px] sm:h-[290px] xl:h-[270px] bg-[radial-gradient(ellipse_at_50%_35%,#f8fafc_0%,#eef2f7_45%,#dbe4ee_100%)] border-b border-slate-200 overflow-hidden">
                  <Vehicle360Viewer
                    src={getAssetUrl(truck.image)}
                    alt={altText}
                    contain
                    className="absolute inset-0 z-0"
                    imageClassName=""
                    badge={isUrdu ? '360° ویو' : '360° VIEW'}
                    hint={isUrdu ? 'ہوور پر پاپ اپ • گھمائیں • کلک کریں' : 'Hover to pop • Drag to rotate • Click to enlarge'}
                    enlargeLabel={isUrdu ? 'بڑا دیکھنے کے لیے کلک کریں' : 'Click to enlarge'}
                  />
                  <div className="absolute top-3 left-3 z-10 pointer-events-none">
                    <span className="inline-flex rounded-full border border-slate-300/70 bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 backdrop-blur-sm shadow-sm">
                      {isUrdu ? 'مخصوص FTL' : 'Dedicated FTL'}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 z-10 pointer-events-none">
                    <span className="text-[11px] font-mono font-bold text-amber-900 bg-amber-50/95 px-2.5 py-1.5 rounded-lg border border-amber-200 shadow-sm">
                      {capacity}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 p-5 sm:p-6 bg-white">
                  <div className="space-y-2.5">
                    <h3 className={`text-lg sm:text-xl font-black text-slate-950 group-hover:text-amber-700 transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {title}
                    </h3>
                    <p className={`text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {getSingleLineDesc(truck.id)}
                    </p>
                    <div className="pt-3 border-t border-slate-200">
                      <Link to="/fleet/" className={`inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 transition-all ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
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
