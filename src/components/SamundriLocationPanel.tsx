import React from 'react';
import { MapPin, ExternalLink, Star, Navigation, Clock, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, GOOGLE_MAPS_URL, GOOGLE_REVIEW_URL } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface SamundriLocationPanelProps {
  compact?: boolean;
  headingAs?: 'h2' | 'h3';
}

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Warraich+Goods+Transport+Company+Okara+Bypass+Near+466+Chowk+Samundri&t=&z=15&ie=UTF8&iwloc=&output=embed';

export const SamundriLocationPanel: React.FC<SamundriLocationPanelProps> = ({
  compact = false,
  headingAs = 'h3',
}) => {
  const HeadingTag = headingAs;
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const landmarks = isUrdu
    ? [
        'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300',
        'لوڈنگ شہر: سمندری، فیصل آباد، گوجرہ، تاندلیانوالہ، ڈجکوٹ، رجانہ، کمالیہ، ماموں کانجن، مرید والا، کنجوانی اور کھدر والا',
        'M-3 سمندری انٹرچینج اور M-4 گوجرہ انٹرچینج لنک',
        'کمپیوٹرائزڈ کانٹا، پارکنگ یارڈ اور فزیکل بلٹی کاؤنٹر',
      ]
    : [
        'Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300',
        'Pickup cities: Samundri, Faisalabad, Gojra, Tandlianwala, Dijkot, Rajana, Kamalia, Mamun Kanjan, مرید والا, Kanjwani and کھدر والا',
        'Minutes from M-3 Samundri Interchange & M-4 Gojra Motorway link',
        'Physical dispatch yard, computerized weighbridge & walk-in bilty desk',
      ];

  return (
    <div
      data-reveal="fade-up"
      dir={isUrdu ? 'rtl' : 'ltr'}
      className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm ${
        compact ? '' : 'mt-6'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Local Samundri Address & Landmark Details */}
        <div
          className={`lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-slate-50 border-b lg:border-b-0 ${
            isUrdu ? 'lg:border-l font-urdu' : 'lg:border-r font-sans'
          } border-slate-200`}
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-amber-700">
                {isUrdu
                  ? 'سمندری ہیڈ آفس لوکیشن · ضلع فیصل آباد'
                  : 'Samundri Head Office · District Faisalabad · Punjab'}
              </p>
              <HeadingTag className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mt-1 text-balance">
                {isUrdu
                  ? '466 چوک، اوکاڑہ - فیصل آباد روڈ سمندری دفتر'
                  : 'Visit Our 466 Chowk Dispatch Office'}
              </HeadingTag>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-1" />
                <p className="font-semibold text-slate-900">
                  {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="tabular-nums">
                    {isUrdu ? COMPANY_INFO.officeHoursUrdu : COMPANY_INFO.officeHoursEnglish}
                  </p>
                  <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                    {isUrdu ? COMPANY_INFO.whatsappHoursUrdu : COMPANY_INFO.whatsappHoursEnglish}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  dir="ltr"
                  className="font-mono font-bold text-slate-900 hover:text-amber-700 tabular-nums"
                >
                  {COMPANY_INFO.phone1}
                </a>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  31.0638° N, 72.9522° E
                </span>
              </div>
            </div>

            <ul className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
              {landmarks.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Navigation className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-1" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-animated inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل میپس ڈائریکشنز' : 'Open in Google Maps'}</span>
              <ExternalLink className="w-3 h-3 flex-shrink-0" />
            </a>

            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-animated inline-flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0"
            >
              <Star className="w-3.5 h-3.5 fill-slate-950 flex-shrink-0" />
              <span>{isUrdu ? 'گوگل پر ریویو دیں' : 'Review on Google'}</span>
            </a>
          </div>
        </div>

        {/* Right: Embedded Google Maps Location Frame */}
        <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[340px] bg-slate-100">
          <iframe
            title="Warraich Goods Transport Company Location Map — Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300"
            src={GOOGLE_MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[280px] sm:min-h-[340px] border-0 block"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};
