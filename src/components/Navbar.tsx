import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Truck,
  ExternalLink,
  Globe,
  Menu,
  X,
  Phone,
  Calculator,
  MessageCircle,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { MOTION_CONFIG } from '../config/motionConfig';
import { preloadRouteForLocation } from '../routes';
import { buildQuoteWhatsAppText } from '../utils/whatsapp';

interface NavbarProps {
  onOpenBookingModal?: () => void;
  isMenuOpen?: boolean;
  onToggleMenu?: () => void;
  onCloseMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isMenuOpen: externalIsOpen,
  onToggleMenu,
  onCloseMenu,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [underline, setUnderline] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });
  const navRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const isUrdu = language === 'ur';

  const dismissKeyboard = () => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && typeof active.blur === 'function') {
      active.blur();
    }
  };

  const isMenuVisible = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const handleToggle = () => {
    dismissKeyboard();
    if (onToggleMenu) {
      onToggleMenu();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };
  const handleClose = () => {
    dismissKeyboard();
    if (onCloseMenu) onCloseMenu();
    setInternalIsOpen(false);
  };

  const handleLanguageSwitch = (closeDrawer = false) => {
    toggleLanguage();
    if (closeDrawer) {
      handleClose();
    }
  };

  useEffect(() => {
    if (!isMenuVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuVisible]);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (progressBarRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const updateUnderline = () => {
      const navEl = navRef.current;
      if (!navEl) return;
      const activeEl = navEl.querySelector<HTMLElement>('[data-nav-active="true"]');
      if (activeEl) {
        setUnderline({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          visible: true,
        });
      } else {
        setUnderline((prev) => ({ ...prev, visible: false }));
      }
    };
    updateUnderline();
    window.addEventListener('resize', updateUnderline, { passive: true });
    return () => window.removeEventListener('resize', updateUnderline);
  }, [location.pathname, language]);

  const navLinks = isUrdu
    ? [
        { label: 'مرکزی صفحہ', to: '/' },
        { label: 'فلیٹ', to: '/fleet/' },
        { label: 'سروسز', to: '/services/' },
        { label: 'سروس ایریاز', to: '/service-areas/' },
        { label: 'بکنگ', to: '/booking/' },
        { label: 'سوالات', to: '/faq/' },
        { label: 'تعارف', to: '/about/' },
        { label: 'رابطہ', to: '/contact/' },
      ]
    : [
        { label: 'Home', to: '/' },
        { label: 'Fleet', to: '/fleet/' },
        { label: 'Services', to: '/services/' },
        { label: 'Service Areas', to: '/service-areas/' },
        { label: 'Booking', to: '/booking/' },
        { label: 'FAQ', to: '/faq/' },
        { label: 'About', to: '/about/' },
        { label: 'Contact', to: '/contact/' },
      ];

  const mobileNavLinks = isUrdu
    ? [...navLinks, { label: 'بلٹی تصدیق', to: '/verify/' }]
    : [...navLinks, { label: 'Verify Bilty', to: '/verify/' }];

  const normalizeRoute = (p: string) => p.replace(/\/+$/, '') || '/';

  const isActive = (to: string) => {
    const current = normalizeRoute(location.pathname);
    const target = normalizeRoute(to);
    if (target === '/') return current === '/';
    return current === target || current.startsWith(`${target}/`);
  };

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 select-none border-b ${
        scrolled && MOTION_CONFIG.navbarScrollAndUnderline
          ? 'bg-white/98 backdrop-blur-xl border-slate-200 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.45)]'
          : 'bg-white/95 backdrop-blur-md border-slate-200/80 shadow-[0_4px_20px_-18px_rgba(15,23,42,0.35)]'
      }`}
    >
      {/* Slim Desktop Top Utility Bar (Office Hours · NTN · Verify Bilty) */}
      <div className="hidden lg:block bg-slate-950 text-slate-200 border-b border-slate-800/90">
        <div
          dir={isUrdu ? 'rtl' : 'ltr'}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] leading-none"
        >
          <div className={`flex items-center gap-3 min-w-0 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
            <span className="inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap tabular-nums">
              <Clock className="w-3 h-3 text-amber-400 flex-shrink-0" />
              <span>{isUrdu ? COMPANY_INFO.officeHoursUrdu : COMPANY_INFO.officeHoursEnglish}</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-300 font-mono whitespace-nowrap tabular-nums">
              NTN {COMPANY_INFO.ntn}
            </span>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className={`text-slate-400 whitespace-nowrap ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {isUrdu ? 'صرف مکمل گاڑی (FTL) · کوئی مکس پارسل نہیں' : 'Full-vehicle only · No loose parcels'}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <Link
              to="/verify/"
              onMouseEnter={() => void preloadRouteForLocation('/verify/')}
              onFocus={() => void preloadRouteForLocation('/verify/')}
              className={`inline-flex items-center gap-1.5 font-bold text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{isUrdu ? 'بلٹی تصدیق' : 'Verify Bilty'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Amber Scroll-Progress Bar */}
      {MOTION_CONFIG.scrollProgressBar && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none overflow-hidden z-50"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-[#d9a441] via-amber-400 to-sky-500"
            style={{
              transform: 'scaleX(0)',
              transformOrigin: isUrdu ? 'right center' : 'left center',
              transition: 'transform 60ms linear',
            }}
          />
        </div>
      )}

      {/* Primary Single-Row Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-2 transition-[min-height] duration-200 ${
            isUrdu
              ? 'py-2 min-h-[68px] sm:min-h-[72px]'
              : scrolled && MOTION_CONFIG.navbarScrollAndUnderline
              ? 'py-1 min-h-[54px] sm:min-h-[60px]'
              : 'py-1 min-h-[56px] sm:min-h-[62px]'
          }`}
        >
          {/* Left: Brand Logo & Two-Line Business Name */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-2.5 group flex-shrink-0 min-w-0 py-1 overflow-visible"
            aria-label="Warraich Goods Transport Company Home"
            onClick={handleClose}
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#d9a441] to-amber-500 p-0.5 shadow-sm flex-shrink-0 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-white rounded-[10px] p-0.5 flex items-center justify-center overflow-hidden">
                <img
                  src={getAssetUrl('images/logo-nav.webp')}
                  alt="Warraich Goods Transport Company Official Logo"
                  width={40}
                  height={40}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-slate-900 absolute pointer-events-none -z-10" />
              </div>
            </div>

            <div className={`min-w-0 flex flex-col justify-center overflow-visible ${isUrdu ? 'pt-1.5 pb-1 gap-0.5' : 'py-0.5'}`}>
              {isUrdu ? (
                <>
                  <span className="text-base sm:text-lg font-bold font-urdu text-slate-950 leading-[1.85] pt-0.5 overflow-visible block whitespace-nowrap">
                    وڑائچ گڈز
                  </span>
                  <span className="text-[11px] font-semibold font-urdu text-amber-700 leading-[1.65] overflow-visible block whitespace-nowrap">
                    ٹرانسپورٹ کمپنی
                  </span>
                </>
              ) : (
                <>
                  <span className="text-sm sm:text-[15px] xl:text-base font-black font-sans uppercase tracking-tight text-slate-950 leading-tight whitespace-nowrap">
                    Warraich Goods
                  </span>
                  <span className="text-[10px] xl:text-[11px] font-bold font-sans uppercase tracking-[0.12em] text-[#a16207] leading-tight mt-0.5 whitespace-nowrap">
                    Transport Company
                  </span>
                </>
              )}
            </div>
          </Link>

          {/* Center: Desktop Primary Navigation (7 concise items) */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 relative py-1"
            aria-label="Main navigation menu"
          >
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  data-nav-active={active ? 'true' : undefined}
                  onMouseEnter={() => void preloadRouteForLocation(link.to)}
                  onFocus={() => void preloadRouteForLocation(link.to)}
                  className={`px-2 xl:px-2.5 py-2 rounded-lg text-[12px] xl:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  } ${
                    active
                      ? 'text-slate-950 bg-amber-50 font-bold shadow-[inset_0_0_0_1px_rgba(217,164,65,0.28)]'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            {MOTION_CONFIG.navbarScrollAndUnderline && (
              <span
                aria-hidden="true"
                className="nav-active-underline pointer-events-none absolute bottom-0 left-0 h-[2px] w-[100px] rounded-full bg-gradient-to-r from-[#d9a441] to-amber-400"
                style={{
                  transform: `translate3d(${underline.left}px, 0, 0) scaleX(${(underline.width / 100).toFixed(4)})`,
                  opacity: underline.visible ? 1 : 0,
                }}
              />
            )}
          </nav>

          {/* Right: Urdu Toggle, Call, Get Quote + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 xl:gap-2 flex-shrink-0">
            {/* Desktop Language Switcher */}
            <button
              id="lang-toggle-btn-desktop"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 bg-white hover:bg-amber-50 text-slate-800 px-2.5 py-2 rounded-xl transition-all border border-slate-200 hover:border-amber-200 text-xs font-bold cursor-pointer shadow-xs active:scale-95 whitespace-nowrap shrink-0 min-h-[44px]"
              aria-label={`Switch language to ${isUrdu ? 'English' : 'Urdu'}`}
              title={isUrdu ? 'Switch to English' : 'اردو میں دیکھیں'}
            >
              <Globe
                className={`w-3.5 h-3.5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                  isUrdu ? 'rotate-180' : 'rotate-0'
                }`}
              />
              <span className={isUrdu ? 'font-sans font-semibold' : 'font-urdu font-bold'}>
                {isUrdu ? 'English' : 'اردو'}
              </span>
            </button>

            {/* Desktop Call Button */}
            <a
              href={`tel:${COMPANY_INFO.phoneRaw1}`}
              className="hidden lg:inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-white font-bold px-3 py-2 rounded-xl text-xs transition-all shadow-xs whitespace-nowrap shrink-0 min-h-[36px] tabular-nums"
              aria-label={`Call ${COMPANY_INFO.phone1}`}
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span className={isUrdu ? 'font-urdu' : 'font-sans'}>
                {isUrdu ? 'کال' : 'Call'}
              </span>
            </a>

            {/* Desktop Get Quote CTA */}
            <Link
              to="/booking/"
              onMouseEnter={() => void preloadRouteForLocation('/booking/')}
              className={`hidden lg:inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] btn-animated ${
                isUrdu ? 'font-urdu' : 'font-sans'
              }`}
            >
              <span>{isUrdu ? 'کوٹ لیں' : 'Get Quote'}</span>
            </Link>

            {/* Mobile / Tablet Hamburger Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={handleToggle}
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-gradient-to-br from-[#d9a441] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMenuVisible}
              title={isMenuVisible ? 'Close Menu' : 'Open Menu'}
            >
              {isMenuVisible ? (
                <X className="w-5 h-5 stroke-[2.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu & Overlay */}
      {isMenuVisible && (
        <>
          <div
            className="fixed inset-0 top-14 sm:top-16 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden animate-fadeIn"
            onClick={handleClose}
            aria-hidden="true"
          />

          <div
            className={`${
              MOTION_CONFIG.navbarScrollAndUnderline ? 'mobile-drawer-enter ' : ''
            }absolute top-full left-0 right-0 z-40 lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-4 pb-24 max-h-[calc(100dvh-140px)] overflow-y-auto overscroll-contain`}
          >
            {/* Language Toggle inside Mobile Drawer */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
              <span className={`text-xs text-slate-600 font-medium ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu ? 'زبان منتخب کریں:' : 'Select Language:'}
              </span>
              <button
                id="lang-toggle-btn-mobile"
                onClick={() => handleLanguageSwitch(true)}
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold transition cursor-pointer btn-animated min-h-[40px]"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span className={isUrdu ? 'font-sans' : 'font-urdu'}>
                  {isUrdu ? 'Switch to English' : 'اردو میں دیکھیں'}
                </span>
              </button>
            </div>

            {/* Priority Customer Actions */}
            <div className="grid grid-cols-1 gap-2 mb-4 pb-4 border-b border-slate-200">
              <Link
                to="/booking/"
                onClick={handleClose}
                className={`w-full min-h-[44px] flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm transition ${
                  isUrdu ? 'font-urdu' : 'font-sans'
                }`}
              >
                <Calculator className="w-4 h-4 flex-shrink-0" />
                <span>{isUrdu ? 'کوٹ لیں / گاڑی بک کریں' : 'Get Quote'}</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  onClick={handleClose}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{isUrdu ? 'کال کریں' : 'Call Now'}</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(buildQuoteWhatsAppText(isUrdu))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold py-2.5 rounded-xl text-xs transition ${
                    isUrdu ? 'font-urdu' : 'font-sans'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>

            {/* Navigation Links (incl. Service Areas & Verify Bilty) */}
            <div className="space-y-1 mb-4">
              {mobileNavLinks.map((link, idx) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={handleClose}
                    onTouchStart={() => void preloadRouteForLocation(link.to)}
                    style={
                      MOTION_CONFIG.navbarScrollAndUnderline
                        ? { animationDelay: `${idx * 30}ms` }
                        : undefined
                    }
                    className={`${
                      MOTION_CONFIG.navbarScrollAndUnderline ? 'mobile-item-stagger ' : ''
                    }flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isUrdu ? 'font-urdu' : 'font-sans'
                    } ${
                      active
                        ? 'text-blue-700 bg-blue-50 font-bold border border-blue-200'
                        : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Office Hours, NTN & Secondary Driver Portal */}
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <p className={`text-[11px] text-slate-600 tabular-nums text-center ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                {isUrdu
                  ? `${COMPANY_INFO.officeHoursUrdu} · NTN: ${COMPANY_INFO.ntn}`
                  : `${COMPANY_INFO.officeHoursEnglish} · NTN: ${COMPANY_INFO.ntn}`}
              </p>
              <a
                href={COMPANY_INFO.webAppUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 font-semibold py-2 rounded-lg text-center text-xs transition"
                aria-label="Open Driver Web App Portal"
              >
                <span>{isUrdu ? 'ڈرائیور ویب پورٹل' : 'Driver Web Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
};