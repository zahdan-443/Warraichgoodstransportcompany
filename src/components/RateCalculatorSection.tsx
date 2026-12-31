import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  ArrowLeft,
  AlertCircle,
  MessageCircle,
  FileText,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import {
  BACKHAUL_DESTINATIONS_EN,
  BACKHAUL_DESTINATIONS_UR,
  cityLabelById,
  COMPANY_INFO,
  FLEET_DATA,
  GOODS_TYPES,
  isValidCityId,
  isValidGoodsTypeId,
  isValidVehicleId,
  OTHER_CITY_ID,
  PAKISTAN_CITIES,
  RATE_AND_LABOUR_POLICY_EN,
  RATE_AND_LABOUR_POLICY_UR,
  RESPONSE_TIME_EN,
  RESPONSE_TIME_UR,
} from '../data/companyData';
import { BookingFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { RouteTruckTrack } from './MotionPrimitives';
import { trackEvent } from '../utils/analytics';
import { getAssetUrl } from '../utils/assetPath';

interface BookingFormErrors {
  intent?: string;
  vehicle?: string;
  companyName?: string;
  route?: string;
  otherOriginCity?: string;
  otherDestinationCity?: string;
  backhaul?: string;
  pickupAddress?: string;
  dropAddress?: string;
  goodsType?: string;
  weight?: string;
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

function formatDateDdMmYyyy(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function parseDdMmYyyyToIso(raw: string): string | null {
  const match = raw.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return null;
  }
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatDateInputMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function isValidPakistanPhone(raw: string): boolean {
  const normalized = raw.replace(/[\s()-]/g, '');
  return /^(\+92|0)?(3[0-9]{9}|[1-9][0-9]{8,10})$/.test(normalized);
}

interface RateCalculatorSectionProps {
  selectedOriginId?: string;
  selectedDestinationId?: string;
  selectedVehicleId?: string;
  selectedGoodsTypeId?: string;
  selectedBackhaul?: boolean;
}

export const BACKHAUL_DESTINATION_IDS = ['samundri', 'dijkot', 'gojra', 'tandlianwala'];

type Intent = 'quote' | 'booking' | 'message';

export const RateCalculatorSection: React.FC<RateCalculatorSectionProps> = ({
  selectedOriginId,
  selectedDestinationId,
  selectedVehicleId,
  selectedGoodsTypeId,
  selectedBackhaul,
}) => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const fontClass = isUrdu ? 'font-urdu' : 'font-sans';

  const [intent, setIntent] = useState<Intent | ''>('');
  const [step, setStep] = useState(0);
  const [isCorporateMode, setIsCorporateMode] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [formErrors, setFormErrors] = useState<BookingFormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [todayDate, setTodayDate] = useState('');
  const [displayDate, setDisplayDate] = useState('');
  const nativeDateRef = useRef<HTMLInputElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);
  const firstStepRef = useRef(true);
  const mountTimeRef = useRef<number>(Date.now());
  const lastCopyTimeRef = useRef<number>(0);

  const [formData, setFormData] = useState<BookingFormData>({
    originCityId: '',
    destinationCityId: '',
    otherOriginCity: '',
    otherDestinationCity: '',
    pickupAddress: '',
    dropAddress: '',
    vehicleType: '',
    goodsTypeId: '',
    weight: '',
    goodsDimensions: '',
    shiftingFloorAccess: '',
    labourNeeded: false,
    isBackhaul: false,
    loadingDate: '',
    preferredTime: '',
    customerName: '',
    customerPhone: '',
    specialInstructions: '',
    isCorporateInquiry: false,
    companyName: '',
    monthlyTrips: '5-10 Trucks / Month',
    industryType: 'Textile / Mill',
  });

  useEffect(() => {
    // Only record today for validation; never silently pre-fill the
    // loading date — the customer must choose it.
    setTodayDate(getTodayIsoDate());
  }, []);

  // Preselection is ID-based, so switching language never blanks a select.
  // Faisalabad is not a normal pickup city (delivery/backhaul only), so a
  // ?from=faisalabad preselection is honoured only for backhaul/return load.
  useEffect(() => {
    if (
      isValidCityId(selectedOriginId) &&
      (selectedOriginId !== 'faisalabad' || selectedBackhaul)
    ) {
      setFormData((p) => ({ ...p, originCityId: selectedOriginId }));
    }
  }, [selectedOriginId, selectedBackhaul]);

  useEffect(() => {
    if (isValidCityId(selectedDestinationId)) {
      setFormData((p) => ({ ...p, destinationCityId: selectedDestinationId }));
    }
  }, [selectedDestinationId]);

  useEffect(() => {
    if (isValidVehicleId(selectedVehicleId)) {
      setFormData((p) => ({ ...p, vehicleType: selectedVehicleId }));
    }
  }, [selectedVehicleId]);

  useEffect(() => {
    if (isValidGoodsTypeId(selectedGoodsTypeId)) {
      setFormData((p) => ({ ...p, goodsTypeId: selectedGoodsTypeId }));
    }
  }, [selectedGoodsTypeId]);

  useEffect(() => {
    if (selectedBackhaul) {
      setFormData((p) => ({
        ...p,
        isBackhaul: true,
        // Backhaul direction: destination must be Samundri / Dijkot /
        // Gojra / Tandlianwala (or nearby, chosen as Other city).
        destinationCityId: BACKHAUL_DESTINATION_IDS.includes(p.destinationCityId)
          ? p.destinationCityId
          : isValidCityId(selectedDestinationId) &&
              BACKHAUL_DESTINATION_IDS.includes(selectedDestinationId)
            ? selectedDestinationId
            : 'samundri',
      }));
    }
  }, [selectedBackhaul, selectedDestinationId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const { name, value } = target;
    const isCheckbox =
      target instanceof HTMLInputElement && target.type === 'checkbox';
    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: isCheckbox ? (target as HTMLInputElement).checked : value,
      };
      // Ticking backhaul fixes the direction: if the destination is not a
      // backhaul destination, point it at Samundri (user can change it to
      // Dijkot/Gojra/Tandlianwala/Other nearby city afterwards).
      if (
        name === 'isBackhaul' &&
        (target as HTMLInputElement).checked &&
        !BACKHAUL_DESTINATION_IDS.includes(prev.destinationCityId) &&
        prev.destinationCityId !== OTHER_CITY_ID
      ) {
        next.destinationCityId = 'samundri';
      }
      // Unticking backhaul: Faisalabad is not a normal pickup city, so
      // clear it as origin instead of leaving a hidden invalid selection.
      if (
        name === 'isBackhaul' &&
        !(target as HTMLInputElement).checked &&
        prev.originCityId === 'faisalabad'
      ) {
        next.originCityId = '';
      }
      return next;
    });
    setFormErrors((prev) => ({
      ...prev,
      form: undefined,
      ...(name === 'originCityId' || name === 'destinationCityId' ? { route: undefined, backhaul: undefined } : {}),
      ...(name === 'otherOriginCity' ? { otherOriginCity: undefined } : {}),
      ...(name === 'otherDestinationCity' ? { otherDestinationCity: undefined } : {}),
      ...(name === 'isBackhaul' ? { backhaul: undefined } : {}),
      ...(name === 'pickupAddress' ? { pickupAddress: undefined } : {}),
      ...(name === 'dropAddress' ? { dropAddress: undefined } : {}),
      ...(name === 'goodsTypeId' ? { goodsType: undefined } : {}),
      ...(name === 'weight' ? { weight: undefined } : {}),
      ...(name === 'loadingDate' ? { loadingDate: undefined } : {}),
      ...(name === 'customerPhone' ? { customerPhone: undefined } : {}),
      ...(name === 'companyName' ? { companyName: undefined } : {}),
      ...(name === 'customerName' ? { customerName: undefined } : {}),
      ...(name === 'specialInstructions' ? { message: undefined } : {}),
    }));
  };

  const handleDisplayDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = formatDateInputMask(e.target.value);
    setDisplayDate(masked);
    if (masked.length === 10) {
      const parsedIso = parseDdMmYyyyToIso(masked);
      if (parsedIso) {
        if (todayDate && parsedIso < todayDate) {
          setFormData((prev) => ({ ...prev, loadingDate: '' }));
          setFormErrors((prev) => ({
            ...prev,
            loadingDate: isUrdu
              ? 'براہِ کرم آج یا آئندہ کی تاریخ منتخب کریں۔'
              : 'Please select today or a future date.',
          }));
        } else {
          setFormData((prev) => ({ ...prev, loadingDate: parsedIso }));
          setFormErrors((prev) => ({ ...prev, loadingDate: undefined }));
        }
      } else {
        setFormData((prev) => ({ ...prev, loadingDate: '' }));
        setFormErrors((prev) => ({
          ...prev,
          loadingDate: isUrdu
            ? 'درست تاریخ درج کریں (DD/MM/YYYY)'
            : 'Enter a valid date (DD/MM/YYYY)',
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, loadingDate: '' }));
      setFormErrors((prev) => ({ ...prev, loadingDate: undefined }));
    }
  };

  const handleNativeDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const iso = e.target.value;
    setFormData((prev) => ({ ...prev, loadingDate: iso }));
    setDisplayDate(iso ? formatDateDdMmYyyy(iso) : '');
    setFormErrors((prev) => ({ ...prev, loadingDate: undefined }));
  };

  const openNativeDatePicker = () => {
    const el = nativeDateRef.current;
    if (!el) return;
    try {
      if (typeof el.showPicker === 'function') {
        el.showPicker();
      } else {
        el.focus();
        el.click();
      }
    } catch {
      el.focus();
      el.click();
    }
  };

  const currentVehicle = FLEET_DATA.find((v) => v.id === formData.vehicleType);
  const vehicleName = currentVehicle
    ? isUrdu
      ? currentVehicle.nameUrdu
      : currentVehicle.nameEnglish
    : isUrdu
      ? 'گاڑی منتخب کریں'
      : 'Select vehicle';
  const vehicleSize = currentVehicle
    ? isUrdu
      ? currentVehicle.sizeBadgeUr
      : currentVehicle.sizeBadgeEn
    : '';
  const originLabel = formData.originCityId
    ? cityLabelById(formData.originCityId, isUrdu, formData.otherOriginCity)
    : isUrdu
      ? 'روانگی شہر منتخب کریں'
      : 'Select from city';
  const destinationLabel = formData.destinationCityId
    ? cityLabelById(formData.destinationCityId, isUrdu, formData.otherDestinationCity)
    : isUrdu
      ? 'منزل شہر منتخب کریں'
      : 'Select to city';
  const goodsEntry = GOODS_TYPES.find((g) => g.id === formData.goodsTypeId);
  const goodsLabel = goodsEntry
    ? isUrdu
      ? goodsEntry.urdu
      : goodsEntry.en
    : isUrdu
      ? 'سامان منتخب کریں'
      : 'Select cargo';
  const preferredTimeLabel =
    formData.preferredTime === 'morning'
      ? isUrdu
        ? 'صبح'
        : 'Morning'
      : formData.preferredTime === 'afternoon'
        ? isUrdu
          ? 'دوپہر'
          : 'Afternoon'
        : formData.preferredTime === 'evening'
          ? isUrdu
            ? 'شام'
            : 'Evening'
          : '';
  const hasPreselection = Boolean(
    selectedOriginId || selectedDestinationId || selectedVehicleId || selectedGoodsTypeId || selectedBackhaul
  );

  const isShiftingLoad =
    formData.goodsTypeId === 'household' || formData.goodsTypeId === 'office';

  const steps = useMemo(() => {
    const base = [
      { key: 'intent', label: isUrdu ? 'ضرورت' : 'Need' },
      { key: 'route', label: isUrdu ? 'روٹ و پتے' : 'Route' },
      { key: 'load', label: isUrdu ? 'لوڈ تفصیل' : 'Load' },
      { key: 'contact', label: isUrdu ? 'رابطہ' : 'Contact' },
      { key: 'review', label: isUrdu ? 'تصدیق' : 'Review' },
    ];
    if (intent === 'message') {
      return [
        base[0],
        base[1],
        { key: 'message', label: isUrdu ? 'پیغام' : 'Message' },
        base[3],
        base[4],
      ];
    }
    return base;
  }, [intent, isUrdu]);

  useEffect(() => {
    if (firstStepRef.current) {
      firstStepRef.current = false;
      return;
    }
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    formTopRef.current?.focus({ preventScroll: true });
  }, [step]);

  const progress = Math.round(((step + 1) / steps.length) * 100);
  const stepKey = steps[step]?.key;
  const formattedDate = formatDateDdMmYyyy(formData.loadingDate);

  const generateWhatsAppMessage = () => {
    if (intent === 'message') {
      return isUrdu
        ? `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*\n• *نام:* ${formData.customerName || '—'}\n• *فون:* ${formData.customerPhone || '—'}\n• *شہر/روٹ:* ${originLabel} ← ${destinationLabel}\n• *پیغام:* ${formData.specialInstructions || '—'}`
        : `*Hello Warraich Goods Transport Company!*\n• *Name:* ${formData.customerName || '—'}\n• *Phone:* ${formData.customerPhone || '—'}\n• *Route:* ${originLabel} → ${destinationLabel}\n• *Message:* ${formData.specialInstructions || '—'}`;
    }

    const lines = isUrdu
      ? [
          `*السلام علیکم وڑائچ گڈز ٹرانسپورٹ کمپنی!*`,
          `درخواست: *${isCorporateMode ? 'کارپوریٹ B2B ٹرانسپورٹ' : intent === 'booking' ? 'گاڑی بکنگ' : 'واٹس ایپ کوٹ'}*`,
          `• *بیک ہال / واپسی لوڈ:* ${formData.isBackhaul ? 'جی ہاں' : 'نہیں'}`,
          isCorporateMode && formData.companyName ? `• *کمپنی/مل:* ${formData.companyName}` : '',
          `• *روانگی شہر:* ${originLabel}`,
          `• *لوڈنگ علاقہ/پتہ:* ${formData.pickupAddress || '—'}`,
          `• *منزل شہر:* ${destinationLabel}`,
          `• *اتارنے کا علاقہ/پتہ:* ${formData.dropAddress || '—'}`,
          `• *گاڑی:* ${vehicleName} (${vehicleSize})`,
          `• *سامان:* ${goodsLabel}`,
          `• *وزن/مقدار:* ${formData.weight}`,
          formData.goodsDimensions ? `• *سامان کی پیمائش:* ${formData.goodsDimensions}` : '',
          formData.shiftingFloorAccess ? `• *فلور/رسائی:* ${formData.shiftingFloorAccess}` : '',
          `• *لوڈنگ/ان لوڈنگ لیبر:* ${formData.labourNeeded ? 'جی ہاں (علیحدہ چارجز)' : 'نہیں'}`,
          `• *لوڈنگ تاریخ:* ${formattedDate}`,
          preferredTimeLabel ? `• *ترجیحی وقت:* ${preferredTimeLabel}` : '',
          isCorporateMode && formData.monthlyTrips ? `• *ماہانہ حجم:* ${formData.monthlyTrips}` : '',
          `• *نام:* ${formData.customerName}`,
          `• *فون:* ${formData.customerPhone}`,
          formData.specialInstructions ? `• *ہدایات:* ${formData.specialInstructions}` : '',
        ]
      : [
          `*Hello Warraich Goods Transport Company!*`,
          `Request: *${isCorporateMode ? 'Corporate B2B Quote' : intent === 'booking' ? 'Truck Booking' : 'WhatsApp Quote'}*`,
          `• *Backhaul / Return Load:* ${formData.isBackhaul ? 'Yes' : 'No'}`,
          isCorporateMode && formData.companyName ? `• *Company/Mill:* ${formData.companyName}` : '',
          `• *From City:* ${originLabel}`,
          `• *Pickup Area/Address:* ${formData.pickupAddress || '—'}`,
          `• *To City:* ${destinationLabel}`,
          `• *Drop Area/Address:* ${formData.dropAddress || '—'}`,
          `• *Vehicle:* ${vehicleName} (${vehicleSize})`,
          `• *Cargo Type:* ${goodsLabel}`,
          `• *Weight/Quantity:* ${formData.weight}`,
          formData.goodsDimensions ? `• *Goods Dimensions:* ${formData.goodsDimensions}` : '',
          formData.shiftingFloorAccess ? `• *Floor/Access:* ${formData.shiftingFloorAccess}` : '',
          `• *Loading/Unloading Labour:* ${formData.labourNeeded ? 'Yes (quoted separately)' : 'No'}`,
          `• *Loading Date:* ${formattedDate}`,
          preferredTimeLabel ? `• *Preferred Time:* ${preferredTimeLabel}` : '',
          isCorporateMode && formData.monthlyTrips ? `• *Monthly Volume:* ${formData.monthlyTrips}` : '',
          `• *Name:* ${formData.customerName}`,
          `• *Phone:* ${formData.customerPhone}`,
          formData.specialInstructions ? `• *Notes:* ${formData.specialInstructions}` : '',
        ];

    return lines.filter(Boolean).join('\n');
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    generateWhatsAppMessage()
  )}`;

  // From list: Faisalabad is delivery/backhaul only, not a normal pickup
  // city — exclude it unless backhaul/return load is ticked (backhaul
  // pickup is from anywhere in Pakistan). To list keeps Faisalabad.
  const originCities = formData.isBackhaul
    ? PAKISTAN_CITIES
    : PAKISTAN_CITIES.filter((city) => city.id !== 'faisalabad');

  const quickRoutes = [
    { originId: 'samundri', destinationId: 'lahore', label: isUrdu ? 'سمندری ← لاہور' : 'Samundri → Lahore' },
    { originId: 'samundri', destinationId: 'karachi', label: isUrdu ? 'سمندری ← کراچی' : 'Samundri → Karachi' },
    { originId: 'gojra', destinationId: 'lahore', label: isUrdu ? 'گوجرہ ← لاہور' : 'Gojra → Lahore' },
    { originId: 'islamabad', destinationId: 'samundri', label: isUrdu ? 'اسلام آباد ← سمندری' : 'Islamabad → Samundri', backhaul: true },
  ];

  const validateCurrentStep = (): boolean => {
    const errors: BookingFormErrors = {};
    const now = Date.now();
    if (honeypot.trim().length > 0 || now - mountTimeRef.current < 500) {
      errors.form = isUrdu
        ? 'براہِ کرم چند لمحے بعد دوبارہ کوشش کریں۔'
        : 'Please wait a moment and try again.';
      setFormErrors(errors);
      return false;
    }

    if (stepKey === 'intent' && !intent) {
      errors.intent = isUrdu
        ? 'براہِ کرم ایک آپشن منتخب کریں۔'
        : 'Please choose one option to continue.';
    }

    if (stepKey === 'route' && intent !== 'message') {
      if (!formData.originCityId || !formData.destinationCityId) {
        errors.route = isUrdu
          ? 'روانگی اور منزل دونوں شہر منتخب کریں۔'
          : 'Please select both From and To cities.';
      }
      const sameCity =
        formData.originCityId === formData.destinationCityId &&
        (formData.originCityId !== OTHER_CITY_ID ||
          formData.otherOriginCity.trim().toLowerCase() ===
            formData.otherDestinationCity.trim().toLowerCase());
      if (sameCity) {
        errors.route = isUrdu
          ? 'لوڈنگ اور منزل کا شہر مختلف ہونا چاہیے۔'
          : 'Origin and destination cities must be different.';
      }
      if (formData.originCityId === OTHER_CITY_ID && formData.otherOriginCity.trim().length < 2) {
        errors.otherOriginCity = isUrdu
          ? 'اپنے شہر کا نام درج کریں۔'
          : 'Please enter your city name.';
      }
      if (
        formData.destinationCityId === OTHER_CITY_ID &&
        formData.otherDestinationCity.trim().length < 2
      ) {
        errors.otherDestinationCity = isUrdu
          ? 'منزل کے شہر کا نام درج کریں۔'
          : 'Please enter the destination city name.';
      }
      if (!formData.isBackhaul && formData.originCityId === 'faisalabad') {
        errors.route = isUrdu
          ? 'فیصل آباد سے لوڈنگ دستیاب نہیں؛ واپسی لوڈ کے لیے Backhaul منتخب کریں۔'
          : 'Pickup from Faisalabad is not available; tick Backhaul / Return Load for return cargo.';
      }
      if (
        formData.isBackhaul &&
        !BACKHAUL_DESTINATION_IDS.includes(formData.destinationCityId) &&
        formData.destinationCityId !== OTHER_CITY_ID
      ) {
        errors.backhaul = isUrdu
          ? `واپسی لوڈ کی منزل ${BACKHAUL_DESTINATIONS_UR} میں سے ہونی چاہیے۔`
          : `Backhaul destination must be ${BACKHAUL_DESTINATIONS_EN}.`;
      }
      // Exact pickup/drop addresses are optional at the quote stage; the
      // team confirms them on WhatsApp after load details.
    }

    if (stepKey === 'load' && intent !== 'message') {
      if (!isValidVehicleId(formData.vehicleType)) {
        errors.vehicle = isUrdu
          ? 'براہِ کرم گاڑی منتخب کریں۔'
          : 'Please select a vehicle.';
      }
      if (!isValidGoodsTypeId(formData.goodsTypeId)) {
        errors.goodsType = isUrdu
          ? 'سامان کی قسم منتخب کریں۔'
          : 'Please select a cargo type.';
      }
      if (!formData.weight || formData.weight.trim().length < 1) {
        errors.weight = isUrdu
          ? 'اندازاً وزن یا مقدار درج کریں۔'
          : 'Please enter approximate weight or quantity.';
      }
      const activeToday = todayDate || getTodayIsoDate();
      if (!formData.loadingDate || formData.loadingDate < activeToday) {
        errors.loadingDate = isUrdu
          ? 'آج یا آئندہ تاریخ منتخب کریں۔'
          : 'Please select today or an upcoming date.';
      }
    }

    if (stepKey === 'message') {
      if (!formData.specialInstructions || formData.specialInstructions.trim().length < 5) {
        errors.message = isUrdu
          ? 'براہِ کرم اپنا پیغام لکھیں۔'
          : 'Please write your message.';
      }
    }

    if (stepKey === 'contact') {
      if (!formData.customerName || formData.customerName.trim().length < 2) {
        errors.customerName = isUrdu ? 'اپنا نام درج کریں۔' : 'Please enter your name.';
      }
      if (!formData.customerPhone || !isValidPakistanPhone(formData.customerPhone)) {
        errors.customerPhone = isUrdu
          ? 'درست پاکستانی نمبر درج کریں (0300-1234567)۔'
          : 'Enter a valid Pakistani phone number (e.g. 0300-1234567).';
      }
      if (isCorporateMode && (!formData.companyName || formData.companyName.trim().length < 2)) {
        errors.companyName = isUrdu
          ? 'کمپنی یا مل کا نام درج کریں۔'
          : 'Please enter company or mill name.';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goBack = () => {
    setFormErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleCopySummary = async () => {
    const now = Date.now();
    if (now - lastCopyTimeRef.current < 2000) return;
    try {
      await navigator.clipboard?.writeText(generateWhatsAppMessage());
    } catch {
      /* ignore */
    }
    lastCopyTimeRef.current = now;
    setCopiedSummary(true);
    trackEvent('booking_summary_copied', {
      mode: isCorporateMode ? 'corporate' : intent,
      vehicle: formData.vehicleType,
    });
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  return (
    <section id="booking" className="relative bg-[#0b1220] text-slate-900 overflow-hidden">
      {/* Header Banner */}
      <div className="relative min-h-[260px] sm:min-h-[300px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={getAssetUrl('videos/hero-poster.jpg')}
            alt={
              isUrdu
                ? 'وڑائچ گڈز ٹرانسپورٹ بکنگ و کرایہ'
                : 'Warraich Goods Transport highway freight booking backdrop'
            }
            width={1280}
            height={720}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1220] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10">
          <div className="max-w-3xl">
            <p className={`text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 ${fontClass}`}>
              {isUrdu ? '5 مراحل میں بکنگ · براہِ راست واٹس ایپ' : '5-Step Quote & Booking · Direct WhatsApp'}
            </p>
            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white ${fontClass}`}>
              {isUrdu ? 'واٹس ایپ پر کوٹ اور گاڑی بکنگ' : 'Get a Quote / Book a Truck'}
            </h1>
            <p className={`mt-3 max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed ${fontClass}`}>
              {isUrdu ? RATE_AND_LABOUR_POLICY_UR : RATE_AND_LABOUR_POLICY_EN}
            </p>
          </div>
        </div>
      </div>

      {/* Main 5-Step Card */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-2 pb-12 sm:pb-16">
        <div ref={formTopRef} tabIndex={-1} className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden scroll-mt-24 outline-none">
          {/* Progress Bar + Strictly Disabled Future Steps */}
          <div className="border-b border-slate-200 bg-slate-50 px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <p className={`text-xs font-bold text-slate-900 ${fontClass}`}>
                  {isUrdu ? `مرحلہ ${step + 1} از ${steps.length}` : `Step ${step + 1} of ${steps.length}`}
                  <span className="text-slate-500 font-semibold"> · {steps[step]?.label}</span>
                </p>
                <p className={`text-[11px] text-slate-500 mt-0.5 ${fontClass}`}>
                  {isUrdu
                    ? 'پچھلے مراحل پر کلک کر کے تبدیلی کی جا سکتی ہے'
                    : 'Click completed steps to edit anytime'}
                </p>
              </div>
              <div className="text-sm font-black font-mono tabular-nums text-amber-700">
                {progress}%
              </div>
            </div>

            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {steps.map((s, i) => {
                const done = i < step;
                const active = i === step;
                const isFuture = i > step;
                return (
                  <button
                    key={s.key}
                    type="button"
                    disabled={isFuture}
                    onClick={() => {
                      if (done) {
                        setStep(i);
                        setFormErrors({});
                      }
                    }}
                    aria-current={active ? 'step' : undefined}
                    aria-disabled={isFuture}
                    className={`flex items-center gap-1.5 min-w-0 min-h-[44px] text-start transition-opacity ${
                      done
                        ? 'cursor-pointer hover:opacity-80'
                        : isFuture
                          ? 'opacity-45 cursor-not-allowed'
                          : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold border ${
                        done
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : active
                            ? 'bg-amber-500 border-amber-500 text-slate-950'
                            : 'bg-slate-100 border-slate-300 text-slate-400'
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </span>
                    <span
                      className={`hidden sm:block text-xs font-semibold truncate ${
                        active ? 'text-slate-950' : done ? 'text-emerald-700' : 'text-slate-400'
                      } ${fontClass}`}
                    >
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-8 p-5 sm:p-7">
              {hasPreselection && (
                <div
                  data-testid="booking-selected-chip"
                  className={`mb-4 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 ${fontClass}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>
                    {isUrdu ? 'منتخب: ' : 'Selected: '}
                    {originLabel} {isUrdu ? '←' : '→'} {destinationLabel} · {vehicleName} · {goodsLabel}
                    {formData.isBackhaul ? (isUrdu ? ' · واپسی لوڈ' : ' · Backhaul') : ''}
                  </span>
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  goNext();
                }}
                noValidate
              >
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

                {/* STEP 1: INTENT */}
                {stepKey === 'intent' && (
                  <div className="space-y-5">
                    <div>
                      <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                        {isUrdu ? 'آپ کو کیا سروس درکار ہے؟' : 'What do you need?'}
                      </h2>
                      <p className={`mt-1 text-sm text-slate-600 ${fontClass}`}>
                        {isUrdu ? 'ایک آپشن منتخب کریں۔' : 'Choose one option to continue.'}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(
                        [
                          {
                            id: 'quote',
                            icon: Calculator,
                            titleEn: 'Get a Quote',
                            titleUr: 'واٹس ایپ کوٹ',
                            descEn: 'Share load details for confirmed rate',
                            descUr: 'لوڈ بتا کر کنفرم ریٹ معلوم کریں',
                          },
                          {
                            id: 'booking',
                            icon: Truck,
                            titleEn: 'Book a Truck',
                            titleUr: 'گاڑی بک کریں',
                            descEn: 'Reserve a dedicated full vehicle',
                            descUr: 'مخصوص مکمل گاڑی ریزرو کریں',
                          },
                          {
                            id: 'message',
                            icon: FileText,
                            titleEn: 'Write to Us',
                            titleUr: 'پیغام / رابطہ',
                            descEn: 'Ask about routes or contracts',
                            descUr: 'روٹس یا کنٹریکٹ سے متعلق سوال',
                          },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        const active = intent === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setIntent(opt.id);
                              setFormErrors({});
                            }}
                            className={`text-start rounded-xl border p-4 transition-all cursor-pointer min-h-[112px] ${
                              active
                                ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-300'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2.5 ${
                                active ? 'bg-slate-950 text-amber-400' : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className={`font-bold text-slate-950 text-sm ${fontClass}`}>
                              {isUrdu ? opt.titleUr : opt.titleEn}
                            </div>
                            <div className={`mt-1 text-xs text-slate-600 ${fontClass}`}>
                              {isUrdu ? opt.descUr : opt.descEn}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {formErrors.intent && (
                      <p role="alert" className="text-xs text-red-700 font-semibold">
                        {formErrors.intent}
                      </p>
                    )}
                    {/* Backhaul / Return Load Toggle */}
                    {intent !== '' && intent !== 'message' && (
                      <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 cursor-pointer hover:border-amber-400 transition-colors">
                        <input
                          type="checkbox"
                          name="isBackhaul"
                          checked={Boolean(formData.isBackhaul)}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 accent-amber-600 rounded"
                        />
                        <div>
                          <span className={`inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 ${fontClass}`}>
                            <RotateCcw className="w-4 h-4 text-amber-700" />
                            {isUrdu
                              ? 'یہ واپسی لوڈ (Backhaul) ہے — پاکستان کے کسی شہر سے سمندری، ڈجکوٹ، گوجرہ، تاندلیانوالہ یا قریبی شہر کی طرف'
                              : 'This is a Backhaul / Return Load (anywhere in Pakistan to Samundri, Dijkot, Gojra, Tandlianwala or nearby)'}
                          </span>
                          <span className={`block text-xs text-slate-600 mt-0.5 ${fontClass}`}>
                            {isUrdu
                              ? 'واپسی گاڑی کی دستیابی اور کرایہ لوڈ تفصیلات کے بعد کنفرم کیا جاتا ہے۔'
                              : 'Tick this if you are shipping return cargo toward Samundri, Dijkot, Gojra, Tandlianwala or a nearby city. The rate is confirmed after load details.'}
                          </span>
                        </div>
                      </label>
                    )}
                    {formErrors.backhaul && (
                      <p id="booking-backhaul-error" role="alert" className="text-xs text-red-700 font-semibold">
                        {formErrors.backhaul}
                      </p>
                    )}
                  </div>
                )}

                {/* STEP 2: ROUTE + EXACT PICKUP & DROP ADDRESSES */}
                {stepKey === 'route' && (
                  <div className="space-y-4">
                    <div>
                      <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                        {isUrdu ? 'روٹ اور لوڈنگ/ڈراپ پتے' : 'Route & Pickup / Drop Addresses'}
                      </h2>
                      <p className={`mt-1 text-sm text-slate-600 ${fontClass}`}>
                        {isUrdu
                          ? 'شہر منتخب کریں؛ درست پتہ کوٹ کے مرحلے پر اختیاری ہے اور واٹس ایپ پر کنفرم کیا جاتا ہے۔'
                          : 'Choose both cities. Exact addresses are optional at the quote stage and confirmed on WhatsApp.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {quickRoutes.map((r, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setFormData((p) => ({
                              ...p,
                              originCityId: r.originId,
                              destinationCityId: r.destinationId,
                              isBackhaul: Boolean((r as { backhaul?: boolean }).backhaul),
                            }));
                            setFormErrors((p) => ({ ...p, route: undefined }));
                          }}
                          className={`min-h-[44px] text-xs bg-white hover:bg-amber-50 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-amber-300 font-semibold cursor-pointer ${fontClass}`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-origin-city"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <MapPin className="w-4 h-4 text-sky-700" />
                          <span>{isUrdu ? 'روانگی کا شہر' : 'From City'}</span>
                        </label>
                        <select
                          id="booking-origin-city"
                          name="originCityId"
                          value={formData.originCityId}
                          aria-invalid={Boolean(formErrors.route || formErrors.otherOriginCity)}
                          aria-describedby={formErrors.route ? 'booking-route-error' : undefined}
                          onChange={handleChange}
                          className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px] ${
                            formErrors.route ? 'border-red-500' : 'border-slate-300'
                          }`}
                        >
                          <option value="">{isUrdu ? 'روانگی کا شہر منتخب کریں' : 'Select From City'}</option>
                          {originCities.map((city) => (
                            <option key={city.id} value={city.id}>
                              {isUrdu ? city.urdu : city.en}
                            </option>
                          ))}
                          <option value={OTHER_CITY_ID}>
                            {isUrdu ? 'دیگر شہر' : 'Other city'}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-destination-city"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <MapPin className="w-4 h-4 text-emerald-700" />
                          <span>{isUrdu ? 'منزل کا شہر' : 'To City'}</span>
                        </label>
                        <select
                          id="booking-destination-city"
                          name="destinationCityId"
                          value={formData.destinationCityId}
                          aria-invalid={Boolean(formErrors.route || formErrors.backhaul)}
                          aria-describedby={
                            formErrors.route
                              ? 'booking-route-error'
                              : formErrors.backhaul
                                ? 'booking-backhaul-route-error'
                                : undefined
                          }
                          onChange={handleChange}
                          className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px] ${
                            formErrors.route ? 'border-red-500' : 'border-slate-300'
                          }`}
                        >
                          <option value="">{isUrdu ? 'منزل کا شہر منتخب کریں' : 'Select To City'}</option>
                          {PAKISTAN_CITIES.map((city) => (
                            <option key={city.id} value={city.id}>
                              {isUrdu ? city.urdu : city.en}
                            </option>
                          ))}
                          <option value={OTHER_CITY_ID}>
                            {isUrdu ? 'دیگر شہر' : 'Other city'}
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="min-h-[18px]" role="alert">
                      {formErrors.route && (
                        <p id="booking-route-error" className="text-xs text-red-700 font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{formErrors.route}</span>
                        </p>
                      )}
                    </div>

                    {(formData.originCityId === OTHER_CITY_ID ||
                      formData.destinationCityId === OTHER_CITY_ID) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {formData.originCityId === OTHER_CITY_ID && (
                          <div>
                            <label htmlFor="booking-other-origin-city" className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}>
                              {isUrdu ? 'روانگی کا شہر (نام لکھیں)' : 'From City (write name)'} <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="booking-other-origin-city"
                              type="text"
                              name="otherOriginCity"
                              value={formData.otherOriginCity}
                              onChange={handleChange}
                              aria-invalid={Boolean(formErrors.otherOriginCity)}
                              aria-describedby={formErrors.otherOriginCity ? 'booking-other-origin-error' : undefined}
                              className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px] ${formErrors.otherOriginCity ? 'border-red-500' : 'border-slate-300'}`}
                            />
                            {formErrors.otherOriginCity && (
                              <p id="booking-other-origin-error" role="alert" className="mt-1 text-xs text-red-700 font-semibold">{formErrors.otherOriginCity}</p>
                            )}
                          </div>
                        )}
                        {formData.destinationCityId === OTHER_CITY_ID && (
                          <div>
                            <label htmlFor="booking-other-destination-city" className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}>
                              {isUrdu ? 'منزل کا شہر (نام لکھیں)' : 'To City (write name)'} <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="booking-other-destination-city"
                              type="text"
                              name="otherDestinationCity"
                              value={formData.otherDestinationCity}
                              onChange={handleChange}
                              aria-invalid={Boolean(formErrors.otherDestinationCity)}
                              aria-describedby={formErrors.otherDestinationCity ? 'booking-other-destination-error' : undefined}
                              className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px] ${formErrors.otherDestinationCity ? 'border-red-500' : 'border-slate-300'}`}
                            />
                            {formErrors.otherDestinationCity && (
                              <p id="booking-other-destination-error" role="alert" className="mt-1 text-xs text-red-700 font-semibold">{formErrors.otherDestinationCity}</p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    {formErrors.backhaul && stepKey === 'route' && (
                      <p id="booking-backhaul-route-error" role="alert" className="text-xs text-red-700 font-semibold">{formErrors.backhaul}</p>
                    )}

                    {intent !== 'message' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="booking-pickup-address"
                            className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                          >
                            {isUrdu ? 'لوڈنگ علاقہ / پتہ (کوٹ مرحلے پر اختیاری)' : 'Pickup Area / Address (optional at quote stage)'}
                          </label>
                          <input
                            id="booking-pickup-address"
                            type="text"
                            name="pickupAddress"
                            value={formData.pickupAddress || ''}
                            onChange={handleChange}
                            placeholder={
                              isUrdu
                                ? 'مثلاً اشرف آباد، 466 چوک یا فیکٹری گیٹ'
                                : 'e.g. Ashrafabad near 466 Chowk / Mill Gate'
                            }
                            className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px] ${
                              formErrors.pickupAddress ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          <div className="min-h-[18px] mt-1" role="alert">
                            {formErrors.pickupAddress && (
                              <p className="text-xs text-red-700 font-semibold">
                                {formErrors.pickupAddress}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="booking-drop-address"
                            className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                          >
                            {isUrdu ? 'اتارنے کا علاقہ / پتہ (کوٹ مرحلے پر اختیاری)' : 'Drop Area / Address (optional at quote stage)'}
                          </label>
                          <input
                            id="booking-drop-address"
                            type="text"
                            name="dropAddress"
                            value={formData.dropAddress || ''}
                            onChange={handleChange}
                            placeholder={
                              isUrdu
                                ? 'مثلاً گلبرگ، گودام یا گھر نمبر'
                                : 'e.g. Gulberg III / Warehouse / House No.'
                            }
                            className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px] ${
                              formErrors.dropAddress ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          <div className="min-h-[18px] mt-1" role="alert">
                            {formErrors.dropAddress && (
                              <p className="text-xs text-red-700 font-semibold">
                                {formErrors.dropAddress}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <RouteTruckTrack
                        fromLabel={originLabel}
                        toLabel={destinationLabel}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3: LOAD DETAILS (9 VEHICLES + REQUIRED CARGO/WEIGHT + EXTRAS) */}
                {stepKey === 'load' && (
                  <div className="space-y-5">
                    <div>
                      <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                        {isUrdu ? 'گاڑی اور لوڈ کی تفصیل' : 'Vehicle & Load Details'}
                      </h2>
                      <p className={`mt-1 text-sm text-slate-600 ${fontClass}`}>
                        {isUrdu
                          ? 'ہماری 9 گاڑیوں میں سے انتخاب کریں اور سامان کی مقدار درج کریں۔'
                          : 'Pick from our 9 vehicles and fill in cargo type and weight/quantity.'}
                      </p>
                    </div>

                    <div>
                      <label
                        className={`mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                      >
                        <Truck className="w-4 h-4 text-amber-700" />
                        <span>{isUrdu ? 'گاڑی منتخب کریں (9 ماڈلز)' : 'Select Vehicle (9 Models)'}</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                        {FLEET_DATA.map((v) => {
                          const active = formData.vehicleType === v.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() =>
                                setFormData((p) => ({ ...p, vehicleType: v.id }))
                              }
                              className={`rounded-xl border p-3 text-start transition-all cursor-pointer min-h-[72px] ${
                                active
                                  ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-300'
                                  : 'border-slate-200 bg-white hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                <span className={active ? 'text-amber-800' : 'text-slate-500'}>
                                  {isUrdu ? v.categoryLabelUr : v.categoryLabelEn}
                                </span>
                                <span className="font-mono tabular-nums text-slate-700">
                                  {isUrdu ? v.sizeBadgeUr : v.sizeBadgeEn}
                                </span>
                              </div>
                              <div className={`mt-1 text-xs font-black text-slate-950 ${fontClass}`}>
                                {isUrdu ? v.nameUrdu : v.nameEnglish}
                              </div>
                              {v.availability === 'on-requirement' && (
                                <span className="block text-[10px] font-semibold text-slate-500 mt-0.5">
                                  {isUrdu ? 'ضرورت پر دستیاب' : 'Available on requirement'}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {formErrors.vehicle && (
                      <p role="alert" className="text-xs text-red-700 font-semibold">
                        {formErrors.vehicle}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-goods-type"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <Package className="w-4 h-4 text-amber-700" />
                          <span>{isUrdu ? 'سامان کی قسم' : 'Cargo Type'}</span>
                          <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="booking-goods-type"
                          name="goodsTypeId"
                          value={formData.goodsTypeId}
                          aria-invalid={Boolean(formErrors.goodsType)}
                          aria-describedby={formErrors.goodsType ? 'booking-goods-error' : undefined}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px]"
                        >
                          <option value="">{isUrdu ? 'سامان کی قسم منتخب کریں' : 'Select Cargo Type'}</option>
                          {GOODS_TYPES.map((g) => (
                            <option key={g.id} value={g.id}>
                              {isUrdu ? g.urdu : g.en}
                            </option>
                          ))}
                        </select>
                        <div className="min-h-[18px] mt-1">
                          {formErrors.goodsType && (
                            <p id="booking-goods-error" role="alert" className="text-xs text-red-700 font-semibold">{formErrors.goodsType}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-loading-date"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <Calendar className="w-4 h-4 text-sky-700" />
                          <span>{isUrdu ? 'لوڈنگ تاریخ' : 'Loading Date'}</span>
                          <span className="text-red-600">*</span>
                        </label>
                        <div className="relative flex items-center">
                          <input
                            id="booking-loading-date"
                            type="text"
                            inputMode="numeric"
                            name="loadingDateDisplay"
                            dir="ltr"
                            maxLength={10}
                            placeholder="DD/MM/YYYY"
                            autoComplete="off"
                            value={displayDate}
                            onChange={handleDisplayDateChange}
                            onBlur={() => {
                              if (!displayDate || displayDate.length < 10) {
                                setFormErrors((prev) => ({
                                  ...prev,
                                  loadingDate: isUrdu
                                    ? 'تاریخ DD/MM/YYYY فارمیٹ میں درج کریں۔'
                                    : 'Please enter the date in DD/MM/YYYY format.',
                                }));
                              }
                            }}
                            aria-describedby="booking-loading-date-hint"
                            className={`w-full bg-slate-50 border rounded-xl pl-3.5 pr-12 py-3 text-slate-900 font-mono text-sm min-h-[48px] text-left focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                              formErrors.loadingDate ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={openNativeDatePicker}
                            aria-label={isUrdu ? 'کیلنڈر سے تاریخ منتخب کریں' : 'Open calendar date picker'}
                            title={isUrdu ? 'کیلنڈر کھولیں' : 'Choose date'}
                            className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-lg text-sky-700 hover:bg-sky-50 transition-colors cursor-pointer"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                          <input
                            ref={nativeDateRef}
                            type="date"
                            tabIndex={-1}
                            aria-hidden="true"
                            min={todayDate || undefined}
                            value={formData.loadingDate}
                            onChange={handleNativeDateChange}
                            className="sr-only pointer-events-none"
                          />
                        </div>
                        <div className="min-h-[18px] mt-1">
                          {formErrors.loadingDate ? (
                            <p className="text-xs text-red-700 font-semibold">{formErrors.loadingDate}</p>
                          ) : (
                            <p id="booking-loading-date-hint" className="text-[11px] text-slate-500 font-mono">
                              {isUrdu ? `فارمیٹ: DD/MM/YYYY (منتخب: ${formattedDate})` : `DD/MM/YYYY format (e.g. ${formattedDate})`}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="booking-preferred-time" className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}>
                        {isUrdu ? 'ترجیحی وقت (اختیاری)' : 'Preferred Time (optional)'}
                      </label>
                      <select
                        id="booking-preferred-time"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px]"
                      >
                        <option value="">{isUrdu ? 'کوئی ترجیح نہیں' : 'No preference'}</option>
                        <option value="morning">{isUrdu ? 'صبح' : 'Morning'}</option>
                        <option value="afternoon">{isUrdu ? 'دوپہر' : 'Afternoon'}</option>
                        <option value="evening">{isUrdu ? 'شام' : 'Evening'}</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-weight"
                          className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          {isUrdu ? 'وزن / مقدار' : 'Approximate Weight / Quantity'}{' '}
                          <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="booking-weight"
                          aria-invalid={Boolean(formErrors.weight)}
                          type="text"
                          name="weight"
                          value={formData.weight}
                          onChange={handleChange}
                          placeholder={
                            isUrdu
                              ? 'مثلاً 10 ٹن / 80 بوریاں / 3 کمروں کا سامان'
                              : 'e.g. 10 tons / 80 sacks / 3 rooms'
                          }
                          className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px] ${
                            formErrors.weight ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        <div className="min-h-[18px] mt-1" role="alert">
                          {formErrors.weight && (
                            <p className="text-xs text-red-700 font-semibold">{formErrors.weight}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-dimensions"
                          className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          {isUrdu ? 'سامان کی پیمائش (اختیاری)' : 'Goods Dimensions (optional)'}
                        </label>
                        <input
                          id="booking-dimensions"
                          type="text"
                          name="goodsDimensions"
                          value={formData.goodsDimensions || ''}
                          onChange={handleChange}
                          placeholder={
                            isUrdu ? 'مثلاً 12 × 6 فٹ مشین یا کارٹن سائز' : 'e.g. 12 × 6 ft machine or box size'
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px]"
                        />
                      </div>
                    </div>

                    {/* Shifting floor/access + Labour crew checkbox */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label
                          htmlFor="booking-floor"
                          className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          {isShiftingLoad
                            ? isUrdu
                              ? 'فلور / سیڑھی یا لفٹ تک رسائی'
                              : 'Floor / Stairs / Street Access (Shifting)'
                            : isUrdu
                              ? 'فلور / لوڈنگ رسائی (اختیاری)'
                              : 'Floor / Gate Access (optional)'}
                        </label>
                        <input
                          id="booking-floor"
                          type="text"
                          name="shiftingFloorAccess"
                          value={formData.shiftingFloorAccess || ''}
                          onChange={handleChange}
                          placeholder={
                            isUrdu
                              ? 'مثلاً گراؤنڈ فلور، دوسری منزل، تنگ گلی'
                              : 'e.g. Ground floor, 2nd floor, narrow lane'
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px]"
                        />
                      </div>

                      <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer hover:border-amber-400 self-end min-h-[48px]">
                        <input
                          type="checkbox"
                          name="labourNeeded"
                          checked={Boolean(formData.labourNeeded)}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 accent-amber-600 rounded"
                        />
                        <div>
                          <span className={`block text-xs sm:text-sm font-bold text-slate-900 ${fontClass}`}>
                            {isUrdu ? 'لوڈنگ/ان لوڈنگ لیبر چاہیے' : 'Loading / Unloading Crew Needed'}
                          </span>
                          <span className={`block text-[11px] text-slate-600 ${fontClass}`}>
                            {isUrdu ? 'درخواست پر علیحدہ بتایا جاتا ہے' : 'Arranged on request & quoted separately'}
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>
                )}

                {/* MESSAGE STEP */}
                {stepKey === 'message' && (
                  <div className="space-y-4">
                    <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                      {isUrdu ? 'اپنا پیغام لکھیں' : 'Write Your Message'}
                    </h2>
                    <label htmlFor="booking-message" className={`block text-sm font-semibold text-slate-800 ${fontClass}`}>
                      {isUrdu ? 'پیغام' : 'Message'} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="booking-message"
                      aria-invalid={Boolean(formErrors.message)}
                      aria-describedby={formErrors.message ? 'booking-message-error' : undefined}
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleChange}
                      rows={5}
                      placeholder={
                        isUrdu
                          ? 'اپنا سوال یا روٹ تفصیل لکھیں...'
                          : 'Write your question or route details...'
                      }
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 text-sm ${
                        formErrors.message ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    <div className="min-h-[18px]" role="alert">
                      {formErrors.message && (
                        <p id="booking-message-error" role="alert" className="text-xs text-red-700 font-semibold">{formErrors.message}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 4: CONTACT */}
                {stepKey === 'contact' && (
                  <div className="space-y-5">
                    <div>
                      <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                        {isUrdu ? 'رابطہ کی تفصیل' : 'Contact Details'}
                      </h2>
                      <p className={`mt-1 text-sm text-slate-600 ${fontClass}`}>
                        {isUrdu ? RESPONSE_TIME_UR : RESPONSE_TIME_EN}
                      </p>
                    </div>

                    {intent !== 'message' && (
                      <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setIsCorporateMode(false)}
                          className={`flex-1 min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-bold cursor-pointer ${
                            !isCorporateMode
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600'
                          } ${fontClass}`}
                        >
                          {isUrdu ? 'ذاتی / سنگل بکنگ' : 'Personal / Single'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsCorporateMode(true)}
                          className={`flex-1 min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                            isCorporateMode
                              ? 'bg-slate-950 text-white shadow-xs'
                              : 'text-slate-600'
                          } ${fontClass}`}
                        >
                          <Building2 className="w-4 h-4" />
                          <span>{isUrdu ? 'کارپوریٹ / فیکٹری' : 'Business / Corporate'}</span>
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-customer-name"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <User className="w-4 h-4 text-slate-500" />
                          <span>{isUrdu ? 'نام' : 'Your Name'}</span>
                          <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="booking-customer-name"
                          aria-invalid={Boolean(formErrors.customerName)}
                          type="text"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder={isUrdu ? 'اپنا نام درج کریں' : 'Full name'}
                          className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm min-h-[48px] ${
                            formErrors.customerName ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        <div className="min-h-[18px] mt-1" role="alert">
                          {formErrors.customerName && (
                            <p className="text-xs text-red-700 font-semibold">{formErrors.customerName}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-customer-phone"
                          className={`mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          <Phone className="w-4 h-4 text-slate-500" />
                          <span>{isUrdu ? 'فون / واٹس ایپ' : 'Phone / WhatsApp'}</span>
                          <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="booking-customer-phone"
                          aria-invalid={Boolean(formErrors.customerPhone)}
                          type="tel"
                          name="customerPhone"
                          value={formData.customerPhone}
                          onChange={handleChange}
                          placeholder="0300-1234567"
                          className={`w-full bg-slate-50 border rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm font-mono min-h-[48px] ${
                            formErrors.customerPhone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        <div className="min-h-[18px] mt-1" role="alert">
                          {formErrors.customerPhone && (
                            <p className="text-xs text-red-700 font-semibold">{formErrors.customerPhone}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {isCorporateMode && intent !== 'message' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                        <div>
                          <label
                            htmlFor="booking-company-name"
                            className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                          >
                            {isUrdu ? 'کمپنی / مل کا نام' : 'Company / Mill Name'}{' '}
                            <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="booking-company-name"
                          aria-invalid={Boolean(formErrors.companyName)}
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder={isUrdu ? 'مثلاً الفلاح ٹیکسٹائل' : 'e.g. Al-Falah Textile'}
                            className={`w-full bg-white border rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px] ${
                              formErrors.companyName ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          <div className="min-h-[18px] mt-1" role="alert">
                            {formErrors.companyName && (
                              <p className="text-xs text-red-700 font-semibold">{formErrors.companyName}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="booking-monthly-trips"
                            className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                          >
                            {isUrdu ? 'ماہانہ تخمینہ' : 'Monthly Volume'}
                          </label>
                          <select
                            id="booking-monthly-trips"
                            name="monthlyTrips"
                            value={formData.monthlyTrips}
                            onChange={handleChange}
                            className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 text-sm min-h-[48px]"
                          >
                            <option value="5-10 Trucks / Month">5 - 10 Trucks / Month</option>
                            <option value="11-25 Trucks / Month">11 - 25 Trucks / Month</option>
                            <option value="26-50+ Trucks / Month">26 - 50+ Trucks / Month</option>
                            <option value="Daily Dedicated Fleet">Daily Dedicated Fleet</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {intent !== 'message' && (
                      <div>
                        <label
                          htmlFor="booking-special-instructions"
                          className={`mb-1.5 block text-sm font-semibold text-slate-800 ${fontClass}`}
                        >
                          {isUrdu ? 'اضافی ہدایات (اختیاری)' : 'Extra Notes (optional)'}
                        </label>
                        <textarea
                          id="booking-special-instructions"
                          name="specialInstructions"
                          value={formData.specialInstructions}
                          onChange={handleChange}
                          rows={3}
                          placeholder={
                            isUrdu
                              ? 'مثلاً ترپال کور یا مخصوص وقت...'
                              : 'e.g. waterproof tarpaulin or preferred gate timing...'
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-slate-900 placeholder:text-slate-400 text-sm"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 5: REVIEW & SEND ON WHATSAPP */}
                {stepKey === 'review' && (
                  <div className="space-y-5">
                    <div>
                      <h2 className={`text-xl sm:text-2xl font-black text-slate-950 ${fontClass}`}>
                        {isUrdu ? 'تفصیلات چیک کریں اور بھیجیں' : 'Review & Send on WhatsApp'}
                      </h2>
                      <p className={`mt-1 text-sm text-slate-600 ${fontClass}`}>
                        {isUrdu ? RATE_AND_LABOUR_POLICY_UR : RATE_AND_LABOUR_POLICY_EN}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3 text-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500">
                            {isUrdu ? 'روٹ' : 'Route'}
                          </div>
                          <div className={`font-bold text-slate-950 ${fontClass}`}>
                            {originLabel} {isUrdu ? '←' : '→'} {destinationLabel}
                          </div>
                        </div>
                        {intent !== 'message' && (
                          <div>
                            <div className="text-[11px] font-semibold text-slate-500">
                              {isUrdu ? 'گاڑی' : 'Vehicle'}
                            </div>
                            <div className={`font-bold text-slate-950 ${fontClass}`}>
                              {vehicleName}{' '}
                              <span className="text-slate-600 font-mono text-xs">({vehicleSize})</span>
                            </div>
                          </div>
                        )}
                        {intent !== 'message' && (
                          <>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'لوڈنگ پتہ' : 'Pickup Address'}
                              </div>
                              <div className={`font-semibold text-slate-900 ${fontClass}`}>
                                {formData.pickupAddress || '—'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'ڈراپ پتہ' : 'Drop Address'}
                              </div>
                              <div className={`font-semibold text-slate-900 ${fontClass}`}>
                                {formData.dropAddress || '—'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'سامان و مقدار' : 'Cargo & Weight'}
                              </div>
                              <div className={`font-semibold text-slate-900 ${fontClass}`}>
                                {goodsLabel} · {formData.weight}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'لوڈنگ تاریخ' : 'Loading Date'}
                              </div>
                              <div className="font-bold font-mono text-slate-900 tabular-nums">
                                {formattedDate}
                              </div>
                            </div>
                            {preferredTimeLabel && (
                              <div>
                                <div className="text-[11px] font-semibold text-slate-500">
                                  {isUrdu ? 'ترجیحی وقت' : 'Preferred Time'}
                                </div>
                                <div className={`font-bold text-slate-900 ${fontClass}`}>{preferredTimeLabel}</div>
                              </div>
                            )}
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'لیبر' : 'Loading/Unloading Crew'}
                              </div>
                              <div className={`font-semibold text-slate-900 ${fontClass}`}>
                                {formData.labourNeeded
                                  ? isUrdu
                                    ? 'جی ہاں (علیحدہ چارجز)'
                                    : 'Yes (quoted separately)'
                                  : isUrdu
                                    ? 'نہیں'
                                    : 'No'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500">
                                {isUrdu ? 'واپسی لوڈ (بیک ہال)' : 'Backhaul / Return Load'}
                              </div>
                              <div className={`font-semibold text-slate-900 ${fontClass}`}>
                                {formData.isBackhaul ? (isUrdu ? 'جی ہاں' : 'Yes') : isUrdu ? 'نہیں' : 'No'}
                              </div>
                            </div>
                          </>
                        )}
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500">
                            {isUrdu ? 'نام' : 'Name'}
                          </div>
                          <div className={`font-bold text-slate-950 ${fontClass}`}>
                            {formData.customerName || '—'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500">
                            {isUrdu ? 'فون' : 'Phone'}
                          </div>
                          <div className="font-bold font-mono text-slate-950">
                            {formData.customerPhone || '—'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('booking_whatsapp_send', {
                            intent,
                            corporate: isCorporateMode,
                            vehicle: formData.vehicleType,
                          })
                        }
                        className={`min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 text-sm transition-colors ${fontClass}`}
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>{isUrdu ? 'واٹس ایپ پر بھیجیں' : 'Send on WhatsApp'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className={`min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-bold px-5 py-3 text-sm cursor-pointer ${fontClass}`}
                      >
                        {copiedSummary ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        <span>
                          {copiedSummary
                            ? isUrdu
                              ? 'کاپی ہو گیا'
                              : 'Copied'
                            : isUrdu
                              ? 'خلاصہ کاپی کریں'
                              : 'Copy Summary'}
                        </span>
                      </button>
                    </div>

                    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 ${fontClass}`}>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        {isUrdu ? 'کوئی اسپیم نہیں' : 'No spam'}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-600" />
                        {isUrdu ? COMPANY_INFO.officeHoursUrdu : COMPANY_INFO.officeHoursEnglish}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-slate-500" />
                        {isUrdu ? 'معلومات صرف کوٹ کے لیے' : 'Used only for your quote'}
                      </span>
                    </div>
                  </div>
                )}

                {formErrors.form && (
                  <p role="alert" className="mt-4 text-sm text-red-700 font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>{formErrors.form}</span>
                  </p>
                )}

                {/* Navigation Footer */}
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={step === 0}
                    className={`min-h-[48px] inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
                      step === 0
                        ? 'text-slate-300 cursor-not-allowed'
                        : 'text-slate-700 hover:bg-slate-100 cursor-pointer'
                    } ${fontClass}`}
                  >
                    <ArrowLeft className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                    <span>{isUrdu ? 'واپس' : 'Back'}</span>
                  </button>

                  {stepKey !== 'review' ? (
                    <button
                      type="submit"
                      className={`min-h-[48px] inline-flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white px-6 py-2.5 text-sm font-bold cursor-pointer ${fontClass}`}
                    >
                      <span>{isUrdu ? 'اگلا مرحلہ' : 'Next Step'}</span>
                      <ArrowRight
                        className={`w-4 h-4 text-amber-400 ${isUrdu ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ) : (
                    <div />
                  )}
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-s border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <p className={`text-xs font-bold uppercase tracking-wider text-amber-700 ${fontClass}`}>
                  {isUrdu ? 'فوری رابطہ' : 'Direct Dispatch'}
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  className="min-h-[52px] flex items-center gap-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-950 text-amber-400 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className={`text-xs text-slate-500 ${fontClass}`}>
                      {isUrdu ? 'کال کریں' : 'Call'}
                    </div>
                    <div className="font-mono font-bold text-slate-950 text-sm">
                      {COMPANY_INFO.phone1}
                    </div>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] flex items-center gap-3 rounded-lg border border-slate-200 p-3 hover:bg-emerald-50/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className={`text-xs text-slate-500 ${fontClass}`}>
                      {isUrdu ? 'واٹس ایپ (24/7 پیغام)' : 'WhatsApp (24/7 inquiries)'}
                    </div>
                    <div className="font-mono font-bold text-slate-950 text-sm">
                      {COMPANY_INFO.phone1}
                    </div>
                  </div>
                </a>
                <p className={`text-[11px] text-slate-600 leading-relaxed pt-1 ${fontClass}`}>
                  {isUrdu ? COMPANY_INFO.officeHoursUrdu : COMPANY_INFO.officeHoursEnglish}
                </p>
              </div>

              <div className="rounded-xl bg-slate-950 text-white p-5 space-y-2.5 text-xs">
                <div className={`text-sm font-bold text-white ${fontClass}`}>
                  {isUrdu ? 'وڑائچ گڈز ٹرانسپورٹ کمپنی' : 'Warraich Goods Transport'}
                </div>
                <div className="flex items-start gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className={fontClass}>
                    {isUrdu
                      ? 'صرف مخصوص مکمل گاڑی — پارسل مکسنگ نہیں'
                      : 'Dedicated full vehicle only — no cargo mixing'}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className={fontClass}>
                    {isUrdu
                      ? 'تحریری بلٹی اور کمپیوٹرائزڈ کانٹا پرچی'
                      : 'Written bilty & computerized weighbridge slip'}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className={fontClass}>
                    {isUrdu ? RATE_AND_LABOUR_POLICY_UR : RATE_AND_LABOUR_POLICY_EN}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
