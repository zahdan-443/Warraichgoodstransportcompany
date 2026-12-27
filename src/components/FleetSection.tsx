import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Truck,
  Ruler,
  Weight,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Info,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FLEET_CATEGORIES,
  FLEET_DATA,
} from '../data/companyData';
import { FleetCategoryId, VehicleInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { getAssetUrl } from '../utils/assetPath';
import { Vehicle360Viewer } from './Vehicle360Viewer';

interface FleetSectionProps {
  onSelectVehicleForBooking?: (vehicleId: string) => void;
  preview?: boolean;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectVehicleForBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | FleetCategoryId>('all');
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const navigate = useNavigate();
  const tFleet = TRANSLATIONS[language].fleet;
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const visibleVehicles = useMemo(() => {
    if (activeCategory === 'all') return FLEET_DATA;
    return FLEET_DATA.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  const handleBook = (vehicleId: string) => {
    if (onSelectVehicleForBooking) {
      onSelectVehicleForBooking(vehicleId);
    }
    navigate('/booking/', { state: { vehicleId } });
  };

  const getCategoryCount = (catId: 'all' | FleetCategoryId) =>
    catId === 'all'
      ? FLEET_DATA.length
      : FLEET_DATA.filter((v) => v.category === catId).length;

  return (
    <section
      id="fleet"
      className="py-10 sm:py-14 md:py-20 bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-700 mb-2 ${fontClass}`}
          >
            <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{tFleet.badge}</span>
          </div>

          <h1
            className={`text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight ${fontClass}`}
          >
            {isUrdu
              ? '9 مخصوص کمرشل گاڑیاں — 4 کیٹگریز میں دستیاب'
              : '9 Dedicated Commercial Vehicles Across 4 Categories'}
          </h1>
          <p
            className={`text-slate-600 mt-3 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${fontClass}`}
          >
            {tFleet.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={isUrdu ? 'گاڑیوں کی کیٹگریز' : 'Fleet categories'}
          className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10"
        >
          {FLEET_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${fontClass} ${
                  isSelected
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-slate-400'
                }`}
              >
                <span>{isUrdu ? cat.labelUr : cat.labelEn}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    isSelected ? 'text-amber-400' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 9-Vehicle Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleVehicles.map((truck: VehicleInfo) => {
            const truckName = isUrdu ? truck.nameUrdu : truck.nameEnglish;
            const truckSubtitle = isUrdu ? truck.subtitleUrdu : truck.subtitleEnglish;
            const truckSize = isUrdu ? truck.sizeBadgeUr : truck.sizeBadgeEn;
            const truckBodySize = isUrdu ? truck.bodySizeUr : truck.bodySizeEn;
            const truckWidth = isUrdu ? truck.widthUr : truck.widthEn;
            const truckCapacity = isUrdu ? truck.capacityUrdu : truck.capacity;
            const availabilityLabel =
              truck.availability === 'on-requirement'
                ? isUrdu
                  ? 'ضرورت پر دستیاب'
                  : 'Available on requirement'
                : isUrdu
                  ? 'بنیادی گاڑی'
                  : 'Main Offered';
            const altText = isUrdu ? truck.altUrdu : truck.altEnglish;
            const bestForLine = isUrdu ? truck.bestForLineUr : truck.bestForLineEn;
            const idealList = isUrdu ? truck.idealForUrdu : truck.idealForEnglish;
            const whatsappMsg = encodeURIComponent(
              isUrdu
                ? `السلام علیکم وڑائچ گڈز، مجھے ${truckName} (${truckSize}) کی بکنگ اور کرایہ درکار ہے۔`
                : `Assalam-o-Alaikum Warraich Goods, I need a quote for ${truckName} (${truckSize}).`
            );

            return (
              <article
                key={truck.id}
                id={`fleet-card-${truck.id}`}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col group"
              >
                {/* Clean Photo Frame — No overlays, no grey letterbox bars */}
                <div className="relative h-56 sm:h-60 bg-white border-b border-slate-100 overflow-hidden p-3 flex items-center justify-center">
                  <Vehicle360Viewer
                    src={getAssetUrl(truck.image)}
                    alt={altText}
                    width={840}
                    height={560}
                    contain
                    enlargeLabel={isUrdu ? 'تصویر کا بڑا منظر' : 'Photo Preview'}
                  />
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Plain inline metadata (zero stacked decorative pills) */}
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold mb-2 ${fontClass}`}
                    >
                      <span className="text-amber-700 uppercase tracking-wider">
                        {isUrdu ? truck.categoryLabelUr : truck.categoryLabelEn}
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span
                          className={
                            truck.availability === 'on-requirement'
                              ? 'text-slate-600'
                              : 'text-emerald-700'
                          }
                        >
                          {availabilityLabel}
                        </span>
                      </span>
                      <span className="text-slate-900 font-mono tabular-nums font-bold">
                        {truckSize}
                      </span>
                    </div>

                    <h2 className={`text-lg sm:text-xl font-black text-slate-950 ${fontClass}`}>
                      {truckName}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed ${fontClass}`}
                    >
                      {truckSubtitle}
                    </p>

                    {/* Specs Strip — only show width/capacity when specified */}
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-2 mt-4 pt-3 border-t border-slate-100 text-xs">
                      {truckBodySize !== '—' && (
                        <div>
                          <dt
                            className={`flex items-center gap-1 text-slate-500 font-medium ${fontClass}`}
                          >
                            <Ruler className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{isUrdu ? 'باڈی سائز' : 'Body Size'}</span>
                          </dt>
                          <dd
                            className={`font-bold text-slate-900 mt-0.5 tabular-nums ${fontClass}`}
                          >
                            {truckBodySize}
                          </dd>
                        </div>
                      )}
                      {truckWidth !== '—' && (
                        <div>
                          <dt
                            className={`flex items-center gap-1 text-slate-500 font-medium ${fontClass}`}
                          >
                            <Ruler className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{isUrdu ? 'چوڑائی' : 'Width'}</span>
                          </dt>
                          <dd
                            className={`font-bold text-slate-900 mt-0.5 tabular-nums ${fontClass}`}
                          >
                            {truckWidth}
                          </dd>
                        </div>
                      )}
                      {truckCapacity !== '—' && (
                        <div>
                          <dt
                            className={`flex items-center gap-1 text-slate-500 font-medium ${fontClass}`}
                          >
                            <Weight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{isUrdu ? 'گنجائش' : 'Capacity'}</span>
                          </dt>
                          <dd
                            className={`font-bold text-slate-900 mt-0.5 tabular-nums ${fontClass}`}
                          >
                            {truckCapacity}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {/* Best For Line & Checklist */}
                    <p
                      className={`mt-3 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 ${fontClass}`}
                    >
                      {bestForLine}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {idealList.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2 text-xs text-slate-600 ${fontClass}`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions: Pre-filled WhatsApp + Get Quote pre-selecting exact vehicle */}
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-lg transition-colors text-xs whitespace-nowrap ${fontClass}`}
                    >
                      <MessageCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{isUrdu ? 'واٹس ایپ بکنگ' : 'Book on WhatsApp'}</span>
                    </a>
                    <button
                      type="button"
                      id={`book-vehicle-${truck.id}-btn`}
                      onClick={() => handleBook(truck.id)}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-lg transition-colors text-xs cursor-pointer whitespace-nowrap ${fontClass}`}
                    >
                      <span>{isUrdu ? 'کوٹ فارم' : 'Get Quote'}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 flex-shrink-0 ${isUrdu ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Simple plain-language Sample Truck explainer */}
        {(activeCategory === 'all' || activeCategory === 'sample') && (
          <div className="mt-8 bg-amber-50/70 border border-amber-200 rounded-xl p-5 flex items-start gap-3.5 max-w-4xl mx-auto">
            <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className={`text-sm font-bold text-slate-950 ${fontClass}`}>
                {isUrdu
                  ? 'سیمپل ٹرک (Sample Truck) کیا ہوتا ہے؟'
                  : 'What is a Sample Truck?'}
              </h3>
              <p className={`text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed ${fontClass}`}>
                {isUrdu
                  ? 'پاکستان میں سیمپل ٹرک ایک مقبول درمیانے سے بھاری کمرشل کارگو ٹرک ہے جس کی گنجائش 18 ٹن ہوتی ہے۔ یہ مزدا اور 22 ٹن بیڈفورڈ کے درمیان کے سائز کا ٹرک ہے اور فیکٹری مال، غلہ بوریوں، کیمیکل ڈرمز اور انٹرسٹی لوڈ کے لیے استعمال ہوتا ہے۔'
                  : 'In Pakistan, a Sample Truck is a popular medium-to-heavy cargo truck rated at 18 Ton — sized between a Mazda truck and a 22-Ton Bedford heavy truck. It is widely used for factory cargo, grain sacks, chemical drums, and inter-city commercial full loads.'}
              </p>
            </div>
          </div>
        )}

        {/* Corporate Inquiry Strip */}
        <div
          className={`mt-8 sm:mt-10 bg-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 ${fontClass}`}
        >
          <div>
            <p className="text-base sm:text-lg font-bold text-white">
              {isUrdu
                ? 'فیکٹری یا باقاعدہ کمرشل کنٹریکٹ چاہیے؟'
                : 'Need regular factory or commercial truck contracts?'}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {isUrdu
                ? 'ہم ماہانہ FTL کنٹریکٹ اور FBR NTN (7779394-1) ٹیکس انوائسنگ کی سہولت فراہم کرتے ہیں۔'
                : 'We offer dedicated monthly FTL dispatch and FBR-registered NTN (7779394-1) invoicing across Pakistan.'}
            </p>
          </div>
          <Link
            to="/services/"
            className={`min-h-[44px] flex-shrink-0 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap ${fontClass}`}
          >
            <span>{isUrdu ? 'ہماری سروسز دیکھیں' : 'View Our Services'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
};
