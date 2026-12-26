import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calculator, MapPin, Truck, Calendar, Phone, User, Package, CheckCircle2, Lock, Copy, Check,
  Clock, Building2, ArrowRight, ArrowLeft, AlertCircle, MessageCircle, Sparkles, FileText, ShieldCheck
} from 'lucide-react';
import { COMPANY_INFO, FLEET_DATA, MASTER_CITIES, PAKISTAN_CITIES, GOODS_TYPES } from '../data/companyData';
import { BookingFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { RouteTruckTrack } from './MotionPrimitives';
import { trackEvent } from '../utils/analytics';
import { getAssetUrl } from '../utils/assetPath';

interface BookingFormErrors {
  companyName?: string;
  route?: string;
  loadingDate?: string;
  customerPhone?: string;
  customerName?: string;
  message?: string;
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

type Intent = 'quote' | 'booking' | 'message';

export const RateCalculatorSection: React.FC<RateCalculatorSectionProps> = ({
  selectedOriginId, selectedDestinationId, selectedVehicleId, selectedGoodsType,
}) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const [intent, setIntent] = useState<Intent>('quote');
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [isCorporateMode, setIsCorporateMode] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [formErrors, setFormErrors] = useState<BookingFormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [todayDate, setTodayDate] = useState('');
  const mountTimeRef = useRef<number>(Date.now());
  const lastCopyTimeRef = useRef<number>(0);

  const [formData, setFormData] = useState<BookingFormData>({
    originCity: language === 'ur' ? 'سمندری' : 'Samundri',
    destinationCity: language === 'ur' ? 'کراچی' : 'Karachi',
    vehicleType: 'mazda',
    goodsType: language === 'ur' ? 'جنرل کارگو / دیگر' : 'General Cargo / Other',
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

  useEffect(() => {
    const today = getTodayIsoDate();
    setTodayDate(today);
    setFormData(prev => prev.loadingDate ? prev : { ...prev, loadingDate: today });
  }, []);

  useEffect(() => {
    if (selectedOriginId) {
      const c = MASTER_CITIES.find(x => x.id === selectedOriginId);
      if (c) setFormData(p => ({ ...p, originCity: language === 'ur' ? c.dropdownUrdu : c.dropdownEnglish }));
    }
  }, [selectedOriginId, language]);
  useEffect(() => {
    if (selectedDestinationId) {
      const c = MASTER_CITIES.find(x => x.id === selectedDestinationId);
      if (c) setFormData(p => ({ ...p, destinationCity: language === 'ur' ? c.dropdownUrdu : c.dropdownEnglish }));
    }
  }, [selectedDestinationId, language]);
  useEffect(() => { if (selectedVehicleId) setFormData(p => ({ ...p, vehicleType: selectedVehicleId })); }, [selectedVehicleId]);
  useEffect(() => { if (selectedGoodsType) setFormData(p => ({ ...p, goodsType: selectedGoodsType })); }, [selectedGoodsType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFormErrors(prev => {
      const next = { ...prev, form: undefined };
      if (name === 'originCity' || name === 'destinationCity') next.route = undefined;
      if (name === 'loadingDate') next.loadingDate = undefined;
      if (name === 'customerPhone') next.customerPhone = undefined;
      if (name === 'companyName') next.companyName = undefined;
      if (name === 'customerName') next.customerName = undefined;
      if (name === 'specialInstructions') next.message = undefined;
      return next;
    });
  };

  const currentVehicle = FLEET_DATA.find(v => v.id === formData.vehicleType) || FLEET_DATA[0];

  const steps = useMemo(() => {
    const base = [
      { key: 'intent', label: isUrdu ? 'ضرورت' : 'Need' },
      { key: 'route', label: isUrdu ? 'روٹ' : 'Route' },
      { key: 'load', label: isUrdu ? 'لوڈ' : 'Load' },
      { key: 'contact', label: isUrdu ? 'رابطہ' : 'Contact' },
      { key: 'review', label: isUrdu ? 'تصدیق' : 'Review' },
    ];
    if (intent === 'message') {
      return [base[0], base[1], { key: 'message', label: isUrdu ? 'پیغام' : 'Message' }, base[3], base[4]];
    }
    return base;
  }, [intent, isUrdu]);

  const progress = Math.round(((step + 1) / steps.length) * 100);
  const stepKey = steps[step]?.key;

  const generateWhatsAppMessage = () => {
    if (intent === 'message') {
      return isUrdu
        ? `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*\nمجھے آپ سے رابطہ کرنا ہے۔\n\n• *نام:* ${formData.customerName || 'N/A'}\n• *فون:* ${formData.customerPhone || 'N/A'}\n• *شہر/روٹ:* ${formData.originCity} ➔ ${formData.destinationCity}\n• *پیغام:* ${formData.specialInstructions || 'N/A'}\n\nبراہ کرم رہنمائی فرمائیں۔ شکریہ!`
        : `*Hello Warraich Goods Transport Company!*\nI would like to contact you.\n\n• *Name:* ${formData.customerName || 'N/A'}\n• *Phone:* ${formData.customerPhone || 'N/A'}\n• *City/Route:* ${formData.originCity} ➔ ${formData.destinationCity}\n• *Message:* ${formData.specialInstructions || 'N/A'}\n\nPlease guide me. Thank you!`;
    }
    if (isCorporateMode) {
      return isUrdu
        ? `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*\nہمیں *کارپوریٹ B2B ٹرانسپورٹ/کوٹیشن* درکار ہے۔\n\n🏢 *کوائف:*\n• *کمپنی/مل:* ${formData.companyName || 'Corporate Client'}\n• *رابطہ کار:* ${formData.customerName || 'N/A'}\n• *فون:* ${formData.customerPhone || 'N/A'}\n• *روٹ:* ${formData.originCity} ➔ ${formData.destinationCity}\n• *گاڑی:* ${currentVehicle.nameUrdu} (${currentVehicle.capacityUrdu})\n• *ماہانہ حجم:* ${formData.monthlyTrips || 'N/A'}\n• *سامان:* ${formData.goodsType}\n• *تاریخ:* ${formData.loadingDate || 'N/A'}\n${formData.specialInstructions ? `• *نوٹ:* ${formData.specialInstructions}` : ''}\n\nبراہ کرم کارپوریٹ ریٹ اور دستیابی بتائیں۔`
        : `*Hello Warraich Goods Transport Company!*\nWe need a *Corporate B2B transport quote/contract*.\n\n🏢 *Details:*\n• *Company/Mill:* ${formData.companyName || 'Corporate Client'}\n• *Contact:* ${formData.customerName || 'N/A'}\n• *Phone:* ${formData.customerPhone || 'N/A'}\n• *Route:* ${formData.originCity} ➔ ${formData.destinationCity}\n• *Truck:* ${currentVehicle.nameEnglish} (${currentVehicle.capacity})\n• *Monthly Volume:* ${formData.monthlyTrips || 'N/A'}\n• *Cargo:* ${formData.goodsType}\n• *Date:* ${formData.loadingDate || 'N/A'}\n${formData.specialInstructions ? `• *Notes:* ${formData.specialInstructions}` : ''}\n\nPlease share corporate rates and availability.`;
    }
    return isUrdu
      ? `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*\nمجھے *${intent === 'booking' ? 'گاڑی بکنگ' : 'کرایہ/کوٹیشن'}* چاہیے۔\n\n📌 *تفصیل:*\n• *لوڈنگ:* ${formData.originCity}\n• *منزل:* ${formData.destinationCity}\n• *گاڑی:* ${currentVehicle.nameUrdu} (${currentVehicle.capacityUrdu})\n• *سامان:* ${formData.goodsType}\n• *وزن/مقدار:* ${formData.weight || 'فل گاڑی لوڈ'}\n• *تاریخ:* ${formData.loadingDate}\n${formData.customerName ? `• *نام:* ${formData.customerName}` : ''}\n${formData.customerPhone ? `• *فون:* ${formData.customerPhone}` : ''}\n${formData.specialInstructions ? `• *ہدایات:* ${formData.specialInstructions}` : ''}\n\nبراہ کرم کرایہ اور گاڑی کی دستیابی بتائیں۔`
      : `*Hello Warraich Goods Transport Company!*\nI need a *${intent === 'booking' ? 'truck booking' : 'freight quote'}*.\n\n📌 *Details:*\n• *Origin:* ${formData.originCity}\n• *Destination:* ${formData.destinationCity}\n• *Truck:* ${currentVehicle.nameEnglish} (${currentVehicle.capacity})\n• *Cargo:* ${formData.goodsType}\n• *Weight/Volume:* ${formData.weight || 'Full Truckload'}\n• *Loading Date:* ${formData.loadingDate}\n${formData.customerName ? `• *Name:* ${formData.customerName}` : ''}\n${formData.customerPhone ? `• *Phone:* ${formData.customerPhone}` : ''}\n${formData.specialInstructions ? `• *Instructions:* ${formData.specialInstructions}` : ''}\n\nPlease share the best rate and availability.`;
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(generateWhatsAppMessage())}`;

  const quickRoutes = [
    { origin: isUrdu ? 'سمندری' : 'Samundri', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'سمندری ➔ کراچی', labelEn: 'Samundri ➔ Karachi' },
    { origin: isUrdu ? 'فیصل آباد' : 'Faisalabad', dest: isUrdu ? 'لاہور' : 'Lahore', labelUr: 'فیصل آباد ➔ لاہور', labelEn: 'Faisalabad ➔ Lahore' },
    { origin: isUrdu ? 'لاہور' : 'Lahore', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'لاہور ➔ کراچی', labelEn: 'Lahore ➔ Karachi' },
    { origin: isUrdu ? 'راولپنڈی و اسلام آباد' : 'Rawalpindi / Islamabad', dest: isUrdu ? 'کراچی' : 'Karachi', labelUr: 'اسلام آباد ➔ کراچی', labelEn: 'Islamabad ➔ Karachi' },
  ];

  const getRouteInsight = () => {
    const dest = (formData.destinationCity || '').toLowerCase();
    if (dest.includes('karachi') || dest.includes('کراچی')) return { corridorUr: 'M-4 تا M-5 موٹروے و کراچی پورٹ کوریڈور', corridorEn: 'M-4 to M-5 Motorway & Karachi Port Corridor', transitUr: '24 تا 30 گھنٹے', transitEn: '24 - 30 Hours' };
    if (dest.includes('lahore') || dest.includes('لاہور') || dest.includes('sheikhupura')) return { corridorUr: 'M-3 موٹروے براستہ رجانہ/شرقپور', corridorEn: 'M-3 Motorway via Rajana / Sharqpur', transitUr: '3 تا 4 گھنٹے', transitEn: '3 - 4 Hours' };
    if (dest.includes('islamabad') || dest.includes('اسلام آباد') || dest.includes('rawalpindi') || dest.includes('راولپنڈی')) return { corridorUr: 'M-4 تا M-2 موٹروے کوریڈور', corridorEn: 'M-4 to M-2 Motorway Corridor', transitUr: '6 تا 8 گھنٹے', transitEn: '6 - 8 Hours' };
    return { corridorUr: 'قومی ہائی وے / موٹروے براہ راست FTL', corridorEn: 'National Highway / Motorway Direct FTL', transitUr: 'روٹ کے مطابق', transitEn: 'Depends on route' };
  };
  const routeInsight = getRouteInsight();

  const validateCurrentStep = (): boolean => {
    const errors: BookingFormErrors = {};
    const now = Date.now();
    if (honeypot.trim().length > 0 || now - mountTimeRef.current < 800) {
      errors.form = isUrdu ? 'براہِ کرم چند لمحے بعد دوبارہ کوشش کریں۔' : 'Please wait a moment and try again.';
      setFormErrors(errors); return false;
    }
    const key = steps[step]?.key;
    if (key === 'route' && intent !== 'message') {
      if (formData.originCity.trim().toLowerCase() === formData.destinationCity.trim().toLowerCase()) {
        errors.route = isUrdu ? 'لوڈنگ اور منزل کا شہر مختلف ہونا چاہیے۔' : 'Origin and destination must be different.';
      }
    }
    if (key === 'load' && intent !== 'message') {
      const activeToday = todayDate || getTodayIsoDate();
      if (!formData.loadingDate || formData.loadingDate < activeToday) {
        errors.loadingDate = isUrdu ? 'لوڈنگ کی تاریخ آج یا آئندہ منتخب کریں۔' : 'Select today or an upcoming loading date.';
      }
    }
    if (key === 'message') {
      if (!formData.specialInstructions || formData.specialInstructions.trim().length < 5) {
        errors.message = isUrdu ? 'براہِ کرم اپنا پیغام لکھیں۔' : 'Please write your message.';
      }
    }
    if (key === 'contact') {
      if (!formData.customerName || formData.customerName.trim().length < 2) {
        errors.customerName = isUrdu ? 'اپنا نام درج کریں۔' : 'Please enter your name.';
      }
      if (!formData.customerPhone || !isValidPakistanPhone(formData.customerPhone)) {
        errors.customerPhone = isUrdu ? 'درست پاکستانی نمبر درج کریں (مثال: 0300-1234567)۔' : 'Enter a valid Pakistani phone number (e.g. 0300-1234567).';
      }
      if (isCorporateMode && (!formData.companyName || formData.companyName.trim().length < 2)) {
        errors.companyName = isUrdu ? 'کمپنی/مل کا نام درج کریں۔' : 'Please enter company/mill name.';
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const goNext = () => { if (!validateCurrentStep()) return; setDirection('forward'); setStep(s => Math.min(s + 1, steps.length - 1)); };
  const goBack = () => { setDirection('back'); setFormErrors({}); setStep(s => Math.max(s - 1, 0)); };

  const handleCopySummary = async () => {
    const now = Date.now();
    if (now - lastCopyTimeRef.current < 2500) return;
    const text = generateWhatsAppMessage();
    try { await navigator.clipboard?.writeText(text); } catch { /* ignore */ }
    lastCopyTimeRef.current = now;
    setCopiedSummary(true);
    trackEvent('booking_summary_copied', { mode: isCorporateMode ? 'corporate' : intent, vehicle: formData.vehicleType });
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  return (
    <section data-reveal="fade-up" id="booking" className="relative bg-[#0b1220] text-slate-900 overflow-hidden">
      <div className="relative min-h-[280px] sm:min-h-[340px]">
        <div className="absolute inset-0 overflow-hidden">
          <img src={getAssetUrl('videos/hero-poster.jpg')} alt={isUrdu ? 'وڑائچ گڈز ٹرانسپورٹ بکنگ و کرایہ' : 'Warraich Goods Transport highway freight booking backdrop'} width={1280} height={720} decoding="async" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
          <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={getAssetUrl('videos/hero-poster.jpg')} aria-hidden="true">
            <source src={getAssetUrl('videos/hero-logistics.mp4')} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-slate-950/70" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(11,18,32,0.88)_0%,rgba(11,18,32,0.52)_50%,rgba(11,18,32,0.82)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,164,65,0.18),transparent_45%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b1220] to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-12">
          <div className="max-w-3xl">
            <div className={`inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/6 px-4 py-2 text-[11px] sm:text-xs font-semibold text-amber-100/95 backdrop-blur-md mb-4 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              <Sparkles className="h-4 w-4 text-[#f3d38a]" />
              <span>{isUrdu ? 'تیز کوٹیشن • واٹس ایپ پر براہِ راست جواب' : 'Fast Quote • Direct WhatsApp Response'}</span>
            </div>
            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu ? 'کوٹیشن حاصل کریں / ہم سے رابطہ کریں' : 'Get a Quote / Contact Us'}
              <span className="block mt-2 bg-gradient-to-r from-[#f3d38a] via-[#d9a441] to-amber-300 bg-clip-text text-transparent">
                {isUrdu ? 'ایک منٹ میں، مرحلہ وار' : 'Step-by-step, in under a minute'}
              </span>
            </h1>
            <p className={`mt-4 max-w-2xl text-sm sm:text-base text-slate-200/90 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu ? 'اپنی ضرورت منتخب کریں، تفصیل بھریں، اور واٹس ایپ پر تیار شدہ پیغام بھیجیں۔ کوئی اسپیم نہیں، براہِ راست ڈسپیچ جواب۔' : 'Choose what you need, fill details one step at a time, and send a ready WhatsApp message. No spam — direct dispatch response.'}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-2 pb-12 sm:pb-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white/96 backdrop-blur shadow-[0_24px_70px_-30px_rgba(15,23,42,0.65)] overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50/80 px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <p className={`text-xs font-bold text-slate-900 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? `مرحلہ ${step + 1} از ${steps.length}` : `Step ${step + 1} of ${steps.length}`}
                  <span className="text-slate-500 font-semibold"> • {steps[step]?.label}</span>
                </p>
                <p className={`text-[11px] text-slate-500 mt-0.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                  {isUrdu ? 'آپ واپس جا کر تفصیل تبدیل کر سکتے ہیں' : 'You can go back and edit anytime'}
                </p>
              </div>
              <div className="text-sm font-black font-mono text-[#a16207]">{progress}%</div>
            </div>
            <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#d9a441] via-amber-400 to-sky-400 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {steps.map((s, i) => {
                const done = i < step; const active = i === step;
                return (
                  <button key={s.key} type="button" onClick={() => { if (i < step) { setDirection('back'); setStep(i); setFormErrors({}); } }}
                    className={`flex items-center gap-1.5 min-w-0 text-left ${i < step ? 'cursor-pointer' : 'cursor-default'}`} aria-current={active ? 'step' : undefined}>
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold border transition-all ${done ? 'bg-emerald-500 border-emerald-500 text-white' : active ? 'bg-[#d9a441] border-[#d9a441] text-slate-950' : 'bg-white border-slate-300 text-slate-400'}`}>{done ? <Check className="w-3.5 h-3.5" /> : i + 1}</span>
                    <span className={`hidden sm:block leading-snug text-[11px] font-semibold ${active ? 'text-slate-900' : done ? 'text-emerald-700' : 'text-slate-400'} ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-4 sm:p-6 lg:p-8">
              <form onSubmit={(e) => { e.preventDefault(); goNext(); }} noValidate>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="booking-company-website">Leave blank</label>
                  <input id="booking-company-website" type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </div>
                <div key={stepKey} className={direction === 'forward' ? 'animate-[fadeSlideIn_.35s_ease-out]' : 'animate-[fadeSlideIn_.25s_ease-out]'}>

                  {stepKey === 'intent' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'آپ کو کیا چاہیے؟' : 'What do you need?'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'ایک آپشن منتخب کریں — اگلے مراحل اسی کے مطابق ہوں گے۔' : 'Pick one option — we’ll tailor the next steps.'}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {([
                          { id: 'quote', icon: Calculator, titleUr: 'کرایہ / کوٹیشن', titleEn: 'Get a Quote', descUr: 'روٹ اور گاڑی کا ریٹ معلوم کریں', descEn: 'Check route & truck rate' },
                          { id: 'booking', icon: Truck, titleUr: 'گاڑی بک کریں', titleEn: 'Book a Truck', descUr: 'مکمل FTL گاڑی ریزرو کریں', descEn: 'Reserve a full truckload' },
                          { id: 'message', icon: FileText, titleUr: 'پیغام / رابطہ', titleEn: 'Write to Us', descUr: 'سوال یا عمومی پیغام', descEn: 'Send a question or message' },
                        ] as const).map((opt) => {
                          const Icon = opt.icon; const active = intent === opt.id;
                          return (
                            <button key={opt.id} type="button" onClick={() => { setIntent(opt.id); setFormErrors({}); }}
                              className={`text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 ${active ? 'border-[#d9a441] bg-amber-50/70 shadow-[0_10px_30px_-18px_rgba(217,164,65,0.8)] ring-1 ring-amber-200' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}>
                              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${active ? 'bg-slate-950 text-[#f3d38a]' : 'bg-slate-100 text-slate-700'}`}><Icon className="w-5 h-5" /></div>
                              <div className={`font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? opt.titleUr : opt.titleEn}</div>
                              <div className={`mt-1 text-xs text-slate-600 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? opt.descUr : opt.descEn}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {stepKey === 'route' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'لوڈ کہاں سے کہاں جانا ہے؟' : 'Where is the load going?'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'شہر منتخب کریں یا مقبول روٹ چنیں۔' : 'Select cities or pick a popular route.'}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {quickRoutes.map((r, idx) => (
                          <button key={idx} type="button" onClick={() => { setFormData(p => ({ ...p, originCity: r.origin, destinationCity: r.dest })); setFormErrors(p => ({ ...p, route: undefined })); }}
                            className="text-xs bg-white hover:bg-amber-50 hover:text-amber-900 text-slate-700 px-3 py-2 rounded-xl border border-slate-200 hover:border-amber-300 transition-all font-semibold active:scale-95">
                            <span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? r.labelUr : r.labelEn}</span>
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="booking-origin-city" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><MapPin className="w-4 h-4 text-sky-700" />{isUrdu ? 'لوڈنگ شہر' : 'From (Origin)'}</label>
                          <select id="booking-origin-city" name="originCity" value={formData.originCity} onChange={handleChange}
                            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.route ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`}>
                            {PAKISTAN_CITIES.map((city, idx) => <option key={idx} value={language === 'ur' ? city.urdu : city.en}>{language === 'ur' ? city.urdu : `${city.en} (${city.urdu})`}</option>)}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="booking-destination-city" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><MapPin className="w-4 h-4 text-emerald-700" />{isUrdu ? 'منزل شہر' : 'To (Destination)'}</label>
                          <select id="booking-destination-city" name="destinationCity" value={formData.destinationCity} onChange={handleChange}
                            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.route ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`}>
                            {PAKISTAN_CITIES.map((city, idx) => <option key={idx} value={language === 'ur' ? city.urdu : city.en}>{language === 'ur' ? city.urdu : `${city.en} (${city.urdu})`}</option>)}
                          </select>
                        </div>
                      </div>
                      {formErrors.route && <p role="alert" className="text-sm text-red-700 font-semibold flex items-center gap-1.5"><AlertCircle className="w-4 h-4" />{formErrors.route}</p>}
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                        <RouteTruckTrack fromLabel={formData.originCity} toLabel={formData.destinationCity} />
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 text-slate-700"><Clock className="w-4 h-4 text-amber-600" /><span className={`font-semibold ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? routeInsight.corridorUr : routeInsight.corridorEn}</span></div>
                          <span className="font-mono font-bold text-slate-900">{isUrdu ? routeInsight.transitUr : routeInsight.transitEn}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {stepKey === 'load' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'لوڈ کی تفصیل' : 'Load details'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'گاڑی، سامان اور لوڈنگ تاریخ منتخب کریں۔' : 'Choose truck type, cargo, and loading date.'}</p>
                      </div>
                      <div>
                        <label className={`block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Truck className="w-4 h-4 text-amber-700" />{isUrdu ? 'گاڑی منتخب کریں' : 'Select truck'}</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {FLEET_DATA.map(v => {
                            const active = formData.vehicleType === v.id;
                            return (
                              <button key={v.id} type="button" onClick={() => setFormData(p => ({ ...p, vehicleType: v.id }))}
                                className={`rounded-2xl border p-3 text-left transition-all ${active ? 'border-[#d9a441] bg-amber-50/70 ring-1 ring-amber-200 shadow-sm' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <Truck className={`w-4 h-4 ${active ? 'text-amber-700' : 'text-slate-400'}`} />
                                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">{isUrdu ? v.capacityUrdu : v.capacity}</span>
                                </div>
                                <div className={`text-sm font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? v.nameUrdu : v.nameEnglish}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="booking-goods-type" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Package className="w-4 h-4 text-amber-700" />{isUrdu ? 'سامان کی قسم' : 'Cargo type'}</label>
                          <select id="booking-goods-type" name="goodsType" value={formData.goodsType} onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 focus:border-amber-400 focus:ring-amber-100 min-h-[48px]">
                            {GOODS_TYPES.map(g => <option key={g.id} value={language === 'ur' ? g.urdu : g.en}>{language === 'ur' ? g.urdu : g.en}</option>)}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="booking-loading-date" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Calendar className="w-4 h-4 text-sky-700" />{isUrdu ? 'لوڈنگ تاریخ' : 'Loading date'}</label>
                          <input id="booking-loading-date" type="date" name="loadingDate" min={todayDate || undefined} value={formData.loadingDate} onChange={handleChange}
                            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.loadingDate ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`} />
                          {formErrors.loadingDate && <p role="alert" className="mt-1 text-xs text-red-700 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{formErrors.loadingDate}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="booking-weight" className={`block text-sm font-semibold text-slate-800 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'وزن / مقدار (اختیاری)' : 'Weight / quantity (optional)'}</label>
                        <input id="booking-weight" type="text" name="weight" value={formData.weight} onChange={handleChange} placeholder={isUrdu ? 'مثال: فل ٹرک لوڈ / 10 ٹن' : 'e.g. Full truckload / 10 tons'}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-4 focus:border-amber-400 focus:ring-amber-100 min-h-[48px]" />
                      </div>
                    </div>
                  )}

                  {stepKey === 'message' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'اپنا پیغام لکھیں' : 'Write your message'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'ہمیں بتائیں آپ کو کس چیز میں مدد چاہیے۔' : 'Tell us how we can help.'}</p>
                      </div>
                      <div>
                        <label htmlFor="booking-special-instructions" className={`block text-sm font-semibold text-slate-800 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'پیغام' : 'Message'}</label>
                        <textarea id="booking-special-instructions" name="specialInstructions" value={formData.specialInstructions} onChange={handleChange} rows={6}
                          placeholder={isUrdu ? 'مثال: مجھے سمندری سے کراچی مال بھیجنا ہے، کل قیمت اور گاڑی کی دستیابی بتا دیں...' : 'Example: I need to move goods from Samundri to Karachi. Please share rate and availability...'}
                          className={`w-full bg-slate-50 border rounded-2xl px-4 py-3.5 text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-4 ${formErrors.message ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`} />
                        {formErrors.message && <p role="alert" className="mt-1 text-xs text-red-700 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{formErrors.message}</p>}
                      </div>
                    </div>
                  )}

                  {stepKey === 'contact' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'رابطہ کی تفصیل' : 'Contact details'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'ہم آپ کو اسی نمبر پر واٹس ایپ/کال پر جواب دیں گے۔' : 'We’ll respond on this number via WhatsApp/call.'}</p>
                      </div>

                      {intent !== 'message' && (
                        <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                          <button type="button" onClick={() => { setIsCorporateMode(false); setFormErrors(p=>({...p,companyName:undefined,customerPhone:undefined})); }}
                            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${!isCorporateMode ? 'bg-white text-slate-950 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'}`}>
                            <span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'ذاتی / سنگل بکنگ' : 'Personal / Single'}</span>
                          </button>
                          <button type="button" onClick={() => { setIsCorporateMode(true); setFormErrors(p=>({...p,companyName:undefined,customerPhone:undefined})); }}
                            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${isCorporateMode ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                            <Building2 className="w-4 h-4" /><span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'کارپوریٹ / بزنس' : 'Business / Corporate'}</span>
                          </button>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="booking-customer-name" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><User className="w-4 h-4 text-slate-600" />{isUrdu ? 'نام' : 'Name'} <span className="text-red-600">*</span></label>
                          <input id="booking-customer-name" type="text" name="customerName" value={formData.customerName} onChange={handleChange} placeholder={isUrdu ? 'اپنا نام لکھیں' : 'Your name'}
                            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.customerName ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`} />
                          {formErrors.customerName && <p role="alert" className="mt-1 text-xs text-red-700 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{formErrors.customerName}</p>}
                        </div>
                        <div>
                          <label htmlFor="booking-customer-phone" className={`block text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}><Phone className="w-4 h-4 text-slate-600" />{isUrdu ? 'فون / واٹس ایپ' : 'Phone / WhatsApp'} <span className="text-red-600">*</span></label>
                          <input id="booking-customer-phone" type="tel" name="customerPhone" value={formData.customerPhone} onChange={handleChange} placeholder="0300-1234567"
                            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-500 text-sm font-mono focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.customerPhone ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`} />
                          {formErrors.customerPhone && <p role="alert" className="mt-1 text-xs text-red-700 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{formErrors.customerPhone}</p>}
                        </div>
                      </div>

                      {isCorporateMode && intent !== 'message' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                          <div>
                            <label htmlFor="booking-company-name" className={`block text-sm font-semibold text-slate-800 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'کمپنی / مل کا نام' : 'Company / Mill name'} <span className="text-red-600">*</span></label>
                            <input id="booking-company-name" type="text" name="companyName" value={formData.companyName} onChange={handleChange} placeholder={isUrdu ? 'مثال: الفلاح ٹیکسٹائل' : 'e.g. Al-Falah Textile'}
                              className={`w-full bg-white border rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 min-h-[48px] ${formErrors.companyName ? 'border-red-500 focus:ring-red-100' : 'border-slate-300 focus:border-amber-400 focus:ring-amber-100'}`} />
                            {formErrors.companyName && <p role="alert" className="mt-1 text-xs text-red-700 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{formErrors.companyName}</p>}
                          </div>
                          <div>
                            <label htmlFor="booking-monthly-trips" className={`block text-sm font-semibold text-slate-800 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'ماہانہ تخمینہ' : 'Monthly volume'}</label>
                            <select id="booking-monthly-trips" name="monthlyTrips" value={formData.monthlyTrips} onChange={handleChange}
                              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-4 focus:border-amber-400 focus:ring-amber-100 min-h-[48px]">
                              <option value="5-10 Trucks / Month">{isUrdu ? '5 تا 10 گاڑیاں / ماہ' : '5 - 10 Trucks / Month'}</option>
                              <option value="11-25 Trucks / Month">{isUrdu ? '11 تا 25 گاڑیاں / ماہ' : '11 - 25 Trucks / Month'}</option>
                              <option value="26-50+ Trucks / Month">{isUrdu ? '26 تا 50+ گاڑیاں / ماہ' : '26 - 50+ Trucks / Month'}</option>
                              <option value="Daily Dedicated Fleet">{isUrdu ? 'روزانہ مخصوص فلیٹ' : 'Daily Dedicated Fleet'}</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {intent !== 'message' && (
                        <div>
                          <label htmlFor="booking-special-instructions" className={`block text-sm font-semibold text-slate-800 mb-1.5 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'اضافی ہدایت / پیغام (اختیاری)' : 'Extra instructions / message (optional)'}</label>
                          <textarea id="booking-special-instructions" name="specialInstructions" value={formData.specialInstructions} onChange={handleChange} rows={3}
                            placeholder={isUrdu ? 'مثال: کورڈ ٹرک چاہیے، فیکٹری گیٹ پر لوڈنگ...' : 'Example: Need covered truck, factory gate loading...'}
                            className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-4 focus:border-amber-400 focus:ring-amber-100" />
                        </div>
                      )}
                    </div>
                  )}

                  {stepKey === 'review' && (
                    <div className="space-y-5">
                      <div>
                        <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'تفصیل چیک کریں اور بھیجیں' : 'Review & send'}</h2>
                        <p className={`mt-1.5 text-sm text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'نیچے دی گئی تفصیل درست ہو تو واٹس ایپ پر بھیج دیں۔' : 'Confirm details below, then send on WhatsApp.'}</p>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
                          <span className={`text-xs font-bold uppercase tracking-wider text-slate-500 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'درخواست کی قسم' : 'Request type'}</span>
                          <span className={`text-sm font-black text-slate-950 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{intent === 'message' ? (isUrdu ? 'پیغام / رابطہ' : 'Message') : intent === 'booking' ? (isUrdu ? 'گاڑی بکنگ' : 'Truck Booking') : (isUrdu ? 'کرایہ کوٹیشن' : 'Freight Quote')}{isCorporateMode && intent !== 'message' ? (isUrdu ? ' (کارپوریٹ)' : ' (Corporate)') : ''}</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                          <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'روٹ' : 'Route'}</div><div className="font-bold text-slate-900">{formData.originCity} → {formData.destinationCity}</div></div>
                          {intent !== 'message' && <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'گاڑی' : 'Truck'}</div><div className="font-bold text-slate-900">{isUrdu ? currentVehicle.nameUrdu : currentVehicle.nameEnglish} <span className="text-slate-500 font-mono text-xs">({isUrdu ? currentVehicle.capacityUrdu : currentVehicle.capacity})</span></div></div>}
                          {intent !== 'message' && <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'سامان' : 'Cargo'}</div><div className="font-bold text-slate-900">{formData.goodsType}</div></div>}
                          {intent !== 'message' && <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'لوڈنگ تاریخ' : 'Loading date'}</div><div className="font-bold text-slate-900">{formData.loadingDate || '-'}</div></div>}
                          <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'نام' : 'Name'}</div><div className="font-bold text-slate-900">{formData.customerName || '-'}</div></div>
                          <div><div className="text-[11px] text-slate-500 font-semibold">{isUrdu ? 'فون' : 'Phone'}</div><div className="font-bold text-slate-900 font-mono">{formData.customerPhone || '-'}</div></div>
                        </div>
                        {formData.specialInstructions && <div className="pt-2 border-t border-slate-200"><div className="text-[11px] text-slate-500 font-semibold mb-1">{isUrdu ? 'پیغام / ہدایات' : 'Message / instructions'}</div><div className="text-sm text-slate-800 whitespace-pre-wrap">{formData.specialInstructions}</div></div>}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('booking_whatsapp_send', { intent, corporate: isCorporateMode })}
                          className={`btn-animated inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#d9a441] to-amber-400 hover:from-[#e3b455] hover:to-amber-300 text-slate-950 font-black px-6 py-3.5 text-sm shadow-[0_14px_35px_-14px_rgba(217,164,65,0.9)] min-h-[52px] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                          <MessageCircle className="w-5 h-5" />
                          <span>{isUrdu ? 'واٹس ایپ پر بھیجیں' : 'Send on WhatsApp'}</span>
                        </a>
                        <button type="button" onClick={handleCopySummary}
                          className={`btn-animated inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-bold px-5 py-3.5 text-sm min-h-[52px] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                          {copiedSummary ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          <span>{copiedSummary ? (isUrdu ? 'کاپی ہو گیا' : 'Copied') : (isUrdu ? 'تفصیل کاپی کریں' : 'Copy details')}</span>
                        </button>
                        <a href={`tel:${COMPANY_INFO.phoneRaw1}`} className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white text-slate-800 font-bold px-5 py-3.5 text-sm min-h-[52px] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                          <Phone className="w-4 h-4" /><span>{isUrdu ? 'کال کریں' : 'Call now'}</span>
                        </a>
                      </div>
                      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                        <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600" />{isUrdu ? 'کوئی اسپیم نہیں' : 'No spam'}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-600" />{isUrdu ? 'براہِ راست ڈسپیچ جواب' : 'Direct dispatch response'}</span>
                        <span className="inline-flex items-center gap-1.5"><Lock className="w-4 h-4 text-slate-500" />{isUrdu ? 'آپ کی تفصیل صرف کوٹیشن کے لیے' : 'Used only for your quote'}</span>
                      </div>
                    </div>
                  )}
                </div>

                {formErrors.form && <p role="alert" className="mt-4 text-sm text-red-700 font-semibold flex items-center gap-1.5"><AlertCircle className="w-4 h-4" />{formErrors.form}</p>}

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <button type="button" onClick={goBack} disabled={step === 0}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all min-h-[48px] ${step === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'} ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    <ArrowLeft className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />{isUrdu ? 'واپس' : 'Back'}
                  </button>
                  {stepKey !== 'review' ? (
                    <button type="submit" className={`btn-animated inline-flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-6 py-3 text-sm font-black shadow-[0_12px_28px_-14px_rgba(15,23,42,0.8)] min-h-[48px] ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      <span>{isUrdu ? 'اگلا مرحلہ' : 'Next step'}</span>
                      <ArrowRight className={`w-4 h-4 text-[#f3d38a] ${isUrdu ? 'rotate-180' : ''}`} />
                    </button>
                  ) : <div />}
                </div>
              </form>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 sm:p-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className={`text-xs font-extrabold uppercase tracking-[0.14em] text-[#a16207] mb-3 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'فوری رابطہ' : 'Direct contact'}</div>
                <div className="space-y-3">
                  <a href={`tel:${COMPANY_INFO.phoneRaw1}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-amber-200 hover:bg-amber-50/30 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-[#f3d38a] flex items-center justify-center"><Phone className="w-4 h-4" /></div>
                    <div><div className="text-xs text-slate-500 font-semibold">{isUrdu ? 'کال کریں' : 'Call'}</div><div className="font-mono font-bold text-slate-900">{COMPANY_INFO.phone1}</div></div>
                  </a>
                  <a href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center"><MessageCircle className="w-4 h-4" /></div>
                    <div><div className="text-xs text-slate-500 font-semibold">{isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</div><div className="font-mono font-bold text-slate-900">{COMPANY_INFO.phone1}</div></div>
                  </a>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-950 text-white p-5 overflow-hidden relative">
                <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 20%, #d9a441, transparent 35%), radial-gradient(circle at 80% 30%, #60a5fa, transparent 30%)'}} />
                <div className="relative">
                  <div className={`text-sm font-black ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'وڑائچ گڈز ٹرانسپورٹ' : 'Warraich Goods Transport'}</div>
                  <p className={`mt-2 text-xs text-slate-300 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>{isUrdu ? 'سمندری و فیصل آباد سے پورے پاکستان میں محفوظ FTL ٹرانسپورٹ۔' : 'Safe FTL transport from Samundri & Faisalabad across Pakistan.'}</p>
                  <div className="mt-4 space-y-2 text-xs text-slate-200">
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f3d38a]" /><span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'صرف مکمل گاڑی (No Loose Cargo)' : 'Dedicated FTL only (No loose cargo)'}</span></div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f3d38a]" /><span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'تحریری بلٹی اور کانٹا پرچی' : 'Written bilty & weighbridge slip'}</span></div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f3d38a]" /><span className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'ڈرائیور کا براہِ راست نمبر' : 'Direct driver contact'}</span></div>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
                <div className="flex items-start gap-2"><Lock className="w-4 h-4 text-slate-500 mt-0.5" /><p className={isUrdu ? 'font-urdu' : 'font-sans'}>{isUrdu ? 'آپ کی معلومات صرف کوٹیشن/بکنگ کے لیے استعمال ہوں گی۔ واٹس ایپ میسج آپ کے بھیجنے پر ہی جائے گا۔' : 'Your info is used only for quotation/booking. The WhatsApp message is sent only when you tap send.'}</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
