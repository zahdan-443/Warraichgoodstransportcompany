import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Rotate3D, MoveHorizontal, X, ZoomIn } from 'lucide-react';
import { prefersReducedMotion } from '../hooks/useMotion';

interface Vehicle360ViewerProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imageClassName?: string;
  contain?: boolean;
  badge?: string;
  hint?: string;
  enlargeLabel?: string;
  showBadge?: boolean;
  showHint?: boolean;
  onError?: () => void;
}

export const Vehicle360Viewer: React.FC<Vehicle360ViewerProps> = ({
  src,
  alt,
  width = 1200,
  height = 800,
  className = '',
  imageClassName = '',
  contain = false,
  badge,
  hint = 'Hover to preview • Drag to rotate',
  enlargeLabel = 'Click to enlarge',
  showBadge = false,
  showHint = false,
  onError,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 35, o: 0 });
  const [zoom, setZoom] = useState(1);
  const [interacted, setInteracted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [popup, setPopup] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const frameRef = useRef<number | null>(null);
  const downPointRef = useRef<{ x: number; y: number } | null>(null);
  const dragDistanceRef = useRef<number>(0);
  const suppressClickRef = useRef<boolean>(false);

  useEffect(() => { setReduced(prefersReducedMotion()); }, []);
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
    if (!el || typeof document === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 768) return; // pop-up preview is desktop/tablet only; mobile taps enlarge instead
    const width = Math.round(clamp(rect.width * 1.45, 360, Math.min(560, vw - 24)));
    const height = Math.round(clamp(width * 0.68, 240, Math.min(420, vh * 0.52)));
    const left = Math.round(clamp(rect.left + rect.width / 2 - width / 2, 12, Math.max(12, vw - width - 12)));
    const preferredTop = rect.top - height - 14;
    const fallbackTop = rect.bottom + 14;
    const top = Math.round(clamp(preferredTop >= 72 ? preferredTop : fallbackTop, 72, Math.max(72, vh - height - 12)));
    setPopup({ left, top, width, height });
  };

  const updateFromPoint = (clientX: number, clientY: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (clientX - r.left) / r.width;
    const py = (clientY - r.top) / r.height;
    const yaw = (px - 0.5) * 24;
    const pitch = (0.5 - py) * 10;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setRot({ x: clamp(pitch, -8, 8), y: clamp(yaw, -18, 18) });
      setGlare({ x: px * 100, y: py * 100, o: 0.45 });
      setZoom(1.08);
    });
  };

  const reset = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setDragging(false);
    setActive(false);
    setInteracted(false);
    setPopup(null);
    setRot({ x: 0, y: 0 });
    setGlare({ x: 50, y: 35, o: 0 });
    setZoom(1);
  };

  const onPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    setActive(true);
    updateFromPoint(e.clientX, e.clientY);
    showHoverPopup();
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && !dragging) return;
    if (!active && e.pointerType !== 'touch') return;
    if (dragging && downPointRef.current) {
      const dx = e.clientX - downPointRef.current.x;
      const dy = e.clientY - downPointRef.current.y;
      dragDistanceRef.current = Math.max(dragDistanceRef.current, Math.hypot(dx, dy));
    }
    updateFromPoint(e.clientX, e.clientY);
    if (dragging) setInteracted(true);
  };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    downPointRef.current = { x: e.clientX, y: e.clientY };
    dragDistanceRef.current = 0;
    suppressClickRef.current = false;
    setActive(true);
    setDragging(true);
    setInteracted(true);
    (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
    updateFromPoint(e.clientX, e.clientY);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = dragDistanceRef.current > 6;
    downPointRef.current = null;
    setDragging(false);
    (e.currentTarget as HTMLDivElement).releasePointerCapture?.(e.pointerId);
    if (e.pointerType === 'touch') setGlare(g => ({ ...g, o: 0.2 }));
  };
  const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    reset();
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (reduced) return;
    // allow page scroll unless actively interacting; use small popup zoom effect
    setActive(true);
    setZoom((z) => {
      const next = e.deltaY < 0 ? Math.min(1.18, z + 0.03) : Math.max(1, z - 0.03);
      return next;
    });
    setGlare((g) => ({ ...g, o: Math.max(g.o, 0.25) }));
  };

  const yawPct = ((rot.y + 18) / 36) * 100;
  const show360 = active;

  return (
    <>
      <div
        ref={wrapRef}
        className={`vehicle-360 ${active ? 'is-active' : ''} ${dragging ? 'is-dragging' : ''} ${className}`}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={reset}
        onPointerLeave={onPointerLeave}
        onWheel={onWheel}
        onClick={() => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            return;
          }
          setPopup(null);
          setLightbox(true);
        }}
        style={{ touchAction: 'pan-y' }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLightbox(true); } }}
        aria-label={`Open ${alt} preview`}
      >
        <div className="vehicle-360-stage">
          <div
            className="vehicle-360-rotator"
            style={{
              transform: reduced ? 'none' : `perspective(1200px) rotateX(${rot.x.toFixed(2)}deg) rotateY(${rot.y.toFixed(2)}deg) scale(${zoom})`,
              transition: dragging ? 'transform 60ms linear' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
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
              className={`${contain ? 'vehicle-360-img-contain' : 'vehicle-360-img-cover'} ${imageClassName}`}
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="vehicle-360-glare"
              style={{
                opacity: glare.o,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0.16) 12%, rgba(217,164,65,0.10) 28%, rgba(255,255,255,0) 58%)`,
              }}
            />
            <div aria-hidden="true" className="vehicle-360-vignette" />
          </div>
          <div
            aria-hidden="true"
            className="vehicle-360-shadow"
            style={{
              transform: `translateX(${(-rot.y * 1.1).toFixed(1)}px) scaleX(${(1 + Math.abs(rot.y) / 100).toFixed(3)})`,
              opacity: active ? 0.45 : 0.18,
            }}
          />
        </div>

        {showBadge && (
          <div className="vehicle-360-badge">
            <span className={`vehicle-360-badge-pill ${active ? 'is-active' : ''}`}>
              <Rotate3D className="w-3.5 h-3.5" />
              <span>{badge || '360° VIEW'}</span>
            </span>
          </div>
        )}

        {showHint && (
          <div className={`vehicle-360-hint ${active ? 'show' : ''}`}>
            <div className="vehicle-360-hint-inner">
              <MoveHorizontal className="w-3.5 h-3.5" />
              <span>{hint}</span>
              <span className="mx-1 opacity-50">•</span>
              <ZoomIn className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{enlargeLabel}</span>
            </div>
            <div className="vehicle-360-angle-track" aria-hidden="true">
              <div className="vehicle-360-angle-fill" style={{ width: `${clamp(yawPct, 4, 100)}%` }} />
              <div className="vehicle-360-angle-dot" style={{ left: `${clamp(yawPct, 2, 98)}%` }} />
            </div>
          </div>
        )}
      </div>

      {popup && typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-hidden="true"
            className="vehicle-hover-popup"
            style={{ left: popup.left, top: popup.top, width: popup.width, height: popup.height }}
          >
            <div className="vehicle-hover-popup-media">
              <img src={src} alt="" className="vehicle-hover-popup-img" draggable={false} />
            </div>
            <div className="vehicle-hover-popup-bar">
              <span className="vehicle-hover-popup-title">{alt}</span>
              <span className="vehicle-hover-popup-cta">{enlargeLabel}</span>
            </div>
          </div>,
          document.body
        )}

      {lightbox && (
        <div className="vehicle-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setLightbox(false)}>
          <div className="vehicle-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="vehicle-lightbox-close" onClick={() => setLightbox(false)} aria-label="Close preview">
              <X className="w-5 h-5" />
            </button>
            <div className="vehicle-lightbox-media">
              <img src={src} alt={alt} className="vehicle-lightbox-img" draggable={false} />
            </div>
            <div className="vehicle-lightbox-caption">
              <span className="vehicle-lightbox-caption-badge">360° Interactive Preview</span>
              <p>{alt}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
