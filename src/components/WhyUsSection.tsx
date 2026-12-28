import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { TiltCard } from './MotionPrimitives';

export const WhyUsSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const guarantees = [
    {
      id: 'ftl',
      titleEn: 'Dedicated Trucks Only',
      titleUr: 'صرف مخصوص فل لوڈ گاڑی',
      descEn: 'We book full trucks only, so your goods are never mixed with anyone else’s.',
      descUr: 'زیرو پارسل مکسنگ، صرف اور صرف سنگل پارٹی مال برداری بغیر کسی رکاوٹ کے۔',
      to: '/services/',
      image: './images/why-dedicated-trucks-only.webp',
    },
    {
      id: 'scale',
      titleEn: 'Computer Scale Slips',
      titleUr: 'کمپیوٹرائزڈ کانٹا پرچی',
      descEn: 'Official weight slips from computer scales given right after loading.',
      descUr: 'لوڈنگ کے فوری بعد سرکاری کانٹا پرچی اور قانونی ایکسل لوڈ کی 100% پابندی۔',
      to: '/services/',
      image: './images/why-computer-scale-slips.webp',
    },
    {
      id: 'safety',
      titleEn: 'Waterproof Tarpaulins',
      titleUr: 'ڈبل واٹر پروف ترپال تحفظ',
      descEn: 'Thick waterproof tarpaulins protect your load from rain, sun, and road dust.',
      descUr: 'بارش اور نمی سے مکمل حفاظت کے لیے ڈبل واٹر پروف ہیوی ترپال کی لازمی ضمانت۔',
      to: '/services/',
      image: './images/why-waterproof-tarpaulins.webp',
    },
    {
      id: 'dispatch',
      titleEn: 'Direct Truck Booking',
      titleUr: 'تیز رفتار ٹرک بکنگ',
      descEn: 'Quick truck booking for local and inter-city routes with direct driver phone contact.',
      descUr: 'ڈرائیور کا ذاتی رابطہ اور موٹروے پر نان اسٹاپ سفر، بروقت اور محفوظ ترسیل۔',
      to: '/booking/',
      image: './images/why-24-7-truck-booking.webp',
    },
  ];

  return (
    <section id="why-us" className="py-14 sm:py-18 md:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className={`inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.16em] uppercase text-[#a16207] mb-3 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d9a441]" />
            {isUrdu ? 'ہماری بنیادی ضمانتیں' : 'Our Guarantees'}
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d9a441]" />
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {isUrdu ? 'کارپوریٹ سطح کا اعتماد اور شفافیت' : 'Why Traders & Families Across Pakistan Choose Warraich Goods'}
          </h2>
          <p className={`mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            {isUrdu ? 'ہم عام پارسل یا لوز کارگو نہیں کرتے؛ ہماری تمام سروسز صرف سنگل پارٹی مال برداری کے لیے مخصوص ہیں۔' : 'We provide full dedicated trucks with rates confirmed after load details, scale slips, and careful handling for every trip.'}
          </p>
        </div>

        {/* 4 Clean Cards: Single column on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {guarantees.map((item, idx) => {
            const title = isUrdu ? item.titleUr : item.titleEn;
            const desc = isUrdu ? item.descUr : item.descEn;

            return (
              <TiltCard
                key={item.id}
                data-reveal=""
                data-reveal-variant="zoom-in"
                style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900 min-h-[300px] shadow-[0_10px_30px_-18px_rgba(15,23,42,0.65)] hover:shadow-[0_20px_45px_-18px_rgba(15,23,42,0.75)] transition-all duration-300"
              >
                <img src={getAssetUrl(item.image)} alt={title} width={800} height={600} loading="lazy" decoding="async" referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center card-hover-zoom hover-pop-img" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-900/10 group-hover:via-slate-950/45 transition-colors duration-300" />
                <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-end p-5 sm:p-6">
                  <div className="pt-24 space-y-2.5">
                    <h3 className={`text-base sm:text-lg font-black text-white group-hover:text-[#f3d38a] transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{title}</h3>
                    <p className={`text-xs sm:text-sm text-slate-100/95 leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{desc}</p>
                    <div className="pt-3 border-t border-white/15">
                      <Link to={item.to} className={`inline-flex items-center gap-1.5 text-xs font-bold text-[#f3d38a] hover:text-amber-200 transition-all ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                        <span>{isUrdu ? 'مزید جانیں' : 'Learn more'}</span>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 ${isUrdu ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                      </Link>
                    </div>
                  </div>
                </div>

              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
