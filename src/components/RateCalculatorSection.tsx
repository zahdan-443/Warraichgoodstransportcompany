import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  MapPin, 
  Truck, 
  Calendar, 
  Phone, 
  User, 
  Package, 
  CheckCircle2,
  Lock,
  Copy,
  Check,
  Clock,
  Building2,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { COMPANY_INFO, FLEET_DATA, MASTER_CITIES, PAKISTAN_CITIES, GOODS_TYPES } from '../data/companyData';
import { BookingFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { AnimatedNumberRoll, RouteTruckTrack } from './MotionPrimitives';
import { trackEvent } from '../utils/analytics';

interface BookingFormErrors {
  companyName?: string;
  route?: string;
  loadingDate?: string;
  customerPhone?: string;
  form?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidPakistanPhone(raw: string): boolean {
  const normalized = raw.replace(/[\s()-]/g, '');
  return /^(\+92|0)?(3[0-9]{9}|[1-9][0-9]{8,10})$/.test(normalized);
}

interface RateCalculatorSectionProps {
  selectedOriginId?: string;
  selectedDestinationId?: string;
  selectedVehicleId?: string;
  selectedGoodsType?: string;
}

export const RateCalculatorSection: React.FC<RateCalculatorSectionProps> = ({
  selectedOriginId,
  selectedDestinationId,
  selectedVehicleId,
  selectedGoodsType,
}) => {
  const { language } = useLanguage();
  const tCalc = TRANSLATIONS[language].calculator;
  const isUrdu = language === 'ur';

  const [isCorporateMode, setIsCorporateMode] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<BookingFormErrors>({});
  const [honeypot, setHoneypot] = useState<string>('');
  const [todayDate, setTodayDate] = useState<string>('');
  const mountTimeRef = useRef<number>(Date.now());
  const lastCopyTimeRef = useRef<number>(0);
  const [formData, setFormData] = useState<BookingFormData>({
    originCity: language === 'ur' ? 'لاہور' : 'Lahore',
    destinationCity: language === 'ur' ? 'کراچی' : 'Karachi',
    vehicleType: 'shehzore',
    goodsType: language === 'ur' ? 'زرعی اجناس (گندم، چاول، مکئی، کپاس، چارہ - فل گاڑی)' : 'Agricultural Produce (Wheat, Corn, Rice, Cotton - Full Truckload)',
    weight: language === 'ur' ? 'فل گاڑی لوڈ' : 'Full Truckload',
    loadingDate: '',
    customerName: '',
    customerPhone: '',
    specialInstructions: '',
    isCorporateInquiry: false,
    companyName: '',
    monthlyTrips: '5-10 Trucks / Month',
    industryType: 'Textile / Mill',
  });

  // Set default date on client-side mount without causing hydration mismatch
  useEffect(() => {
    const today = getTodayIsoDate();
    setTodayDate(today);
    setFormData(prev => {
      if (!prev.loadingDate) {
        return { ...prev, loadingDate: today };
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    if (selectedOriginId) {
      const originEntry = MASTER_CITIES.find((c) => c.id === selectedOriginId);
      if (originEntry) {
        setFormData((prev) => ({
          ...prev,
          originCity: language === 'ur' ? originEntry.dropdownUrdu : originEntry.dropdownEnglish,
        }));
      }
    }
  }, [selectedOriginId, language]);

  useEffect(() => {
    if (selectedDestinationId) {
      const destEntry = MASTER_CITIES.find((c) => c.id === selectedDestinationId);
      if (destEntry) {
        setFormData((prev) => ({
          ...prev,
          destinationCity: language === 'ur' ? destEntry.dropdownUrdu : destEntry.dropdownEnglish,
        }));
      }
    }
  }, [selectedDestinationId, language]);

  useEffect(() => {
    if (selectedVehicleId) {
      setFormData(prev => ({ ...prev, vehicleType: selectedVehicleId }));
    }
  }, [selectedVehicleId]);

  useEffect(() => {
    if (selectedGoodsType) {
      setFormData(prev => ({ ...prev, goodsType: selectedGoodsType }));
    }
  }, [selectedGoodsType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFormErrors(prev => {
      const next = { ...prev, form: undefined };
      if (name === 'originCity' || name === 'destinationCity') next.route = undefined;
      if (name === 'loadingDate') next.loadingDate = undefined;
      if (name === 'customerPhone') next.customerPhone = undefined;
      if (name === 'companyName') next.companyName = undefined;
      return next;
    });
  };

  // Find vehicle details
  const currentVehicle = FLEET_DATA.find(v => v.id === formData.vehicleType) || FLEET_DATA[0];
  const vehicleName = language === 'ur' ? currentVehicle.nameUrdu : currentVehicle.nameEnglish;
  const vehicleCapacity = language === 'ur' ? currentVehicle.capacityUrdu : currentVehicle.capacity;
  const vehicleSubtitle = language === 'ur' ? currentVehicle.subtitleUrdu : (currentVehicle.subtitleEnglish || currentVehicle.subtitleUrdu);

  // Generate WhatsApp message formatted cleanly in Urdu or English based on user's preference
  const generateWhatsAppMessage = () => {
    if (isCorporateMode) {
      if (language === 'ur') {
        return `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*
ہم اپنی کمپنی/مل کے لیے باقاعدہ *کارپوریٹ B2B ٹرانسپورٹ کنٹریکٹ اور FTL ریٹس* کے سلسلے میں رابطہ کر رہے ہیں۔

🏢 *کارپوریٹ کوائف و انکوائری:*
• *ادارے / مل کا نام:* ${formData.companyName || 'Corporate Client'}
• *رابطہ کار:* ${formData.customerName || 'Procurement Incharge'}
• *فون نمبر:* ${formData.customerPhone || 'N/A'}
• *باقاعدہ روٹ:* ${formData.originCity} ➔ ${formData.destinationCity}
• *مطلوبہ گاڑی کی کلاس:* ${currentVehicle.nameUrdu} (${currentVehicle.capacityUrdu})
• *ماہانہ تخمینی گاڑیاں:* ${formData.monthlyTrips || '5-10 Trucks / Month'}
• *سامان کی قسم:* ${formData.goodsType}
• *ٹیکس انوائسنگ / WHT:* FBR NTN: ${COMPANY_INFO.ntn} کے ساتھ باقاعدہ انوائس مطلوب ہے۔
${formData.specialInstructions ? `• *اضافی مطالبات:* ${formData.specialInstructions}` : ''}

براہ کرم کارپوریٹ ریٹس اور باقاعدہ کنٹریکٹ لاجسٹکس کے حوالے سے رہنمائی فرمائیں۔ شکریہ!`;
      } else {
        return `*Hello Warraich Goods Transport Company!*
We are reaching out for an official *Corporate B2B Freight Logistics Contract & FTL Rates* inquiry.

🏢 *Corporate Enterprise Details:*
• *Company / Mill Name:* ${formData.companyName || 'Corporate Client'}
• *Contact Person:* ${formData.customerName || 'Procurement Lead'}
• *Phone:* ${formData.customerPhone || 'N/A'}
• *Regular Freight Route:* ${formData.originCity} ➔ ${formData.destinationCity}
• *Required Truck Fleet:* ${currentVehicle.nameEnglish} (${currentVehicle.capacity})
• *Estimated Monthly Volume:* ${formData.monthlyTrips || '5-10 Trucks / Month'}
• *Cargo Category:* ${formData.goodsType}
• *Tax & Billing:* Computerized FBR NTN invoices and PODs required.
${formData.specialInstructions ? `• *Special Notes:* ${formData.specialInstructions}` : ''}

Please share your corporate rate quotation and vendor onboarding procedure. Thank you!`;
      }
    }

    if (language === 'ur') {
      return `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*
میں آن لائن پورٹل سے مکمل گاڑی (FTL) کی لوڈنگ اور کرایہ کے حوالے سے معلومات لینا چاہتا ہوں۔

📌 *مکمل ٹرک لوڈ (FTL) انکوائری:*
• *پہلا شہر (لوڈنگ پوائنٹ):* ${formData.originCity}
• *منزل کا شہر (ان لوڈنگ پوائنٹ):* ${formData.destinationCity}
• *مطلوبہ FTL گاڑی:* ${currentVehicle.nameUrdu} (${currentVehicle.capacityUrdu})
• *سامان کی نوعیت:* ${formData.goodsType}
• *تخمینی وزن / مقدار:* ${formData.weight || 'مکمل گاڑی'}
• *لوڈنگ کی تاریخ:* ${formData.loadingDate}
${formData.customerName ? `• *کلائنٹ کا نام:* ${formData.customerName}` : ''}
${formData.customerPhone ? `• *رابطہ نمبر:* ${formData.customerPhone}` : ''}
${formData.specialInstructions ? `• *اضافی ہدایات:* ${formData.specialInstructions}` : ''}

براہ کرم اس روٹ کے لیے مناسب ترین FTL کرایہ اور گاڑی کی فوری دستیابی سے آگاہ فرمائیں۔ جزاک اللہ!`;
    } else {
      return `*Hello Warraich Goods Transport Company!*
I would like to inquire about freight rates and truck availability for Full Truckload (FTL) haulage.

📌 *Full Truckload (FTL) Booking Inquiry:*
• *Origin (Loading Point):* ${formData.originCity}
• *Destination (Unloading Point):* ${formData.destinationCity}
• *Requested Truck:* ${currentVehicle.nameEnglish} (${currentVehicle.capacity})
• *Cargo Category:* ${formData.goodsType}
• *Estimated Weight / Volume:* ${formData.weight || 'Full Truckload'}
• *Loading Date:* ${formData.loadingDate}
${formData.customerName ? `• *Client / Company:* ${formData.customerName}` : ''}
${formData.customerPhone ? `• *Contact Phone:* ${formData.customerPhone}` : ''}
${formData.specialInstructions ? `• *Instructions:* ${formData.specialInstructions}` : ''}

Please advise regarding the most competitive freight quotation and earliest vehicle dispatch. Thank you!`;
    }
  };

  const validateForm = (): boolean => {
    const errors: BookingFormErrors = {};
    const now = Date.now();

    if (honeypot.trim().length > 0 || now - mountTimeRef.current < 800) {
      errors.form = isUrdu
        ? 'براہِ کرم فارم مکمل کرنے کے بعد دوبارہ کوشش کریں۔'
        : 'Please pause briefly and try submitting again.';
      setFormErrors(errors);
      return false;
    }

    if (now - lastCopyTimeRef.current < 2500) {
      errors.form = isUrdu
        ? 'خلاصہ ابھی کاپی کیا گیا ہے، براہِ کرم چند سیکنڈ انتظار کریں۔'
        : 'Summary was just generated. Please wait a moment before copying again.';
      setFormErrors(errors);
      return false;
    }

    if (formData.originCity.trim().toLowerCase() === formData.destinationCity.trim().toLowerCase()) {
      errors.route = isUrdu
        ? 'لوڈنگ اور منزل کا شہر مختلف ہونا چاہیے۔'
        : 'Origin and destination cities must be different.';
    }

    const activeToday = todayDate || getTodayIsoDate();
    if (!formData.loadingDate || formData.loadingDate < activeToday) {
      errors.loadingDate = isUrdu
        ? 'لوڈنگ کی تاریخ آج یا آئندہ کی منتخب کریں۔'
        : 'Please select today or an upcoming loading date.';
    }

    if (isCorporateMode) {
      if (!formData.companyName || formData.companyName.trim().length < 2) {
        errors.companyName = isUrdu
          ? 'کمپنی یا مل کا درست نام درج کریں۔'
          : 'Please enter your company or mill name.';
      }
      if (!formData.customerPhone || !isValidPakistanPhone(formData.customerPhone)) {
        errors.customerPhone = isUrdu
          ? 'کارپوریٹ رابطے کے لیے درست پاکستانی نمبر درج کریں (مثال: 0300-1234567)۔'
          : 'Please enter a valid Pakistani phone number (e.g. 0300-1234567).';
      }
    } else if (formData.customerPhone && formData.customerPhone.trim().length > 0) {
      if (!isValidPakistanPhone(formData.customerPhone)) {
        errors.customerPhone = isUrdu
          ? 'فون نمبر درست فارمیٹ میں درج کریں (مثال: 0300-1234567) یا خالی چھوڑ دیں۔'
          : 'Enter a valid Pakistani phone number (e.g. 0300-1234567) or leave blank.';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCopySummary = () => {
    if (!validateForm()) return;

    const text = generateWhatsAppMessage();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    } catch {
      // Ignore sandboxed clipboard exceptions
    }
    lastCopyTimeRef.current = Date.now();
    setCopiedSummary(true);
    trackEvent('booking_summary_copied', {
      mode: isCorporateMode ? 'corporate' : 'single_ftl',
      vehicle: formData.vehicleType,
    });
    setTimeout(() => {
      setCopiedSummary(false);
    }, 2500);
  };

  const quickRoutes = [
    { origin: isUrdu ? 'لاہور' : 'Lahore', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'لاہور ➔ کراچی پورٹ', labelEn: 'Lahore ➔ Karachi' },
    { origin: isUrdu ? 'فیصل آباد' : 'Faisalabad', dest: isUrdu ? 'لاہور' : 'Lahore', labelUr: 'فیصل آباد ➔ لاہور', labelEn: 'Faisalabad ➔ Lahore' },
    { origin: isUrdu ? 'راولپنڈی و اسلام آباد' : 'Rawalpindi / Islamabad', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'اسلام آباد ➔ کراچی', labelEn: 'Islamabad ➔ Karachi' },
    { origin: isUrdu ? 'لاہور' : 'Lahore', dest: isUrdu ? 'راولپنڈی و اسلام آباد' : 'Rawalpindi / Islamabad', labelUr: 'لاہور ➔ اسلام آباد', labelEn: 'Lahore ➔ Islamabad' },
    { origin: isUrdu ? 'ملتان' : 'Multan', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'ملتان ➔ کراچی', labelEn: 'Multan ➔ Karachi' },
  ];

  const getRouteInsight = () => {
    const dest = (formData.destinationCity || '').toLowerCase();
    if (dest.includes('karachi') || dest.includes('کراچی')) {
      return {
        corridorUr: 'M-4 تا M-5 ملتان سکھر موٹروے و کراچی پورٹ (KPT / QICT)',
        corridorEn: 'M-4 to M-5 Motorway Corridor & Karachi Ports',
        transitUr: '24 تا 30 گھنٹے (نان اسٹاپ ایکسپریس FTL)',
        transitEn: '24 - 30 Hours (Dedicated Non-Stop)',
      };
    }
    if (dest.includes('lahore') || dest.includes('لاہور') || dest.includes('sheikhupura') || dest.includes('شیخوپورہ')) {
      return {
        corridorUr: 'M-3 موٹروے براستہ رجانہ و شرقپور انٹرچینج',
        corridorEn: 'M-3 Motorway via Rajana & Sharqpur Interchanges',
        transitUr: '3 تا 4 گھنٹے (سیم ڈے ڈائریکٹ ڈلیوری)',
        transitEn: '3 - 4 Hours (Same-Day Delivery)',
      };
    }
    if (dest.includes('islamabad') || dest.includes('اسلام آباد') || dest.includes('rawalpindi') || dest.includes('راولپنڈی') || dest.includes('peshawar') || dest.includes('پشاور')) {
      return {
        corridorUr: 'M-4 تا M-2 موٹروے کوریڈور (ناردرن انڈسٹریل زون)',
        corridorEn: 'M-4 to M-2 Motorway Link (Northern Hubs)',
        transitUr: '6 تا 8 گھنٹے ایکسپریس ٹرانزٹ',
        transitEn: '6 - 8 Hours Express Transit',
      };
    }
    if (dest.includes('multan') || dest.includes('ملتان') || dest.includes('bahawalpur') || dest.includes('بہاولپور')) {
      return {
        corridorUr: 'M-4 تا M-5 موٹروے لنک (جنوبی پنجاب کوریڈور)',
        corridorEn: 'M-4 to M-5 Motorway Link (South Punjab)',
        transitUr: '3 تا 5 گھنٹے ایکسپریس ڈلیوری',
        transitEn: '3 - 5 Hours Express Delivery',
      };
    }
    return {
      corridorUr: 'قومی موٹروے و ہائی وے کوریڈور (براہ راست FTL مال برداری)',
      corridorEn: 'National Highway & Motorway Corridor (Direct FTL)',
      transitUr: 'نان اسٹاپ براہِ راست ٹرانزٹ',
      transitEn: 'Direct Non-Stop Express Dispatch',
    };
  };

  const routeInsight = getRouteInsight();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCopySummary();
  };

  return (
    <section id="booking" className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div data-reveal="" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 border border-blue-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-3 font-urdu shadow-sm">
            <Calculator className="w-4 h-4 text-blue-700 flex-shrink-0" />
            <span>{tCalc.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-urdu">
            {tCalc.title}
          </h1>
          <p className="text-slate-600 mt-2 text-sm sm:text-base font-urdu">
            {tCalc.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Booking Form Card */}
          <div
            data-reveal=""
            data-reveal-variant="slide-left"
            className="lg:col-span-8 bg-white rounded-lg p-5 sm:p-8 shadow-sm border border-slate-200"
          >
            
            {/* Booking Mode Selector Tabs (Single FTL vs Corporate B2B) */}
            <div className="flex bg-slate-100 p-1.5 rounded-lg mb-5 sm:mb-6 border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setIsCorporateMode(false);
                  setFormErrors({});
                }}
                className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer font-urdu ${
                  !isCorporateMode 
                    ? 'bg-amber-500 text-slate-950 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {language === 'ur' ? 'سنگل FTL گاڑی بکنگ' : 'Single Trip FTL Booking'}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setIsCorporateMode(true);
                  setFormErrors({});
                }}
                className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer font-urdu flex items-center justify-center gap-1.5 ${
                  isCorporateMode 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>{language === 'ur' ? 'کارپوریٹ B2B کنٹریکٹ انکوائری' : 'Corporate B2B Contract'}</span>
              </button>
            </div>

            {/* Notice Bar */}
            <div className={`rounded-lg p-3 sm:p-3.5 mb-5 sm:mb-6 flex items-center justify-between gap-2 text-xs font-urdu ${
              isCorporateMode 
                ? 'bg-amber-50 text-amber-900 border border-amber-300' 
                : 'bg-blue-50 text-blue-900 border border-blue-200'
            }`}>
              <span className="font-medium">
                {isCorporateMode 
                  ? (language === 'ur' 
                      ? 'ملز اور کارپوریٹ اداروں کے لیے باقاعدہ ماہانہ کنٹریکٹ ریٹس، مخصوص فلیٹ اور FBR NTN انوائسنگ۔' 
                      : 'Monthly contracts and tax invoices with NTN: 7779394-1 available for businesses and mills.')
                  : tCalc.ftlNotice}
              </span>
              <Lock className="w-4 h-4 flex-shrink-0 text-amber-600" />
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-4 sm:space-y-5">
              {/* Honeypot anti-spam trap */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="booking-company-website">Leave blank</label>
                <input
                  id="booking-company-website"
                  type="text"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Corporate Exclusive Fields (When in Corporate Mode) */}
              {isCorporateMode && (
                <div className="bg-amber-50/60 border border-amber-200 p-4 rounded-lg space-y-4">
                  <div className="text-xs font-bold text-amber-900 font-urdu flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-amber-600" />
                    <span>{language === 'ur' ? 'کارپوریٹ و انڈسٹریل کوائف:' : 'Company / Mill Details:'}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-company-name" className="block text-xs font-semibold text-slate-700 mb-1.5 font-urdu">
                        {language === 'ur' ? 'کمپنی / ٹیکسٹائل / فلور مل کا نام:' : 'Company / Industrial Mill Name:'} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="booking-company-name"
                        type="text"
                        name="companyName"
                        placeholder={language === 'ur' ? 'مثال: الفلاح ٹیکسٹائل ملز' : 'e.g., Al-Falah Textile Mills'}
                        value={formData.companyName}
                        onChange={handleChange}
                        aria-invalid={Boolean(formErrors.companyName)}
                        className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none min-h-[44px] ${
                          formErrors.companyName ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-amber-500'
                        }`}
                        required={isCorporateMode}
                      />
                      {formErrors.companyName && (
                        <p role="alert" className="mt-1 text-xs text-red-700 font-semibold font-urdu flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{formErrors.companyName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-monthly-trips" className="block text-xs font-semibold text-slate-700 mb-1.5 font-urdu">
                        {language === 'ur' ? 'ماہانہ مطلوبہ گاڑیوں کا تخمینہ:' : 'Estimated Monthly Truckloads:'}
                      </label>
                      <select
                        id="booking-monthly-trips"
                        name="monthlyTrips"
                        value={formData.monthlyTrips}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 text-sm focus:border-amber-500 focus:outline-none min-h-[44px]"
                      >
                        <option value="5-10 Trucks / Month">{language === 'ur' ? '5 تا 10 گاڑیاں ماہانہ' : '5 - 10 Trucks / Month'}</option>
                        <option value="11-25 Trucks / Month">{language === 'ur' ? '11 تا 25 گاڑیاں ماہانہ' : '11 - 25 Trucks / Month'}</option>
                        <option value="26-50+ Trucks / Month">{language === 'ur' ? '26 تا 50+ گاڑیاں ماہانہ' : '26 - 50+ Trucks / Month'}</option>
                        <option value="Daily Dedicated Fleet">{language === 'ur' ? 'روزانہ مستقل مخصوص فلیٹ' : 'Daily Dedicated Fleet'}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Popular Routes Quick-Select Chips (Frictionless UX) */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 font-urdu">
                  {isUrdu ? 'مقبول ترین کوریڈورز (فوری انتخاب):' : 'Popular Corridors (Quick Select):'}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {quickRoutes.map((r, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, originCity: r.origin, destinationCity: r.dest }));
                        setFormErrors(prev => ({ ...prev, route: undefined }));
                      }}
                      className="text-xs bg-slate-100 hover:bg-amber-100 hover:text-amber-950 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 hover:border-amber-300 transition-colors font-urdu cursor-pointer active:scale-95"
                    >
                      {isUrdu ? r.labelUr : r.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 1: Origin & Destination */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-origin-city" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                      <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span>{tCalc.originLabel}:</span>
                    </label>
                    <select
                      id="booking-origin-city"
                      name="originCity"
                      value={formData.originCity}
                      onChange={handleChange}
                      aria-invalid={Boolean(formErrors.route)}
                      className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-slate-900 text-sm focus:outline-none min-h-[44px] ${
                        formErrors.route ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-blue-500'
                      }`}
                      required
                    >
                      {PAKISTAN_CITIES.map((city, idx) => (
                        <option key={idx} value={language === 'ur' ? city.urdu : city.en}>
                          {language === 'ur' ? city.urdu : `${city.en} (${city.urdu})`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-destination-city" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                      <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span>{tCalc.destLabel}:</span>
                    </label>
                    <select
                      id="booking-destination-city"
                      name="destinationCity"
                      value={formData.destinationCity}
                      onChange={handleChange}
                      aria-invalid={Boolean(formErrors.route)}
                      className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-slate-900 text-sm focus:outline-none min-h-[44px] ${
                        formErrors.route ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-blue-500'
                      }`}
                      required
                    >
                      {PAKISTAN_CITIES.map((city, idx) => (
                        <option key={idx} value={language === 'ur' ? city.urdu : city.en}>
                          {language === 'ur' ? city.urdu : `${city.en} (${city.urdu})`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {formErrors.route && (
                  <p role="alert" className="text-xs text-red-700 font-semibold font-urdu flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{formErrors.route}</span>
                  </p>
                )}
              </div>

              {/* Live Route Visual Track & Dynamic Transit Insight */}
              <div className="space-y-2.5">
                <RouteTruckTrack
                  fromLabel={formData.originCity}
                  toLabel={formData.destinationCity}
                />
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-urdu text-slate-700">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="font-semibold text-slate-900">{isUrdu ? routeInsight.corridorUr : routeInsight.corridorEn}</span>
                  </div>
                  <AnimatedNumberRoll
                    value={isUrdu ? routeInsight.transitUr : routeInsight.transitEn}
                    className="font-mono font-bold text-blue-700 whitespace-nowrap self-start sm:self-auto"
                  />
                </div>
              </div>

              {/* Row 2: Vehicle Visual Selector & Dropdown */}
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-1.5 font-urdu">
                  <Truck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>{tCalc.vehicleLabel}:</span>
                </label>

                {/* 4-Vehicle Visual Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {FLEET_DATA.map((v) => {
                    const isSelected = formData.vehicleType === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, vehicleType: v.id }))}
                        className={`p-2.5 rounded-lg border text-right transition-all flex flex-col justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/30 text-slate-950 font-bold'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full mb-1">
                          <Truck className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-600' : 'text-slate-400'}`} />
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">
                            {isUrdu ? v.capacityUrdu : v.capacity}
                          </span>
                        </div>
                        <span className="text-xs font-bold font-urdu">
                          {isUrdu ? v.nameUrdu : v.nameEnglish}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Loading Date Row */}
              <div>
                <label htmlFor="booking-loading-date" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                  <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>{tCalc.dateLabel}:</span>
                </label>
                <input
                  id="booking-loading-date"
                  type="date"
                  name="loadingDate"
                  min={todayDate || undefined}
                  value={formData.loadingDate}
                  onChange={handleChange}
                  aria-invalid={Boolean(formErrors.loadingDate)}
                  className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-slate-900 text-sm focus:outline-none min-h-[44px] ${
                    formErrors.loadingDate ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-blue-500'
                  }`}
                  required
                />
                {formErrors.loadingDate && (
                  <p role="alert" className="mt-1 text-xs text-red-700 font-semibold font-urdu flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{formErrors.loadingDate}</span>
                  </p>
                )}
              </div>

              {/* Row 3: Goods Type & Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-goods-type" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                    <Package className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span>{tCalc.cargoLabel}:</span>
                  </label>
                  <select
                    id="booking-goods-type"
                    name="goodsType"
                    value={formData.goodsType}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 text-sm focus:border-blue-500 focus:outline-none min-h-[44px]"
                  >
                    {GOODS_TYPES.map((g) => (
                      <option key={g.id} value={language === 'ur' ? g.urdu : g.en}>
                        {language === 'ur' ? g.urdu : g.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-weight" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                    <span>{tCalc.weightLabel}:</span>
                  </label>
                  <input
                    id="booking-weight"
                    type="text"
                    name="weight"
                    placeholder={language === 'ur' ? 'مثال: فل ٹرک لوڈ / 8 ٹن' : 'e.g., Full Truckload / 8 Tons'}
                    value={formData.weight}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 text-sm focus:border-blue-500 focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              {/* Row 4: Customer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-customer-name" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                    <User className="w-4 h-4 text-slate-600 flex-shrink-0" />
                    <span>{tCalc.nameLabel}:</span>
                  </label>
                  <input
                    id="booking-customer-name"
                    type="text"
                    name="customerName"
                    placeholder={language === 'ur' ? 'اپنا نام یا ادارے کا نام لکھیں' : 'Enter your name or business'}
                    value={formData.customerName}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 text-sm focus:border-blue-500 focus:outline-none min-h-[44px]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-customer-phone" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5 font-urdu">
                    <Phone className="w-4 h-4 text-slate-600 flex-shrink-0" />
                    <span>
                      {tCalc.phoneLabel}
                      {isCorporateMode && <span className="text-red-600"> *</span>}:
                    </span>
                  </label>
                  <input
                    id="booking-customer-phone"
                    type="tel"
                    name="customerPhone"
                    placeholder="0300-XXXXXXX"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.customerPhone)}
                    required={isCorporateMode}
                    className={`w-full bg-white border rounded-lg px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 text-sm font-mono focus:outline-none min-h-[44px] ${
                      formErrors.customerPhone ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {formErrors.customerPhone && (
                    <p role="alert" className="mt-1 text-xs text-red-700 font-semibold font-urdu flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{formErrors.customerPhone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label htmlFor="booking-instructions" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 font-urdu">
                  {tCalc.notesLabel}:
                </label>
                <textarea
                  id="booking-instructions"
                  name="specialInstructions"
                  rows={2}
                  placeholder={language === 'ur' ? 'مثال: ترپال لازمی ہو، لوڈنگ فیکٹری گیٹ نمبر 2 سے کرنی ہے...' : 'e.g., Heavy waterproof tarpaulin required, loading at Gate 2...'}
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 text-sm focus:border-blue-500 focus:outline-none"
                ></textarea>
              </div>

              {/* Form-Level Validation / Anti-Spam Notice */}
              {formErrors.form && (
                <div role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-800 flex items-center gap-2 font-urdu">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-700" />
                  <span>{formErrors.form}</span>
                </div>
              )}

              {/* Generate & Copy Quote Summary Action */}
              <div className="pt-2 space-y-2.5">
                <button
                  id="booking-copy-summary-btn"
                  type="submit"
                  className={`btn-animated w-full flex items-center justify-center gap-2.5 font-bold py-3.5 px-6 rounded-xl shadow-xs text-sm sm:text-base transition-all cursor-pointer min-h-[48px] font-urdu ${
                    copiedSummary
                      ? 'bg-emerald-600 text-white'
                      : isCorporateMode
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  }`}
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-5 h-5 flex-shrink-0" />
                      <span>{isUrdu ? 'لوڈ کی تفصیلات کاپی ہو گئیں!' : 'Quote Summary Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5 flex-shrink-0" />
                      <span>
                        {isCorporateMode
                          ? (isUrdu ? 'کارپوریٹ انکوائری کی تفصیل کاپی کریں' : 'Generate & Copy B2B Inquiry')
                          : (isUrdu ? 'گاڑی بکنگ و کرایہ کا خلاصہ کاپی کریں' : 'Generate & Copy Quote Summary')}
                      </span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-600 font-urdu">
                  {isUrdu
                    ? 'خلاصہ کاپی کر کے دائیں نیچے موجود واٹس ایپ بٹن یا ہوم ہیرو کے کال بٹن سے شیئر کریں۔'
                    : 'Copy your formatted route summary and send it via our floating WhatsApp button or Hero Call option.'}
                </p>
              </div>

            </form>
          </div>

          {/* Inquiry Summary & Quick Help Card */}
          <div
            data-reveal=""
            data-reveal-variant="slide-right"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className="lg:col-span-4 space-y-4 sm:space-y-5"
          >
            
            {/* Selected Vehicle & Route Preview */}
            <div className="bg-white text-slate-900 rounded-lg p-5 shadow-sm border border-slate-200 card-interactive">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <span className="text-xs font-bold text-blue-700 font-urdu">{tCalc.summaryTitle}</span>
                <Calculator className="w-4 h-4 text-amber-500" />
              </div>

              <div className="space-y-3.5 text-sm">
                <div>
                  <span className="text-xs text-slate-600 block font-urdu">{language === 'ur' ? 'روٹ (Route):' : 'Route:'}</span>
                  <AnimatedNumberRoll
                    value={`${formData.originCity} ➔ ${formData.destinationCity}`}
                    className="font-bold text-sm sm:text-base text-slate-900 block"
                  />
                </div>

                <div className="bg-blue-50/70 p-3 rounded-lg border border-blue-200">
                  <span className="text-xs text-blue-800 block mb-1 font-urdu font-medium">{language === 'ur' ? 'منتخب FTL گاڑی:' : 'Selected FTL Vehicle:'}</span>
                  <div className="flex items-center justify-between gap-2">
                    <AnimatedNumberRoll value={vehicleName} className="font-bold text-blue-900 text-sm sm:text-base" />
                    <AnimatedNumberRoll value={vehicleCapacity} className="text-xs bg-white px-2 py-0.5 rounded text-blue-800 border border-blue-200 font-bold" />
                  </div>
                  <p className="text-xs text-blue-700 mt-1 font-urdu">{vehicleSubtitle}</p>
                </div>

                <div className="text-xs text-slate-700 space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-urdu">{language === 'ur' ? 'تاریخ لوڈنگ:' : 'Date:'}</span>
                    <span className="font-semibold text-slate-900 font-mono">{formData.loadingDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-urdu">{language === 'ur' ? 'سامان کی قسم:' : 'Cargo:'}</span>
                    <span className="font-semibold text-slate-900 truncate max-w-[160px] font-urdu">{formData.goodsType}</span>
                  </div>
                </div>
              </div>

              {/* Link to Company Contact Info */}
              <div className="mt-5 pt-3 border-t border-slate-200 text-center">
                <p className="text-xs text-slate-600 mb-2 font-urdu">
                  {language === 'ur' ? 'دفتر کا پتہ و رابطہ معلومات:' : 'Office Address & Contact Details:'}
                </p>
                <Link
                  to="/about/"
                  className="btn-animated inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-lg w-full text-sm transition-colors shadow-sm min-h-[44px]"
                >
                  <span className="font-urdu font-bold">{language === 'ur' ? 'کمپنی و دفتر کوائف دیکھیں' : 'View Company Information'}</span>
                  <ArrowRight className={`btn-arrow-icon w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </div>

            {/* Trust & Transparency Badge */}
            <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm font-urdu">{language === 'ur' ? 'کمپیوٹرائزڈ کانٹا پرچی و باقاعدہ رسید' : 'Computerized Weighbridge Slip & Invoice'}</p>
                  <p className="text-xs text-amber-800 font-urdu">{language === 'ur' ? '100% شفاف اور محفوظ ڈیلنگ' : '100% Transparent & Secure'}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-urdu">
                {tCalc.ntnBillingDesc}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

