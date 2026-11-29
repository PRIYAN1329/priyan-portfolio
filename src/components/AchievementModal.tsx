import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileText,
  Hash,
  Layers,
  Lightbulb,
  ShieldCheck,
  Wrench,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PATENTS,
  type PatentPublication,
} from '../data/patents';

export type ActiveAchievementItem = {
  kind: 'patent';
  item: PatentPublication;
  index: number;
};

interface AchievementDetailViewProps {
  active: ActiveAchievementItem;
  onBack: () => void;
  onNavigate: (direction: 1 | -1) => void;
}

export const AchievementDetailView: React.FC<AchievementDetailViewProps> = ({
  active,
  onBack,
  onNavigate,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [viewerImage, setViewerImage] = useState<{ src: string; alt: string } | null>(null);
  const [zoomScale, setZoomScale] = useState<1 | 1.75>(1);

  useEffect(() => {
    setViewerImage(null);
    setZoomScale(1);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [active.kind, active.item.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (viewerImage) {
          setViewerImage(null);
          setZoomScale(1);
        } else {
          onBack();
        }
        return;
      }
      if (viewerImage) return;
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewerImage, onBack, onNavigate]);

  const indexCode = String(active.index + 1).padStart(2, '0');
  const totalCount = String(PATENTS.length).padStart(2, '0');

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Top Bar: Back + Prev/Next */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-100 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-[#ff334b]" />
          <span>Back to Patent Explorer</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="glass-chip rounded-full px-3.5 py-1.5 text-xs font-mono text-gray-300 tabular-nums">
            {indexCode} / {totalCount}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Previous patent"
            className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Next patent"
            className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Detail Shell */}
      <div className="glass glass-strong flex max-h-[78dvh] flex-col overflow-hidden rounded-3xl border border-[#ff334b]/30 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.92),0_0_42px_-22px_rgba(255,42,59,0.35)]">
        {/* Scrollable Content */}
        <div
          ref={scrollRef}
          className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.kind}-${active.item.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="space-y-7"
            >
                  {/* SECTION A: PATENT HEADER */}
                  <header className="space-y-4 border-b border-white/10 pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="glass-chip-red inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Patent {indexCode}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff334b]/40 bg-[#a31515]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-300">
                          {active.item.status}
                        </span>
                        <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono text-gray-200">
                          App. No. {active.item.applicationNumber}
                        </span>
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                        {active.item.jurisdiction}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-snug text-white">
                      {active.item.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-red-400">
                      Technical Domain: {active.item.technicalDomain}
                    </p>
                  </header>

                  {/* SECTION B: PATENT PUBLICATION DOCUMENT */}
                  <section aria-labelledby="patent-doc-heading" className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4
                        id="patent-doc-heading"
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff334b]"
                      >
                        <FileText className="h-4 w-4" />
                        Patent Application Publication Document
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          setZoomScale(1);
                          setViewerImage({
                            src: active.item.image,
                            alt: `Official patent application publication document for ${active.item.title}`,
                          });
                        }}
                        className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-gray-100 hover:border-[#ff334b]/50 hover:text-white"
                      >
                        <ZoomIn className="h-3.5 w-3.5 text-[#ff334b]" />
                        Open Full Document Viewer
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setZoomScale(1);
                        setViewerImage({
                          src: active.item.image,
                          alt: `Official patent application publication document for ${active.item.title}`,
                        });
                      }}
                      aria-label={`Open full-size patent publication document for ${active.item.title}`}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#09080c] p-3 sm:p-4 text-left transition-colors hover:border-[#ff334b]/45"
                    >
                      <div className="flex max-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl bg-white/[0.96] p-2">
                        <img
                          src={active.item.image}
                          alt={`Official patent application publication document for ${active.item.title}`}
                          className="max-h-[400px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      </div>
                      <span className="glass-chip absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-gray-100 shadow-lg">
                        <ZoomIn className="h-3.5 w-3.5 text-[#ff334b]" />
                        Click to Zoom &amp; Read
                      </span>
                    </button>
                  </section>

                  {/* SECTION C: INVENTION OVERVIEW */}
                  <section aria-labelledby="patent-overview-heading" className="space-y-3">
                    <h4
                      id="patent-overview-heading"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff334b]"
                    >
                      <BookOpen className="h-4 w-4" />
                      Invention Overview
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                          What It Is
                        </span>
                        <p className="text-sm leading-relaxed text-gray-200">
                          {active.item.overview}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                          Problem Addressed
                        </span>
                        <p className="text-sm leading-relaxed text-gray-200">
                          {active.item.problemStatement}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                          Core Design Concept
                        </span>
                        <p className="text-sm leading-relaxed text-gray-200">
                          {active.item.designConcept}
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* SECTION D: WORKING PRINCIPLE */}
                  <section aria-labelledby="patent-working-heading" className="space-y-3">
                    <h4
                      id="patent-working-heading"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff334b]"
                    >
                      <Wrench className="h-4 w-4" />
                      Working Principle (Step-by-Step)
                    </h4>
                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
                      {active.item.workingPrinciple.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                        >
                          <span className="glass-chip-red mt-0.5 shrink-0 rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p className="text-sm leading-relaxed text-gray-200">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  {/* SECTION E: ENGINEERING AND INNOVATION */}
                  <section aria-labelledby="patent-engineering-heading" className="space-y-4">
                    <h4
                      id="patent-engineering-heading"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff334b]"
                    >
                      <Lightbulb className="h-4 w-4" />
                      Engineering &amp; Innovation
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-3">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                          <Cpu className="h-3.5 w-3.5 text-[#ff334b]" />
                          Key Design &amp; Innovative Aspects
                        </span>
                        <ul className="space-y-2.5 list-none p-0 m-0">
                          {active.item.innovationDetails.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-200"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff334b]" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                        <div>
                          <span className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                            <Layers className="h-3.5 w-3.5 text-[#ff334b]" />
                            Engineering Concepts Involved
                          </span>
                          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                            {active.item.engineeringConcepts.map((concept) => (
                              <li
                                key={concept}
                                className="glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-gray-100"
                              >
                                {concept}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-white/10 pt-3.5">
                          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                            Practical Applications
                          </span>
                          <ul className="space-y-1.5 list-none p-0 m-0">
                            {active.item.applications.map((app) => (
                              <li
                                key={app}
                                className="flex items-start gap-2 text-sm text-gray-200"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* SECTION F: PUBLICATION DETAILS */}
                  <section aria-labelledby="patent-pub-details-heading" className="space-y-3">
                    <h4
                      id="patent-pub-details-heading"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff334b]"
                    >
                      <Hash className="h-4 w-4" />
                      Publication Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                      <div className="sm:col-span-2 lg:col-span-3">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Patent Application Publication Title
                        </span>
                        <span className="mt-1 block text-sm font-medium text-gray-100">
                          {active.item.title}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Application Number
                        </span>
                        <span className="mt-1 block text-sm font-mono text-white">
                          {active.item.applicationNumber}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Filing Date
                        </span>
                        <span className="mt-1 block text-sm font-mono text-gray-100">
                          {active.item.filingDate}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Publication Date
                        </span>
                        <span className="mt-1 block text-sm font-mono text-gray-100">
                          {active.item.publicationDate}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Publication Status
                        </span>
                        <span className="mt-1 block text-sm font-medium text-red-300">
                          {active.item.status} ({active.item.jurisdiction})
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          Journal &amp; Scope
                        </span>
                        <span className="mt-1 block text-sm text-gray-200">
                          {active.item.journalReference} · {active.item.pagesAndClaims}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                          IPC Classification
                        </span>
                        <span className="mt-1 block text-xs font-mono text-gray-300">
                          {active.item.ipcClassification}
                        </span>
                      </div>
                    </div>
                  </section>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Document / Image Zoom Lightbox */}
      <AnimatePresence>
        {viewerImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setViewerImage(null);
              setZoomScale(1);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={viewerImage.alt}
            className="fixed inset-0 z-[70] flex flex-col bg-black/92 backdrop-blur-xl"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6"
            >
              <span className="truncate text-xs sm:text-sm font-medium text-gray-200">
                {viewerImage.alt}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => (s === 1 ? 1.75 : 1))}
                  className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#ff334b]/50"
                >
                  {zoomScale === 1 ? (
                    <>
                      <ZoomIn className="h-3.5 w-3.5 text-[#ff334b]" />
                      Zoom In
                    </>
                  ) : (
                    <>
                      <ZoomOut className="h-3.5 w-3.5 text-[#ff334b]" />
                      Reset Zoom
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewerImage(null);
                    setZoomScale(1);
                  }}
                  aria-label="Close document viewer"
                  className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d81e2f]"
                >
                  <X className="h-3.5 w-3.5" />
                  Close
                </button>
              </div>
            </div>

            <div className="achievement-modal-scroll flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center">
              <motion.img
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ duration: 0.2 }}
                src={viewerImage.src}
                alt={viewerImage.alt}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomScale((s) => (s === 1 ? 1.75 : 1));
                }}
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.25s ease',
                }}
                className="max-h-[82dvh] w-auto max-w-full cursor-zoom-in rounded-xl border border-white/15 bg-white object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
