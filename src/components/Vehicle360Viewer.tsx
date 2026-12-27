import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { prefersReducedMotion } from '../hooks/useMotion';

interface Vehicle360ViewerProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imageClassName?: string;
  contain?: boolean;
  enlargeLabel?: string;
  onError?: () => void;
}

/**
 * Clean Vehicle Photo Preview component.
 * - Desktop hover shows a crisp pop-up photo preview above/below the thumbnail.
 * - Clicking or tapping opens a full-screen Photo Preview lightbox (portal at z-[120])
 *   with body scroll lock, large close button, backdrop click, and Escape close.
 */
export const Vehicle360Viewer: React.FC<Vehicle360ViewerProps> = ({
  src,
  alt,
  width = 840,
  height = 560,
  className = '',
  imageClassName = '',
  contain = false,
  enlargeLabel = 'Photo Preview',
  onError,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [reduced, setReduced] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [popup, setPopup] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox]);

  useEffect(() => {
    if (!popup) return;
    const hide = () => setPopup(null);
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide, { passive: true });
    return () => {
      window.removeEventListener('scroll', hide);
      window.removeEventListener('resize', hide);
    };
  }, [popup]);

  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

  const showHoverPopup = () => {
    const el = wrapRef.current;
    if (!el || typeof document === 'undefined' || reduced) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 1024) return;
    const pw = Math.round(clamp(rect.width * 1.4, 360, Math.min(540, vw - 24)));
    const ph = Math.round(clamp(pw * 0.68, 240, Math.min(400, vh * 0.52)));
    const left = Math.round(clamp(rect.left + rect.width / 2 - pw / 2, 12, Math.max(12, vw - pw - 12)));
    const preferredTop = rect.top - ph - 14;
    const fallbackTop = rect.bottom + 14;
    const top = Math.round(
      clamp(preferredTop >= 76 ? preferredTop : fallbackTop, 76, Math.max(76, vh - ph - 12))
    );
    setPopup({ left, top, width: pw, height: ph });
  };

  return (
    <>
      <div
        ref={wrapRef}
        className={`relative w-full h-full cursor-zoom-in select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${className}`}
        onPointerEnter={(e) => {
          if (e.pointerType === 'touch') return;
          showHoverPopup();
        }}
        onPointerLeave={() => setPopup(null)}
        onClick={() => {
          setPopup(null);
          setLightbox(true);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setPopup(null);
            setLightbox(true);
          }
        }}
        aria-label={`Open photo preview of ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={onError}
          className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            contain ? 'object-contain' : 'object-cover object-center'
          } ${imageClassName}`}
          draggable={false}
        />
      </div>

      {popup && typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-hidden="true"
            className="fixed z-[90] pointer-events-none rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] flex flex-col"
            style={{ left: popup.left, top: popup.top, width: popup.width, height: popup.height }}
          >
            <div className="flex-1 min-h-0 bg-slate-50 flex items-center justify-center p-2">
              <img
                src={src}
                alt=""
                className="w-full h-full object-contain"
                draggable={false}
              />
            </div>
            <div className="px-3.5 py-2 bg-slate-950 text-white flex items-center justify-between gap-3">
              <span className="text-xs font-semibold truncate">{alt}</span>
              <span className="text-[11px] font-bold text-amber-400 shrink-0">{enlargeLabel}</span>
            </div>
          </div>,
          document.body
        )}

      {lightbox && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setLightbox(false)}
          >
            <div
              className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(false)}
                aria-label="Close photo preview"
                className="absolute top-3 end-3 z-10 w-11 h-11 rounded-full bg-slate-950/90 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 min-h-0 bg-slate-950/5 flex items-center justify-center p-3 sm:p-5">
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg"
                  draggable={false}
                />
              </div>

              <div className="px-5 py-3.5 bg-slate-950 text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {enlargeLabel}
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-medium">{alt}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
