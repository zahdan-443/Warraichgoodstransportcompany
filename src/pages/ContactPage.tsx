import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  COMPANY_INFO,
  GOOGLE_MAPS_URL,
  PICKUP_CITIES_EN,
  PICKUP_CITIES_UR,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { buildQuoteWhatsAppText } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildQuoteWhatsAppText(isUrdu)
  )}`;

  return (
    <div className="bg-slate-50">
      <Breadcrumbs
        items={[
          { labelEn: 'Home', labelUr: 'مرکزی صفحہ', to: '/' },
          { labelEn: 'Contact', labelUr: 'رابطہ' },
        ]}
      />
      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className={`text-3xl sm:text-4xl font-black text-slate-950 ${fontClass}`}>
            {isUrdu ? 'رابطہ کریں' : 'Contact Warraich Goods'}
          </h1>
          <p className={`mt-3 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed ${fontClass}`}>
            {isUrdu
              ? `لوڈنگ: ${PICKUP_CITIES_UR}۔ ڈلیوری پورے پاکستان میں۔ کرایہ لوڈ کی تفصیلات کے بعد کنفرم ہوتا ہے۔`
              : `Pickup from ${PICKUP_CITIES_EN}, with delivery across Pakistan. The final rate is confirmed after load details.`}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw1}`}
              className="flex min-h-[44px] items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-amber-400 transition-colors"
            >
              <Phone className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                <span className={`block text-sm font-black text-slate-950 ${fontClass}`}>
                  {isUrdu ? 'کال کریں' : 'Call Us'}
                </span>
                <span dir="ltr" className="block font-mono font-bold text-slate-700 tabular-nums">
                  {COMPANY_INFO.phone1}
                </span>
              </span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-400 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>
                <span className={`block text-sm font-black text-slate-950 ${fontClass}`}>WhatsApp</span>
                <span className={`block text-sm text-slate-600 ${fontClass}`}>
                  {isUrdu ? COMPANY_INFO.whatsappHoursUrdu : COMPANY_INFO.whatsappHoursEnglish}
                </span>
              </span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex min-h-[44px] items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-amber-400 transition-colors"
            >
              <Mail className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="min-w-0">
                <span className={`block text-sm font-black text-slate-950 ${fontClass}`}>
                  {isUrdu ? 'ای میل' : 'Email'}
                </span>
                <span dir="ltr" className="block font-mono text-sm text-slate-700 break-all">
                  {COMPANY_INFO.email}
                </span>
              </span>
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-amber-400 transition-colors"
            >
              <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                <span className={`block text-sm font-black text-slate-950 ${fontClass}`}>
                  {isUrdu ? 'دفتر کا پتہ' : 'Office Address'}
                </span>
                <span className={`block text-sm text-slate-600 leading-relaxed ${fontClass}`}>
                  {isUrdu ? COMPANY_INFO.addressUrdu : COMPANY_INFO.addressEnglish}
                </span>
              </span>
            </a>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className={`text-sm text-slate-700 leading-relaxed ${fontClass}`}>
              {isUrdu
                ? `${COMPANY_INFO.officeHoursUrdu}۔ ${COMPANY_INFO.whatsappHoursUrdu}۔`
                : `${COMPANY_INFO.officeHoursEnglish}. ${COMPANY_INFO.whatsappHoursEnglish}.`}
            </p>
          </div>

          <Link
            to="/booking/"
            className={`mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 text-sm transition-colors ${fontClass}`}
          >
            {isUrdu ? 'کرایہ و بکنگ فارم' : 'Rates & Booking Form'}
          </Link>
        </div>
      </section>
    </div>
  );
};
