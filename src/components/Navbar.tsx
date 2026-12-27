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
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assetPath';
import { MOTION_CONFIG } from '../config/motionConfig';
import { preloadRouteForLocation } from '../routes';

interface NavbarProps {
  onOpenBookingModal?: () => void;
  isMenuOpen?: boolean;
  onToggleMenu?: () => void;
  onCloseMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  isMenuOpen: externalIsOpen, 
  onToggleMenu, 
  onCloseMenu 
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

  // Support both controlled from App and internal fallback
  const isMenuVisible = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const handleToggle = () => {
    // Opening or closing the navigation drawer should never leave a text field focused,
    // otherwise the mobile keyboard stays open over the menu.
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

  // Lock background scroll while mobile drawer is open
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



  const navLinks = isUrdu ? [
    { label: 'مرکزی صفحہ', to: '/' },
    { label: 'ہماری گاڑیاں', to: '/fleet/' },
    { label: 'سروسز و ساکھ', to: '/services/' },
    { label: 'کرایہ و بکنگ', to: '/booking/' },
    { label: 'عام سوالات', to: '/faq/' },
    { label: 'کاروباری تعارف', to: '/about/' },
  ] : [
    { label: 'Home', to: '/' },
    { label: 'Fleet', to: '/fleet/' },
    { label: 'Services', to: '/services/' },
    { label: 'Rates & Booking', to: '/booking/' },
    { label: 'FAQs', to: '/faq/' },
    { label: 'About Us', to: '/about/' },
  ];

  const allNavLinks = isUrdu ? [
    { label: 'مرکزی صفحہ', to: '/' },
    { label: 'ہماری گاڑیاں', to: '/fleet/' },
    { label: 'سروسز', to: '/services/' },
    { label: 'کرایہ و بکنگ', to: '/booking/' },
    { label: 'سروس ایریاز', to: '/service-areas/' },
    { label: 'عام سوالات', to: '/faq/' },
    { label: 'کاروباری تعارف', to: '/about/' },
  ] : [
    { label: 'Home', to: '/' },
    { label: 'Fleet', to: '/fleet/' },
    { label: 'Services', to: '/services/' },
    { label: 'Rates & Booking', to: '/booking/' },
    { label: 'Service Areas', to: '/service-areas/' },
    { label: 'FAQs', to: '/faq/' },
    { label: 'About Us', to: '/about/' },
  ];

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
          ? 'bg-white/96 backdrop-blur-xl border-slate-200/90 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.45)]'
          : 'bg-white/88 backdrop-blur-md border-slate-200/70 shadow-[0_4px_20px_-18px_rgba(15,23,42,0.35)]'
      }`}
    >
      {/* Sleek Amber Scroll-Progress Bar at Top of Page (GPU scaleX, RTL-mirrored) */}
      {MOTION_CONFIG.scrollProgressBar && (
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent pointer-events-none overflow-hidden z-50" aria-hidden="true">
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

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-2 transition-[min-height] duration-200 ${
          isUrdu
            ? 'py-2 min-h-[64px] sm:min-h-[72px]'
            : scrolled && MOTION_CONFIG.navbarScrollAndUnderline
            ? 'py-1 min-h-[52px] sm:min-h-[56px]'
            : 'py-1 min-h-[56px] sm:min-h-[64px]'
        }`}>
          
          {/* Left: Brand Logo & Single-Line Business Name */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 group flex-shrink min-w-0 py-1.5 overflow-visible" 
            aria-label="Warraich Goods Transport Company Home"
            onClick={handleClose}
          >
            {/* Logo Emblem (compact 36px on mobile, 42px on desktop) */}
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

            {/* Business Name: Two Lines */}
            <div className={`min-w-0 flex flex-col justify-center overflow-visible ${isUrdu ? 'pt-1.5 pb-1 gap-0.5' : 'py-0.5'}`}>
              {isUrdu ? (
                <>
                  <span className="text-base sm:text-xl font-bold font-urdu text-slate-950 leading-[1.85] pt-0.5 overflow-visible block">
                    وڑائچ گڈز
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold font-urdu text-amber-700 leading-[1.7] overflow-visible block">
                    ٹرانسپورٹ کمپنی
                  </span>
                </>
              ) : (
                <>
                  <span className="text-sm sm:text-base lg:text-lg font-black font-sans uppercase tracking-tight text-slate-950 leading-tight">
                    Warraich Goods
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold font-sans uppercase tracking-[0.14em] text-[#a16207] leading-tight mt-0.5">
                    Transport Company
                  </span>
                </>
              )}
            </div>
          </Link>

          {/* Right: Desktop Navigation vs Mobile Hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0">
            
            {/* Desktop Navigation Links with Sliding Active Underline (visible from lg/1024px up) */}
            <nav ref={navRef} className="hidden lg:flex items-center gap-0.5 xl:gap-1 relative py-1" aria-label="Main navigation menu">
              {navLinks.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-nav-active={active ? 'true' : undefined}
                    onMouseEnter={() => void preloadRouteForLocation(link.to)}
                    onFocus={() => void preloadRouteForLocation(link.to)}
                    className={`px-2 xl:px-3 py-2 rounded-lg text-xs lg:text-[13px] xl:text-sm font-semibold transition-all duration-200 ${isUrdu ? 'font-urdu' : 'font-sans'} whitespace-nowrap ${
                      active 
                        ? 'text-slate-950 bg-amber-50 font-bold shadow-[inset_0_0_0_1px_rgba(217,164,65,0.25)]' 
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

            {/* Desktop Driver Web Portal Link */}
            <a
              id="header-app-link-btn"
              href={COMPANY_INFO.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-white font-semibold px-3.5 py-2 rounded-xl text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap btn-animated border border-slate-800"
              title={isUrdu ? 'ڈرائیور پورٹل کھولیں' : 'Open Transport Driver Portal'}
              aria-label="Open Transport Portal"
            >
              <span>{isUrdu ? 'ڈرائیور پورٹل' : 'Portal'}</span>
              <ExternalLink className="w-3 h-3 text-slate-300" />
            </a>

            {/* Desktop Language Switcher */}
            <button
              id="lang-toggle-btn-desktop"
              onClick={toggleLanguage}
              className="hidden sm:inline-flex items-center gap-1.5 bg-white hover:bg-amber-50 text-slate-800 px-3.5 py-2 rounded-xl transition-all border border-slate-200 hover:border-amber-200 text-xs font-bold cursor-pointer shadow-xs active:scale-95 whitespace-nowrap min-h-[38px] group btn-animated"
              aria-label={`Switch language to ${isUrdu ? 'English' : 'Urdu'}`}
              title={isUrdu ? 'Switch to English' : 'اردو میں دیکھیں'}
            >
              <Globe className={`w-3.5 h-3.5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${isUrdu ? 'rotate-180' : 'rotate-0'}`} />
              <span className={isUrdu ? 'font-sans font-semibold' : 'font-urdu font-bold'}>
                {isUrdu ? 'English' : 'اردو'}
              </span>
            </button>

            {/* Desktop Booking CTA (wide screens with extra header room) */}
            <Link
              to="/booking/"
              onMouseEnter={() => void preloadRouteForLocation('/booking/')}
              className="hidden xl:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#d9a441] to-amber-400 hover:from-[#e7be5a] hover:to-amber-300 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap btn-animated"
            >
              <span>{isUrdu ? 'گاڑی بک کریں' : 'Get a Quote'}</span>
            </Link>

            {/* Mobile / Tablet Hamburger Toggle Button (hidden from lg/1024px up) */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={handleToggle}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#d9a441] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMenuVisible}
              title={isMenuVisible ? "Close Menu" : "Open Menu"}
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
          {/* Backdrop */}
          <div 
            className="fixed inset-0 top-14 sm:top-16 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden animate-fadeIn"
            onClick={handleClose}
            aria-hidden="true"
          />
          
          <div className={`${MOTION_CONFIG.navbarScrollAndUnderline ? 'mobile-drawer-enter ' : ''}absolute top-full left-0 right-0 z-40 lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-4 pb-6 max-h-[calc(100vh-64px)] overflow-y-auto`}>
            
            {/* Top Row: Language Toggle inside Mobile Drawer */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
              <span className="text-xs text-slate-600 font-medium">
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

            {/* Customer Priority Actions FIRST */}
            <div className="grid grid-cols-1 gap-2 mb-4 pb-4 border-b border-slate-200">
              <Link
                to="/booking/"
                onClick={handleClose}
                className={`w-full min-h-[44px] flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm transition ${isUrdu ? 'font-urdu' : ''}`}
              >
                <Calculator className="w-4 h-4 flex-shrink-0" />
                <span>{isUrdu ? 'کوٹ لیں / گاڑی بک کریں' : 'Get Quote'}</span>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw1}`}
                  onClick={handleClose}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition ${isUrdu ? 'font-urdu' : ''}`}
                >
                  <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{isUrdu ? 'کال کریں' : 'Call Now'}</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(isUrdu ? 'السلام علیکم! مجھے گاڑی بکنگ اور کرایہ معلوم کرنا ہے۔' : 'Hello Warraich Goods! I would like a truck quote.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className={`min-h-[44px] flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold py-2.5 rounded-xl text-xs transition ${isUrdu ? 'font-urdu' : ''}`}
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{isUrdu ? 'واٹس ایپ' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1 mb-4">
              {allNavLinks.map((link, idx) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={handleClose}
                    onTouchStart={() => void preloadRouteForLocation(link.to)}
                    style={MOTION_CONFIG.navbarScrollAndUnderline ? { animationDelay: `${idx * 35}ms` } : undefined}
                    className={`${MOTION_CONFIG.navbarScrollAndUnderline ? 'mobile-item-stagger ' : ''}flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm ${isUrdu ? 'font-urdu' : 'font-sans'} font-semibold transition-colors ${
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

            {/* Secondary Staff Action BELOW Customer Actions */}
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <a
                href={COMPANY_INFO.webAppUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 font-semibold py-2.5 rounded-lg text-center text-xs transition"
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