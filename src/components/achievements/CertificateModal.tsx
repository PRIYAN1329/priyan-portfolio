import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CertificateRecord } from '../../data/certificates';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
  totalCount: number;
  currentIndex: number;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose,
  onNavigate,
  totalCount,
  currentIndex,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const detailsScrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imageZoom, setImageZoom] = useState<1 | 1.65>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isOpen = certificate !== null;

  useEffect(() => {
    setImageZoom(1);
    setLightboxOpen(false);
    if (detailsScrollRef.current) {
      detailsScrollRef.current.scrollTop = 0;
    }
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollTop = 0;
    }
  }, [certificate?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
          setImageZoom(1);
        } else {
          onClose();
        }
        return;
      }
      if (lightboxOpen) return;
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      previouslyFocused?.focus();
    };
  }, [isOpen, lightboxOpen, onClose, onNavigate]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden p-3 sm:p-5 md:p-6"
          role="presentation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Fixed-Viewport Centered Modal Shell */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass glass-strong relative z-10 flex w-full max-w-5xl max-h-[90dvh] lg:h-[min(86dvh,740px)] flex-col overflow-hidden rounded-3xl border border-[#ff334b]/35 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.94),0_0_48px_-24px_rgba(255,42,59,0.45)]"
          >
            {/* 1. FIXED MODAL HEADER */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="glass-chip-red inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Award className="h-3.5 w-3.5" />
                  {certificate.certificateType}
                </span>
                {currentIndex >= 0 && (
                  <span className="hidden sm:inline-block shrink-0 font-mono text-xs text-gray-400 tabular-nums">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalCount).padStart(2, '0')}
                  </span>
                )}
                <span className="truncate text-xs sm:text-sm font-medium text-gray-300">
                  {certificate.organization}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {totalCount > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate(-1)}
                      aria-label="Previous certificate"
                      className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-200 transition-colors hover:border-[#ff334b]/50 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(1)}
                      aria-label="Next certificate"
                      className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-200 transition-colors hover:border-[#ff334b]/50 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate modal"
                  className="glass-chip ml-1 grid h-9 w-9 place-items-center rounded-full text-gray-200 transition-colors hover:border-[#ff334b]/60 hover:bg-[#d81e2f] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* 2. MODAL MAIN CONTENT (Mobile: single scroll column; Desktop: locked 2 columns, right-only scroll) */}
            <div
              ref={mobileScrollRef}
              className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain lg:overflow-hidden"
            >
              <div className="flex flex-col lg:grid lg:h-full lg:min-h-0 lg:grid-cols-12">
                {/* LEFT COLUMN: Stationary Certificate Image Viewer */}
                <div className="flex flex-col gap-3 p-4 sm:p-6 lg:col-span-6 lg:h-full lg:min-h-0 lg:border-r lg:border-white/10">
                  <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#09080c] p-2.5 sm:p-3">
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-xl bg-black/50 ${
                        imageZoom > 1
                          ? 'achievement-modal-scroll overflow-auto'
                          : 'overflow-hidden'
                      }`}
                    >
                      <img
                        src={certificate.image}
                        alt={certificate.title}
                        onClick={() =>
                          setImageZoom((z) => (z === 1 ? 1.65 : 1))
                        }
                        style={{
                          transform: `scale(${imageZoom})`,
                          transformOrigin: 'center center',
                          transition: 'transform 0.25s ease',
                        }}
                        className="max-h-[300px] sm:max-h-[360px] lg:max-h-full w-full object-contain cursor-zoom-in select-none"
                      />
                    </div>
                  </div>

                  {/* Pinned Image Action Controls */}
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setImageZoom((z) => (z === 1 ? 1.65 : 1))}
                      className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-gray-100 hover:border-[#ff334b]/50 hover:text-white"
                    >
                      {imageZoom === 1 ? (
                        <>
                          <ZoomIn className="h-3.5 w-3.5 text-[#ff334b]" />
                          Zoom Image
                        </>
                      ) : (
                        <>
                          <ZoomOut className="h-3.5 w-3.5 text-[#ff334b]" />
                          Reset Fit
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="glass-red inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      View Full Certificate
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: Independently Scrollable Certificate Details */}
                <div
                  ref={detailsScrollRef}
                  className="achievement-modal-scroll p-4 pt-1 sm:p-6 sm:pt-2 lg:col-span-6 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:p-6"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={certificate.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="space-y-5"
                    >
                      {/* Title & Badges */}
                      <div>
                        <div className="mb-2.5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff334b]/40 bg-[#a31515]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-300">
                            <Sparkles className="h-3 w-3 text-[#ff334b]" />
                            {certificate.category}
                          </span>
                          {certificate.verified && (
                            <span className="glass-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" />
                              Verified Image
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-semibold leading-snug text-white">
                          {certificate.title}
                        </h3>
                      </div>

                      {/* Issuing Organization & Date */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                            <Building2 className="h-3 w-3 text-[#ff334b]" />
                            Issuing Organization
                          </span>
                          <span className="mt-1 block text-xs sm:text-sm font-medium text-gray-100">
                            {certificate.organization}
                          </span>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                            <Calendar className="h-3 w-3 text-[#ff334b]" />
                            Certificate Date
                          </span>
                          <span className="mt-1 block text-xs sm:text-sm font-mono text-gray-100">
                            {certificate.date}
                          </span>
                        </div>
                      </div>

                      {/* About This Certificate */}
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                        <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
                          About This Certificate
                        </h4>
                        <p className="text-sm leading-relaxed text-gray-200">
                          {certificate.description}
                        </p>
                      </div>

                      {/* Highlights */}
                      {certificate.highlights.length > 0 && (
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                          <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
                            Highlights
                          </h4>
                          <ul className="space-y-2 list-none p-0 m-0">
                            {certificate.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-gray-200"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff334b]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Skills / Learning Areas */}
                      {certificate.skills.length > 0 && (
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                          <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                            <Layers className="h-3.5 w-3.5 text-[#ff334b]" />
                            Skills &amp; Learning Areas
                          </h4>
                          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                            {certificate.skills.map((skill) => (
                              <li
                                key={skill}
                                className="glass-chip rounded-full px-3.5 py-1.5 text-xs font-medium text-gray-100"
                              >
                                {skill}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* 3. FIXED MODAL FOOTER */}
            <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-white/[0.04] px-4 py-3 sm:px-6 sm:py-3.5">
              <span className="truncate text-[11px] font-mono text-gray-400">
                {certificate.credentialDetails}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="glass-chip shrink-0 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-200 transition-colors hover:border-[#ff334b]/50 hover:text-white"
              >
                Close
              </button>
            </footer>
          </motion.div>

          {/* Fullscreen High-Resolution Certificate Viewer */}
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={`Full certificate image: ${certificate.title}`}
                className="fixed inset-0 z-[130] flex flex-col bg-black/92 backdrop-blur-xl"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6"
                >
                  <span className="truncate text-xs sm:text-sm font-medium text-gray-200">
                    {certificate.title} — {certificate.organization}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close full certificate viewer"
                    className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d81e2f]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Close
                  </button>
                </div>
                <div className="achievement-modal-scroll flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center">
                  <motion.img
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    src={certificate.image}
                    alt={certificate.title}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-[85dvh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
