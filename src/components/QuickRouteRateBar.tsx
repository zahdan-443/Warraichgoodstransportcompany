import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Truck,
  ArrowRight,
  MessageCircle,
  Clock,
  Route as RouteIcon,
  AlertCircle,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FLEET_DATA,
  MASTER_CITIES,
  PICKUP_CITY_IDS,
  SERVICE_MODEL_EN,
  SERVICE_MODEL_UR,
} from '../data/companyData';
import { buildBookingUrl } from '../utils/bookingLink';
import { buildQuoteWhatsAppText } from '../utils/whatsapp';
import { CORRIDOR_SEO_PAGES } from '../data/corridorsData';
import { useLanguage } from '../context/LanguageContext';

const QUICK_BAR_CITY_IDS = [
  ...PICKUP_CITY_IDS,
  'sheikhupura',
  'toba-tek-singh',
  'jaranwala',
  'sahiwal',
  'okara',
  'lahore',
  'multan',
  'rawalpindi',
  'islamabad',
  'gujranwala',
  'sialkot',
  'sargodha',
  'bahawalpur',
  'rahim-yar-khan',
  'karachi',
  'hyderabad',
  'sukkur',
  'peshawar',
  'quetta',
];

const QUICK_BAR_CITIES = [...new Set(QUICK_BAR_CITY_IDS)]
  .map((id) => MASTER_CITIES.find((c) => c.id === id))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

