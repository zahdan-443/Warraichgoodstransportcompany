import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Truck, ArrowRight, Calculator, Clock, Route as RouteIcon, Sparkles } from 'lucide-react';
import { MASTER_CITIES, FLEET_DATA } from '../data/companyData';
import { CORRIDOR_SEO_PAGES } from '../data/corridorsData';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedNumberRoll, Reveal, RouteTruckTrack } from './MotionPrimitives';

const QUICK_BAR_CITIES = [
  'samundri', 'faisalabad', 'gojra', 'toba-tek-singh', 'kamalia', 'sahiwal', 'okara',
  'lahore', 'multan', 'rawalpindi', 'islamabad', 'gujranwala', 'sialkot', 'sargodha',
  'bahawalpur', 'rahim-yar-khan', 'karachi', 'hyderabad', 'sukkur', 'peshawar', 'quetta',
]
  .map((id) => MASTER_CITIES.find((c) => c.id === id))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

export const QuickRouteRateBar: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const navigate = useNavigate();

  const [originId, setOriginId] = useState<string>('samundri');
  const [destinationId, setDestinationId] = useState<string>('karachi');
  const [vehicleId, setVehicleId] = useState<string>('mazda');

  const originCity = QUICK_BAR_CITIES.find((c) => c.id === originId);
  const destCity = QUICK_BAR_CITIES.find((c) => c.id === destinationId);
  const selectedTruck = FLEET_DATA.find((v) => v.id === vehicleId) || FLEET_DATA[0];

  const matchedCorridor =
    CORRIDOR_SEO_PAGES.find(
      (c) =>
        c.slug !== 'full-truckload-services-pakistan' &&
        ((c.originId === originId && c.destinationId === destinationId) ||
          (c.originId === destinationId && c.destinationId === originId))
    ) ||
    CORRIDOR_SEO_PAGES.find(
      (c) =>
        c.slug.startsWith('goods-transport-') &&
        c.slug !== 'goods-transport-faisalabad-samundri' &&
        (c.originId === originId || c.originId === destinationId)
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/booking/', { state: { originId, destinationId, vehicleId } });
  };

  return (
    <section data-reveal="zoom-in" aria-label={isUrdu ? 'فوری روٹ اور کرایہ چیک کریں' : 'Quick Route Rate Estimator'} className="relative bg-[#0b1220] py-6 sm:py-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="zoom-in">
          <form onSubmit={handleSubmit} className="surface-panel relative overflow-hidden rounded-3xl border-slate-200/90 p-4 sm:p-6">
            <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-amber-200/30 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-10 h-32 w-32 rounded-full bg-sky-200/30 blur-3xl pointer-events-none" />

            <div className="relative flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end xl:flex-nowrap">
              <div className="lg:w-52 xl:w-56 flex-shrink-0">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1 text-[11px] font-bold text-amber-800 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'فوری کوٹیشن' : 'Instant Quote'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-[#f3d38a] shadow-sm ring-1 ring-slate-800">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <p className={`text-sm sm:text-base font-black text-slate-950 leading-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'فوری کرایہ و بکنگ' : 'Quick Route Quote'}
                    </p>
                    <p className={`mt-0.5 text-[11px] sm:text-xs text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'شہر اور گاڑی منتخب کریں' : 'Select route and truck type'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="quick-origin-city" className={`mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <MapPin className="h-3.5 w-3.5 text-sky-700" />
                    <span>{isUrdu ? 'لوڈنگ شہر' : 'From City'}</span>
                  </label>
                  <select id="quick-origin-city" value={originId} onChange={(e) => setOriginId(e.target.value)}
                    className={`min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 shadow-sm transition-all focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-100 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {QUICK_BAR_CITIES.map((city) => <option key={city.id} value={city.id}>{isUrdu ? city.dropdownUrdu : city.dropdownEnglish}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="quick-destination-city" className={`mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{isUrdu ? 'منزل کا شہر' : 'To City'}</span>
                  </label>
                  <select id="quick-destination-city" value={destinationId} onChange={(e) => setDestinationId(e.target.value)}
                    className={`min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 shadow-sm transition-all focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-100 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {QUICK_BAR_CITIES.map((city) => <option key={city.id} value={city.id}>{isUrdu ? city.dropdownUrdu : city.dropdownEnglish}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="quick-truck-type" className={`mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <Truck className="h-3.5 w-3.5 text-amber-700" />
                    <span>{isUrdu ? 'گاڑی کی قسم' : 'Truck Type'}</span>
                  </label>
                  <select id="quick-truck-type" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}
                    className={`min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 shadow-sm transition-all focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-amber-100 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {FLEET_DATA.map((v) => <option key={v.id} value={v.id}>{isUrdu ? `${v.nameUrdu} (${v.capacityUrdu})` : `${v.nameEnglish} (${v.capacity})`}</option>)}
                  </select>
                </div>
              </div>

              <button id="quick-route-submit-btn" type="submit"
                className={`btn-animated inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-black text-white shadow-[0_12px_28px_-14px_rgba(15,23,42,0.8)] transition-all hover:bg-slate-800 xl:w-auto ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                <span>{isUrdu ? 'کرایہ چیک کریں' : 'Check Rate & Book'}</span>
                <ArrowRight className={`btn-arrow-icon h-4 w-4 flex-shrink-0 text-[#f3d38a] ${isUrdu ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="relative mt-4 flex flex-col gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center">
              <RouteTruckTrack compact className="flex-1" fromLabel={originCity ? (isUrdu ? originCity.nameUrdu : originCity.nameEnglish) : originId} toLabel={destCity ? (isUrdu ? destCity.nameUrdu : destCity.nameEnglish) : destinationId} />
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-[11px] sm:justify-end">
                <span className={`font-semibold text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'لوڈ گنجائش:' : 'Payload:'}</span>
                <AnimatedNumberRoll value={isUrdu ? selectedTruck.capacityUrdu : selectedTruck.capacity} className="font-mono font-bold text-slate-900" />
              </div>
            </div>

            {matchedCorridor && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-100 bg-amber-50/40 px-3.5 py-2.5 text-[11px] sm:text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-slate-700">
                  <span className={`inline-flex items-center gap-1.5 font-semibold ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <RouteIcon className="h-3.5 w-3.5 text-amber-700" />
                    <span>{isUrdu ? matchedCorridor.highwayUr : matchedCorridor.highwayEn}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-800">
                    <Clock className="h-3.5 w-3.5 text-sky-700" />
                    <span>{isUrdu ? matchedCorridor.transitUr : matchedCorridor.transitEn}</span>
                  </span>
                  <span className={`font-semibold text-emerald-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'دو طرفہ بیک ہال دستیاب' : 'Two-way & backhaul available'}</span>
                </div>
                <Link to={`/${matchedCorridor.slug}/`} className={`inline-flex items-center gap-1 font-bold text-slate-900 hover:text-amber-700 transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  <span>{isUrdu ? 'روٹ گائیڈ دیکھیں' : 'View Route Guide'}</span>
                  <ArrowRight className={`h-3.5 w-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
};
