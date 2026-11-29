import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, type Project } from '../../data/portfolioData';
import { PATENTS, type PatentPublication } from '../../data/patents';
import type { ServiceDetail } from '../../data/servicesData';
import { RelatedProjects } from './RelatedProjects';
import { RelatedDocuments } from './RelatedDocuments';

interface ServiceDetailsModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const ServiceDetailsModal: React.FC<ServiceDetailsModalProps> = ({
  service,
  onClose,
  onSelectProject,
}) => {
  const [previewDoc, setPreviewDoc] = useState<PatentPublication | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const relatedProjects = useMemo(() => {
    if (!service) return [];
    return service.relatedProjectIds
      .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
      .filter((p): p is Project => Boolean(p));
  }, [service]);

  const relatedDocuments = useMemo(() => {
    if (!service || service.relatedPatentIds.length === 0) return [];
    return service.relatedPatentIds
      .map((id) => PATENTS.find((pat) => pat.id === id))
      .filter((pat): pat is PatentPublication => Boolean(pat));
  }, [service]);

  // Reset internal lightbox and scroll top whenever service changes
  useEffect(() => {
    setPreviewDoc(null);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [service]);

  // Body scroll lock with scrollbar width compensation
  useEffect(() => {
    if (!service) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPadding;
    };
  }, [service]);

  // Keyboard Escape handler: close document lightbox first, otherwise close service modal
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (previewDoc) {
        setPreviewDoc(null);
      } else {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, previewDoc, onClose]);

  const handleContactClick = () => {
    onClose();
    window.setTimeout(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleStartConversation = () => {
    onClose();
    // Wait for modal exit animation and scroll-lock cleanup before scrolling to the inquiry form
    window.setTimeout(() => {
      const inquiryForm =
        document.getElementById('direct-inquiry') ?? document.getElementById('contact');
      inquiryForm?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const handleOpenProject = (project: Project) => {
    onClose();
    window.setTimeout(() => {
      onSelectProject(project);
    }, 80);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      <AnimatePresence>
        {service && (
          <motion.div
            key="service-details-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-5 md:p-8 bg-black/85 backdrop-blur-xl"
          >
            {/* Modal Shell: fixed header + independent scroll body + fixed footer */}
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass glass-strong relative w-full max-w-5xl max-h-[92dvh] sm:max-h-[86dvh] flex flex-col overflow-hidden rounded-3xl border border-red-500/30 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_55px_rgba(220,38,38,0.16)]"
            >
              {/* Top subtle crimson hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/65 to-transparent"
              />

              {/* 1. MODAL HEADER (Fixed) */}
              <header className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/[0.08] bg-black/45">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="glass-chip-red inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold text-red-200">
                      SERVICE {service.number}
                    </span>
                    <span className="glass-chip inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider text-gray-300">
                      {service.badgeLabel}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400 truncate">
                      {service.category}
                    </span>
                  </div>

                  <h2
                    id="service-modal-title"
                    className="text-xl sm:text-2xl md:text-3xl tracking-tight text-white leading-tight"
                  >
                    {service.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service details"
                  className="shrink-0 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-gray-300 hover:text-white hover:border-red-500/55 hover:bg-red-600/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </header>

              {/* 2. SCROLLABLE MODAL BODY */}
              <div
                ref={scrollBodyRef}
                className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-7"
              >
                {/* Overview / Introduction + Detailed Description */}
                <section aria-labelledby="service-overview-heading" className="space-y-3">
                  <div className="rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-950/25 via-black/45 to-black/60 p-4 sm:p-5 space-y-3">
                    <h3
                      id="service-overview-heading"
                      className="text-sm sm:text-base text-white leading-relaxed"
                    >
                      {service.shortIntro}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {service.detailedDescription}
                    </p>
                  </div>

                  {service.disclaimer && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-950/20 px-3.5 py-2.5 text-xs text-amber-100/90 leading-relaxed">
                      <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{service.disclaimer}</span>
                    </div>
                  )}
                </section>

                {/* WHAT I OFFER */}
                <section aria-labelledby="service-offerings-heading" className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                    <h3
                      id="service-offerings-heading"
                      className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white"
                    >
                      WHAT I OFFER
                    </h3>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 list-none p-0 m-0">
                    {service.offerings.map((item) => (
                      <li
                        key={item}
                        className="glass-panel-card flex items-start gap-2.5 rounded-xl p-3 text-xs sm:text-sm text-gray-200 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* MY WORKFLOW */}
                <section aria-labelledby="service-workflow-heading" className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                    <h3
                      id="service-workflow-heading"
                      className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white"
                    >
                      MY WORKFLOW
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {service.workflow.map((wf) => (
                      <div
                        key={wf.step}
                        className="glass-panel-card flex flex-col gap-1.5 rounded-2xl p-3.5 border border-white/[0.08]"
                      >
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-red-400">
                          {wf.step}
                        </span>
                        <h4 className="text-sm text-white leading-snug">{wf.title}</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">{wf.description}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SELECTED WORK */}
                <RelatedProjects
                  projects={relatedProjects}
                  onSelectProject={handleOpenProject}
                />

                {/* RELATED DOCUMENTS & INNOVATIONS (Hidden cleanly when empty) */}
                <RelatedDocuments
                  documents={relatedDocuments}
                  onPreviewDocument={setPreviewDoc}
                />

                {/* TECHNOLOGIES & TOOLS */}
                <section aria-labelledby="service-tools-heading" className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                    <h3
                      id="service-tools-heading"
                      className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white"
                    >
                      TECHNOLOGIES &amp; TOOLS
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {service.tools.map((tool) => (
                      <span
                        key={tool}
                        className="glass-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-gray-200 border border-white/15"
                      >
                        <Wrench className="w-3 h-3 text-red-400" />
                        {tool}
                      </span>
                    ))}
                  </div>
                </section>

                {/* INTERESTED IN THIS SERVICE? Callout Card */}
                <section
                  aria-labelledby="service-cta-heading"
                  className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-950/35 via-black/70 to-black/75 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3
                      id="service-cta-heading"
                      className="text-sm sm:text-base uppercase tracking-wider text-white"
                    >
                      INTERESTED IN THIS SERVICE?
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
                      Have a project requirement, CAD model, prototype concept, or technical documentation request? Let&apos;s discuss scope and deliverables.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleContactClick}
                    className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(220,38,38,0.45)] transition-all hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                  >
                    CONTACT ME
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </section>
              </div>

              {/* 3. MODAL FOOTER (Fixed) */}
              <footer className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-7 border-t border-white/[0.08] bg-black/55">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-red-500/40 px-4 py-2 text-xs font-medium uppercase tracking-wider text-gray-200 transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-red-400" />
                  BACK TO SERVICES
                </button>

                <button
                  type="button"
                  onClick={handleStartConversation}
                  className="inline-flex items-center gap-1.5 rounded-full bg-red-600/90 hover:bg-red-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_16px_rgba(220,38,38,0.35)] transition-all"
                >
                  Start a Conversation
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document / Patent Sheet Lightbox Preview */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            key="service-doc-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewDoc(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Document preview: ${previewDoc.shortTitle}`}
            className="fixed inset-0 z-[130] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass glass-strong relative w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden rounded-2xl border border-red-500/35 shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
            >
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 border-b border-white/10 bg-black/60">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-red-300">
                    <FileText className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{previewDoc.applicationNumber}</span>
                    <span className="text-gray-500">|</span>
                    <span className="truncate text-gray-300">{previewDoc.journalReference}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white truncate mt-0.5">
                    {previewDoc.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close document preview"
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-gray-300 hover:text-white hover:border-red-500/50 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="achievement-modal-scroll flex-1 min-h-0 overflow-auto p-3 sm:p-5 bg-black/75 flex items-center justify-center">
                <img
                  src={previewDoc.image}
                  alt={previewDoc.title}
                  className="max-w-full max-h-[72dvh] w-auto h-auto rounded-lg object-contain border border-white/10 shadow-2xl"
                />
              </div>

              <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5 border-t border-white/10 bg-black/60 text-[11px] text-gray-400">
                <span className="inline-flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5 text-red-400" />
                  Published Patent Disclosure Preview
                </span>
                <span className="font-mono text-gray-300">
                  Pub: {previewDoc.publicationDate}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};
