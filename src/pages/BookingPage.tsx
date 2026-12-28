import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ShieldCheck, ArrowRight, PhoneCall } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RateCalculatorSection } from '../components/RateCalculatorSection';
import { BookingTrustGuides } from '../components/BookingTrustGuides';
import { COMPANY_INFO, isValidCityId, isValidVehicleId } from '../data/companyData';
import { parseBackhaulParam, resolveGoodsTypeId } from '../utils/bookingLink';
import { useLanguage } from '../context/LanguageContext';

export const BookingPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const state = location.state as {
    originId?: string;
    destinationId?: string;
    vehicleId?: string;
    goodsTypeId?: string;
    goodsType?: string;
    backhaul?: boolean;
  } | null;

  // Query params are primary (shareable / new-tab safe), router state is the
  // fallback. Every value is validated against the canonical ID lists;
  // legacy ?cargo= labels resolve to goods IDs.
  const queryOrigin = searchParams.get('from') || searchParams.get('origin');
  const queryDestination = searchParams.get('to') || searchParams.get('destination');
  const queryVehicle = searchParams.get('vehicle');
  const queryGoods = searchParams.get('goods') || searchParams.get('cargo');
  const queryBackhaul = parseBackhaulParam(searchParams.get('backhaul'));

  const selectedOriginId = isValidCityId(queryOrigin)
    ? queryOrigin
    : isValidCityId(state?.originId)
      ? state.originId
      : undefined;
  const selectedDestinationId = isValidCityId(queryDestination)
    ? queryDestination
    : isValidCityId(state?.destinationId)
      ? state.destinationId
      : undefined;
  const preselectedVehicleId = isValidVehicleId(queryVehicle)
    ? queryVehicle
    : isValidVehicleId(state?.vehicleId)
      ? state.vehicleId
      : undefined;
  const selectedGoodsTypeId =
    resolveGoodsTypeId(queryGoods) ??
    resolveGoodsTypeId(state?.goodsTypeId) ??
    resolveGoodsTypeId(state?.goodsType);
  const selectedBackhaul = queryBackhaul ?? state?.backhaul;

  const [vehicleOverride, setVehicleOverride] = useState<string | undefined>(preselectedVehicleId);

  useEffect(() => {
    if (preselectedVehicleId) {
      setVehicleOverride(preselectedVehicleId);
    }
  }, [preselectedVehicleId]);

  const handleSelectVehicle = (vehicleId: string) => {
    setVehicleOverride(vehicleId);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="motion-page" data-reveal="fade-up">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Booking', labelUr: 'کرایہ و بکنگ' },
        ]}
      />
      {/* Booking form with validated query-param preselection (router-state fallback) */}
      <RateCalculatorSection
        selectedOriginId={selectedOriginId}
        selectedDestinationId={selectedDestinationId}
        selectedVehicleId={vehicleOverride}
        selectedGoodsTypeId={selectedGoodsTypeId}
        selectedBackhaul={selectedBackhaul}
      />

      {/* Load Fit Selector & Toll/Labor/Payment Transparency */}
      <BookingTrustGuides onSelectVehicle={handleSelectVehicle} bgClass="bg-white" />

      {/* Compact Link to Dedicated Bilty Verification Page */}
      <section data-reveal="fade-up" className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className={`space-y-2 max-w-2xl ${isUrdu ? 'font-urdu text-right' : 'font-sans text-left'}`}>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>{isUrdu ? 'پہلے سے بک شدہ کھیپ کی تصدیق' : 'Already Have a Bilty Receipt?'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isUrdu ? 'اپنی آفیشل بلٹی آن لائن تصدیق کریں' : 'Verify Your Official Bilty & Trip Record'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isUrdu
                  ? 'اگر آپ کے پاس وڑائچ گڈز کی بلٹی موجود ہے تو بلٹی نمبر درج کر کے یا QR کوڈ اسکین کر کے روانگی، گاڑی نمبر اور منزل کی تفصیل چیک کریں۔'
                  : 'Scan the QR code on your bilty receipt or enter your bilty reference on our dedicated verification page to check vehicle, route, and status details.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                to="/verify/"
                className={`btn-animated inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-5 py-3 text-xs sm:text-sm transition-colors whitespace-nowrap ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                <span>{isUrdu ? 'بلٹی تصدیق پیج کھولیں' : 'Open Bilty Verification'}</span>
                <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
              </Link>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw1}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold px-4 py-3 text-xs sm:text-sm font-mono transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-amber-300" />
                <span>{COMPANY_INFO.phone1}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
