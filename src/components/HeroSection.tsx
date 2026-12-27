import React, { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MessageCircle, ArrowRight, MapPin, ShieldCheck, Truck, Clock3 } from 'lucide-react';
import { COMPANY_INFO, FOUNDED_YEAR, YEARS_IN_SERVICE } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { useInView, useParallax } from '../hooks/useMotion';
import { MOTION_CONFIG } from '../config/motionConfig';
import { CountUp } from './MotionPrimitives';

const ROUTE_CITY_LINKS = [
  { en: 'Samundri', ur: 'سمندری', to: '/goods-transport-faisalabad-samundri/' },
  { en: 'Faisalabad', ur: 'فیصل آباد', to: '/goods-transport-faisalabad-samundri/' },
  { en: 'Lahore', ur: 'لاہور', to: '/samundri-to-lahore-goods-transport/' },
  { en: 'Multan', ur: 'ملتان', to: '/samundri-to-multan-goods-transport/' },
  { en: 'Islamabad', ur: 'اسلام آباد', to: '/samundri-to-islamabad-rawalpindi-shifting/' },
  { en: 'Karachi', ur: 'کراچی', to: '/samundri-to-karachi-goods-transport/' },
];

export const HeroSection: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const heroRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const contentLayerRef = useRef<HTMLDivElement | null>(null);
  const isHeroInView = useInView(heroRef, '100px');

  const parallaxLayers = useMemo(
    () => [
      { ref: bgLayerRef, speed: 0.12, maxOffset: 56 },
      { ref: contentLayerRef, speed: -0.03, maxOffset: 18 },
    ],
    []
  );
  useParallax(heroRef, parallaxLayers, isHeroInView);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    isUrdu
      ? 'السلام علیکم وڑائچ گڈز ٹرانسپورٹ! مجھے گاڑی بکنگ/کوٹیشن چاہیے۔'
      : 'Hello Warraich Goods, I need a truck booking/quote.'
  )}`;

  const cityLinks = ROUTE_CITY_LINKS;

  return (
    <section ref={heroRef} id="hero" className={`relative overflow-hidden bg-[#070b14] text-white ${isHeroInView ? '' : 'anim-paused'}`}>
      <div className="relative min-h-[88svh] sm:min-h-[92vh] lg:min-h-[94vh] flex items-end">
        {/* Cinematic video background */}
        <div ref={bgLayerRef} className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={getAssetUrl('videos/hero-poster.jpg')}
            alt={isUrdu ? 'پاکستان میں وڑائچ گڈز ٹرانسپورٹ ہائی وے کارگو ٹرک' : 'Warraich Goods Transport commercial freight truck on a Pakistan highway'}
            width={1280}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
          />
          <video
            className="hero-ken-burns absolute inset-0 h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={getAssetUrl('videos/hero-poster.jpg')}
            aria-hidden="true"
          >
            <source src={getAssetUrl('videos/hero-logistics.mp4')} type="video/mp4" />
          </video>
          {/* Cinematic grading */}
          <div className="absolute inset-0 bg-[#070b14]/45" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,11,20,0.92)_0%,rgba(7,11,20,0.62)_38%,rgba(7,11,20,0.18)_72%,rgba(7,11,20,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0.35)_0%,rgba(7,11,20,0.05)_35%,rgba(7,11,20,0.55)_72%,rgba(7,11,20,0.96)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(217,164,65,0.22),transparent_35%),radial-gradient(ellipse_at_20%_80%,rgba(56,189,248,0.10),transparent_30%)]" />
          {/* subtle film grain feel via noise-like pattern */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 160 160\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")'}} />
        </div>

        {/* Ambient animated accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <div className="absolute top-[18%] right-[12%] h-40 w-40 rounded-full bg-amber-400/10 blur-3xl animate-pulse" />
          <div className="absolute bottom-[28%] left-[8%] h-28 w-28 rounded-full bg-sky-400/10 blur-2xl" />
          <div className="absolute top-0 left-[12%] h-full w-px bg-gradient-to-b from-transparent via-white/5 to-transparent hidden lg:block" />
          <div className="absolute top-0 left-[12%] h-24 w-px bg-gradient-to-b from-[#d9a441]/70 to-transparent hidden lg:block" />
        </div>

        <div ref={contentLayerRef} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left: cinematic copy */}
            <div className="lg:col-span-7 xl:col-span-7">
              <div className="hero-stagger-1 flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-[#d9a441] to-amber-300" />
                <span className={`text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#f3d38a]/95 ${isUrdu ? 'font-urdu tracking-normal' : 'font-sans'}`}>
                  {isUrdu ? 'وڑائچ گڈز ٹرانسپورٹ • سمندری' : 'Warraich Goods Transport • Samundri'}
                </span>
              </div>

              <div className="hero-stagger-1">
                {isUrdu ? (
                  <h1 className="font-urdu text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.52] sm:leading-[1.48] tracking-normal text-white">
                    <span className="block">پورے پاکستان میں</span>
                    <span className="block mt-1 sm:mt-2 pb-2 bg-gradient-to-r from-[#f6dea0] via-[#d9a441] to-amber-300 bg-clip-text text-transparent">
                      بھاری بھر کم مال کی منتقلی۔
                    </span>
                  </h1>
                ) : (
                  <h1 className="font-sans text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.06] sm:leading-[1.04] tracking-tight text-white">
                    <span className="block">Nationwide</span>
                    <span className="block mt-1 sm:mt-2 pb-1 bg-gradient-to-r from-[#f6dea0] via-[#d9a441] to-amber-300 bg-clip-text text-transparent">
                      Freight.
                    </span>
                    <span className="block mt-1 sm:mt-2 text-white/95">Done Right.</span>
                  </h1>
                )}
              </div>

              <div className="hero-stagger-2 mt-5 sm:mt-6 max-w-xl">
                <p className={`text-base sm:text-lg text-slate-200/90 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu
                    ? 'سمندری میں گڈز ٹرانسپورٹ، ٹرک رینٹل، ہوم شفٹنگ، کمرشل گڈز ٹرانسپورٹ اور واپسی لوڈ — فیصل آباد، لاہور، اسلام آباد، ملتان اور کراچی کے لیے مکمل گاڑی (FTL)۔'
                    : 'Goods Transport in Samundri, Truck Rental, Home Shifting, Commercial Goods Transport, and Return Load to Samundri — dedicated full trucks to Faisalabad, Lahore, Islamabad, Multan & Karachi.'}
                </p>
              </div>

              <div className="hero-stagger-3 mt-7 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <a
                  id="hero-whatsapp-btn"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cta-subtle-pulse btn-animated group inline-flex w-full sm:w-auto min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#d9a441] to-amber-400 px-7 py-3.5 text-sm sm:text-base font-black text-slate-950 shadow-[0_18px_45px_-16px_rgba(217,164,65,0.95)] transition-all hover:from-[#e7be5a] hover:to-amber-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <MessageCircle className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110" />
                  <span>{isUrdu ? 'واٹس ایپ پر کوٹ لیں' : 'Get a Quote'}</span>
                  <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isUrdu ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                </a>
                <a
                  id="hero-call-now-btn"
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  className={`btn-animated inline-flex w-full sm:w-auto min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/[0.10] hover:border-amber-300/30 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <PhoneCall className="h-4 w-4 text-[#f3d38a]" />
                  <span className="font-mono tracking-wide">{COMPANY_INFO.phone1}</span>
                </a>
              </div>

              <div className="hero-stagger-4 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-slate-300/90">
                <span className={`inline-flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><ShieldCheck className="w-3.5 h-3.5 text-[#f3d38a]" />{isUrdu ? 'FBR ایکٹو ٹیکس پیئر' : 'FBR Active Taxpayer'}</span>
                <span className={`inline-flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Clock3 className="w-3.5 h-3.5 text-sky-300" />{isUrdu ? 'واٹس ایپ 24/7' : 'WhatsApp 24/7'}</span>
                <span className={`inline-flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Truck className="w-3.5 h-3.5 text-amber-300" />{isUrdu ? 'صرف FTL — کوئی لووز کارگو نہیں' : 'FTL Only — No loose cargo'}</span>
              </div>
            </div>

            {/* Right: cinematic route/dispatch card */}
            <div className="lg:col-span-5 xl:col-span-5 hero-stagger-3">
              <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-5 sm:p-6 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.75)] overflow-hidden">
                <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />

                <div className="relative flex items-center justify-between gap-4 mb-5">
                  <div>
                    <p className={`text-[10px] font-extrabold tracking-[0.18em] uppercase text-[#f3d38a] ${isUrdu ? 'font-urdu tracking-normal' : 'font-sans'}`}>{isUrdu ? 'لائیو ڈسپیچ روٹ' : 'Dispatch Network'}</p>
                    <p className={`mt-1 text-lg sm:text-xl font-black text-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'سمندری سے پورے پاکستان تک' : 'From Samundri to Pakistan'}</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d9a441]/15 border border-[#d9a441]/25 text-[#f3d38a]">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>

                {/* Route visual */}
                <div className="relative rounded-2xl border border-white/10 bg-slate-950/35 p-4 mb-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-300 mb-3">
                    <span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'سمندری' : 'Samundri'}</span>
                    <span className={`text-[#f3d38a] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'براہِ راست FTL' : 'Direct FTL'}</span>
                    <span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'کراچی' : 'Karachi'}</span>
                  </div>
                  <div className="relative h-10 flex items-center">
                    <div className="absolute left-0 right-0 h-[2px] rounded-full bg-white/10" />
                    <div className="absolute left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#d9a441] via-amber-300/70 to-sky-300/60 opacity-80" />
                    <div className="absolute left-0 right-0 flex items-center justify-between px-0">
                      {[0,1,2,3,4].map((i) => (
                        <span key={i} className={`relative flex h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-[#d9a441]' : i === 4 ? 'bg-sky-300' : 'bg-white/40'}`}>
                          <span className={`absolute inset-0 rounded-full ${i === 0 || i === 4 ? 'animate-ping opacity-30' : ''} ${i===0?'bg-[#d9a441]': i===4?'bg-sky-300':''}`} />
                        </span>
                      ))}
                    </div>
                    {MOTION_CONFIG.heroRoadAndTruck && (
                      <div className="hero-truck-drive absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center">
                        <div className="ml-4 rounded-full bg-[#0b1220] border border-amber-300/30 p-1.5 shadow-lg shadow-amber-500/10">
                          <Truck className="w-4 h-4 text-[#f3d38a]" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cityLinks.map((c, i) => (
                      <Link
                        key={c.en}
                        to={c.to}
                        className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-colors ${
                          i === 0
                            ? 'bg-amber-400/15 text-amber-100 border-amber-300/20 hover:bg-amber-400/25'
                            : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15 hover:text-white'
                        } ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                      >
                        {isUrdu ? c.ur : c.en}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: isUrdu ? 'شہزور' : 'Shahzor', cap: isUrdu ? '9 فٹ × 5.5 فٹ' : '9 ft × 5.5 ft', to: '/fleet/#fleet-card-shahzor' },
                    { label: isUrdu ? 'مزدا' : 'Mazda', cap: isUrdu ? '12 تا 20 فٹ' : '12–20 ft body', to: '/fleet/#fleet-card-mazda-16ft' },
                    { label: isUrdu ? 'بیڈفورڈ / سیمپل' : 'Bedford / Sample', cap: isUrdu ? 'ہیوی / طویل باڈی' : 'Heavy & Extended', to: '/fleet/#fleet-card-bedford' },
                  ].map((t) => (
                    <Link
                      key={t.label}
                      to={t.to}
                      className="rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.10] px-2.5 py-2.5 text-center transition-colors"
                    >
                      <div className={`text-xs font-bold text-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{t.label}</div>
                      <div className="text-[10px] font-mono text-[#f3d38a] mt-0.5">{t.cap}</div>
                    </Link>
                  ))}
                </div>

                <Link to="/booking/" className={`btn-animated group flex items-center justify-between gap-3 rounded-2xl bg-white text-slate-950 px-4 py-3.5 font-black text-sm transition-all hover:bg-amber-50 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  <span>{isUrdu ? 'ابھی بکنگ / کوٹیشن حاصل کریں' : 'Book a truck / Get quote'}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-[#f3d38a] transition-transform group-hover:translate-x-1">
                    <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom stats strip */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 border-t border-white/10 pt-6">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-[#f3d38a] font-mono tabular-nums">
                <span>{YEARS_IN_SERVICE}+</span>
              </div>
              <p className={`mt-1 text-[11px] sm:text-xs font-semibold text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? `سالوں کا تجربہ (${FOUNDED_YEAR} سے)` : `Years of service (since ${FOUNDED_YEAR})`}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-sky-300 font-mono tabular-nums">
                <CountUp end={42} start={1} suffix="+" duration={700} />
              </div>
              <p className={`mt-1 text-[11px] sm:text-xs font-semibold text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'شہروں تک کوریج' : 'Cities covered'}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono tabular-nums">
                <CountUp end={9} />
              </div>
              <p className={`mt-1 text-[11px] sm:text-xs font-semibold text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'گاڑیوں کے آپشنز' : 'Truck options'}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-white font-mono tabular-nums">100%</div>
              <p className={`mt-1 text-[11px] sm:text-xs font-semibold text-slate-300 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'مخصوص FTL (شیئرنگ نہیں)' : 'Dedicated FTL (no sharing)'}</p>
            </div>
          </div>
        </div>

        {/* Bottom cinematic city ticker */}
        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-black/25 backdrop-blur-sm">
          <div className="marquee-container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 overflow-hidden">
            <div className="marquee-track flex items-center gap-6 whitespace-nowrap">
              {[...Array(2)].map((_, dup) => (
                <div key={dup} className="flex items-center gap-6">
                  {(isUrdu ? ['سمندری','فیصل آباد','لاہور','کراچی','اسلام آباد','راولپنڈی','ملتان','پشاور','کوئٹہ','سیالکوٹ','گوجرانوالہ','بہاولپور'] : ['SAMUNDRI','FAISALABAD','LAHORE','KARACHI','ISLAMABAD','RAWALPINDI','MULTAN','PESHAWAR','QUETTA','SIALKOT','GUJRANWALA','BAHAWALPUR']).map((city) => (
                    <span key={`${dup}-${city}`} className={`inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-white/55 ${isUrdu ? 'font-urdu tracking-normal' : 'font-sans'}`}>
                      <span className="h-1 w-1 rounded-full bg-[#d9a441]" />
                      {city}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