export const QuickRouteRateBar: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';
  const navigate = useNavigate();

  const [originId, setOriginId] = useState<string>('');
  const [destinationId, setDestinationId] = useState<string>('');
  const [vehicleId, setVehicleId] = useState<string>('');
  const [routeError, setRouteError] = useState<string>('');
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const originCity = QUICK_BAR_CITIES.find((c) => c.id === originId);
  const destCity = QUICK_BAR_CITIES.find((c) => c.id === destinationId);
  const selectedTruck = FLEET_DATA.find((v) => v.id === vehicleId);

  const originLabel = originCity
    ? isUrdu
      ? originCity.nameUrdu
      : originCity.nameEnglish
    : originId;
  const destLabel = destCity
    ? isUrdu
      ? destCity.nameUrdu
      : destCity.nameEnglish
    : destinationId;
  const truckLabel = selectedTruck ? (isUrdu ? selectedTruck.nameUrdu : selectedTruck.nameEnglish) : (isUrdu ? 'گاڑی منتخب کریں' : 'Select vehicle');
  const truckSize = selectedTruck ? (isUrdu ? selectedTruck.sizeBadgeUr : selectedTruck.sizeBadgeEn) : '';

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

  const handleOriginChange = (val: string) => {
    setOriginId(val);
    setHasSubmitted(false);
    setRouteError('');
  };

  const handleDestChange = (val: string) => {
    setDestinationId(val);
    setHasSubmitted(false);
    setRouteError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!originId || !destinationId || !vehicleId) {
      setHasSubmitted(false);
      setRouteError(
        isUrdu
          ? 'روانگی، منزل اور گاڑی منتخب کریں۔'
          : 'Please select From city, To city and vehicle.'
      );
      return;
    }
    if (originId === destinationId) {
      setHasSubmitted(false);
      setRouteError(
        isUrdu
          ? 'لوڈنگ اور منزل کا شہر مختلف منتخب کریں۔'
          : 'Please select two different cities for From and To.'
      );
      return;
    }
    setRouteError('');
    setHasSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    buildQuoteWhatsAppText(isUrdu, {
      route: isUrdu ? `${originLabel} ← ${destLabel}` : `${originLabel} → ${destLabel}`,
      vehicle: `${truckLabel} (${truckSize})`,
    })
  );

  return (
    <section
      aria-label={isUrdu ? 'واٹس ایپ پر کوٹ حاصل کریں' : 'Get Quote on WhatsApp'}
      className="relative bg-[#0b1220] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="lg:w-56 flex-shrink-0">
              <p
                className={`text-xs font-bold uppercase tracking-wider text-amber-700 mb-1 ${fontClass}`}
              >
                {isUrdu ? 'براہِ راست ڈسپیچ کوٹ' : 'Direct Dispatch'}
              </p>
              <h2 className={`text-lg font-black text-slate-950 leading-tight ${fontClass}`}>
                {isUrdu ? 'واٹس ایپ پر کوٹ حاصل کریں' : 'Get Quote on WhatsApp'}
              </h2>
              <p className={`mt-1 text-xs text-slate-600 ${fontClass}`}>
                {isUrdu
                  ? 'روٹ اور 9 گاڑیوں میں سے انتخاب کریں'
                  : 'Choose route & any of our 9 vehicles'}
              </p>
            </div>

            <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="quick-origin-city"
                  className={`mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 ${fontClass}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-sky-700 flex-shrink-0" />
                  <span>{isUrdu ? 'کہاں سے (From)' : 'From'}</span>
                </label>
                <select
                  id="quick-origin-city"
                  value={originId}
                  onChange={(e) => handleOriginChange(e.target.value)}
                  className={`min-h-[48px] w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${fontClass} ${
                    routeError
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-amber-500 focus:ring-amber-200'
                  }`}
                >
                  <option value="">{isUrdu ? 'شہر منتخب کریں' : 'Select City'}</option>
                  {QUICK_BAR_CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {isUrdu ? city.dropdownUrdu : city.dropdownEnglish}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quick-destination-city"
                  className={`mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 ${fontClass}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-emerald-700 flex-shrink-0" />
                  <span>{isUrdu ? 'کہاں تک (To)' : 'To'}</span>
                </label>
                <select
                  id="quick-destination-city"
                  value={destinationId}
                  onChange={(e) => handleDestChange(e.target.value)}
                  className={`min-h-[48px] w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${fontClass} ${
                    routeError
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-amber-500 focus:ring-amber-200'
                  }`}
                >
                  <option value="">{isUrdu ? 'شہر منتخب کریں' : 'Select City'}</option>
                  {QUICK_BAR_CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {isUrdu ? city.dropdownUrdu : city.dropdownEnglish}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quick-truck-type"
                  className={`mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 ${fontClass}`}
                >
                  <Truck className="h-3.5 w-3.5 text-amber-700 flex-shrink-0" />
                  <span>{isUrdu ? 'گاڑی منتخب کریں' : 'Vehicle'}</span>
                </label>
                <select
                  id="quick-truck-type"
                  value={vehicleId}
                  onChange={(e) => {
                    setVehicleId(e.target.value);
                    setHasSubmitted(false);
                  }}
                  className={`min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 ${fontClass}`}
                >
                  <option value="">{isUrdu ? 'گاڑی منتخب کریں' : 'Select Vehicle'}</option>
                  {FLEET_DATA.map((v) => (
                    <option key={v.id} value={v.id}>
                      {isUrdu
                        ? `${v.nameUrdu} (${v.sizeBadgeUr})`
                        : `${v.nameEnglish} (${v.sizeBadgeEn})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              id="quick-route-submit-btn"
              type="submit"
              className={`min-h-[48px] w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 px-5 py-3 text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap ${fontClass}`}
            >
              <span>{isUrdu ? 'تفصیل دیکھیں' : 'Continue to Quote'}</span>
              <ArrowRight
                className={`h-4 w-4 text-amber-400 flex-shrink-0 ${
                  isUrdu ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Reserved error space (prevents layout shift) */}
          <div className="min-h-[22px] mt-1.5" role="alert" aria-live="polite">
            {routeError && (
              <p
                className={`inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 ${fontClass}`}
              >
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{routeError}</span>
              </p>
            )}
          </div>

          {/* Service Model Clarity */}
          <p className={`text-[11px] sm:text-xs text-slate-600 leading-relaxed ${fontClass}`}>
            {isUrdu ? SERVICE_MODEL_UR : SERVICE_MODEL_EN}
          </p>

          {/* Summary Panel — hidden until user submits a valid route */}
          {hasSubmitted && !routeError && (
            <div className="mt-4 pt-4 border-t border-slate-200 rounded-xl bg-slate-50 p-4 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className={`text-sm font-bold text-slate-950 ${fontClass}`}>
                  <span>{originLabel}</span>
                  <span className="mx-2 text-amber-600">{isUrdu ? '←' : '→'}</span>
                  <span>{destLabel}</span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-slate-700 font-semibold">
                    {truckLabel} ({truckSize})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${fontClass}`}
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{isUrdu ? 'واٹس ایپ پر بھیجیں' : 'Send on WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(buildBookingUrl({ originId, destinationId, vehicleId }), {
                        state: { originId, destinationId, vehicleId },
                      })
                    }
                    className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${fontClass}`}
                  >
                    <span>{isUrdu ? 'مکمل بکنگ فارم' : 'Open Full Booking Form'}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {matchedCorridor && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 pt-2 border-t border-slate-200/80">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className={`inline-flex items-center gap-1.5 font-medium ${fontClass}`}>
                      <RouteIcon className="h-3.5 w-3.5 text-amber-700" />
                      <span>
                        {isUrdu ? matchedCorridor.highwayUr : matchedCorridor.highwayEn}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-800">
                      <Clock className="h-3.5 w-3.5 text-sky-700" />
                      <span>
                        {isUrdu ? matchedCorridor.transitUr : matchedCorridor.transitEn}
                      </span>
                    </span>
                  </div>
                  <Link
                    to={`/${matchedCorridor.slug}/`}
                    className={`inline-flex items-center gap-1 font-bold text-amber-700 hover:text-amber-800 ${fontClass}`}
                  >
                    <span>{isUrdu ? 'روٹ گائیڈ دیکھیں' : 'View Route Guide'}</span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${isUrdu ? 'rotate-180' : ''}`}
                    />
                  </Link>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
