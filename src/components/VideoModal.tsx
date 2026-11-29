import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  PlayCircle,
  Target,
  CheckCircle2,
  Layers,
  ZoomIn,
} from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
  onInquire: (project: Project) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  project,
  onClose,
  onNavigate,
  onInquire,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [enlargedImage, setEnlargedImage] = useState(false);

  const isOpen = project !== null;
  const galleryImages = project
    ? project.images && project.images.length > 0
      ? project.images
      : project.poster
        ? [project.poster]
        : []
    : [];
  const demoVideoSrc = project ? project.demoVideo ?? project.videoUrl : undefined;

  useEffect(() => {
    setGalleryIdx(0);
    setEnlargedImage(false);
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  // Lock scroll, trap focus, handle keys, and return focus cleanly
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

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
        if (enlargedImage) {
          setEnlargedImage(false);
        } else {
          onClose();
        }
        return;
      }
      if (enlargedImage && galleryImages.length > 1) {
        if (e.key === 'ArrowRight') {
          setGalleryIdx((i) => (i + 1) % galleryImages.length);
          return;
        }
        if (e.key === 'ArrowLeft') {
          setGalleryIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length);
          return;
        }
      }
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], video[controls], [tabindex]:not([tabindex="-1"])'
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
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      previouslyFocused?.focus();
    };
  }, [isOpen, enlargedImage, galleryImages.length, onClose, onNavigate]);

  const currentImage = galleryImages[galleryIdx] ?? project?.poster;

  const handlePrevImage = () => {
    if (galleryImages.length <= 1) return;
    setGalleryIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = () => {
    if (galleryImages.length <= 1) return;
    setGalleryIdx((i) => (i + 1) % galleryImages.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden p-3 sm:p-5 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-2xl"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass glass-strong relative z-10 flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#ff334b]/35 shadow-2xl shadow-red-950/50"
          >
            {/* Fixed Modal Header */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-6 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="glass-chip-red shrink-0 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {project.category}
                </span>
                <h3 className="truncate text-sm sm:text-base font-bold text-white">
                  {project.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  aria-label="Previous project"
                  className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-100 hover:border-[#ff334b]/50 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  aria-label="Next project"
                  className="glass-chip grid h-9 w-9 place-items-center rounded-full text-gray-100 hover:border-[#ff334b]/50 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project"
                  className="glass-chip ml-1 grid h-9 w-9 place-items-center rounded-full text-gray-200 hover:bg-red-600/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Independent Scrollable Body */}
            <div
              ref={bodyScrollRef}
              className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-7 space-y-6"
            >
              {/* 1. 3-IMAGE PROJECT GALLERY */}
              {galleryImages.length > 0 && (
                <section aria-labelledby="project-gallery-heading" className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4
                      id="project-gallery-heading"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff334b]"
                    >
                      <Images className="h-4 w-4" />
                      Project Gallery
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="glass-chip rounded-full px-3 py-1 font-mono text-xs text-gray-200 tabular-nums">
                        {galleryIdx + 1} / {galleryImages.length}
                      </span>
                      {galleryImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrevImage}
                            aria-label="Previous project image"
                            className="glass-chip grid h-8 w-8 place-items-center rounded-full text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextImage}
                            aria-label="Next project image"
                            className="glass-chip grid h-8 w-8 place-items-center rounded-full text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Active Image Frame */}
                  {currentImage && (
                    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/75 p-2 sm:p-3">
                      <button
                        type="button"
                        onClick={() => setEnlargedImage(true)}
                        aria-label={`Enlarge ${project.title} image ${galleryIdx + 1}`}
                        className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-black/60 focus:outline-none"
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={`${project.id}-${currentImage}`}
                            src={currentImage}
                            alt={`${project.title} preview ${galleryIdx + 1}`}
                            draggable={false}
                            initial={{ opacity: 0.4, scale: 0.99 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.4 }}
                            transition={{ duration: 0.18 }}
                            className="max-h-[340px] sm:max-h-[400px] w-full object-contain"
                          />
                        </AnimatePresence>
                        <span className="glass-chip absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-gray-100 opacity-90 transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5 text-[#ff334b]" />
                          Enlarge
                        </span>
                      </button>

                      {/* 3-Thumbnail Selector Strip */}
                      {galleryImages.length > 1 && (
                        <div className="mt-3 grid grid-cols-3 gap-2.5">
                          {galleryImages.map((imgSrc, idx) => {
                            const isActive = idx === galleryIdx;
                            return (
                              <button
                                key={imgSrc}
                                type="button"
                                onClick={() => setGalleryIdx(idx)}
                                aria-label={`Show image ${idx + 1} of ${galleryImages.length}`}
                                className={`relative overflow-hidden rounded-xl border p-1 transition-all ${isActive
                                    ? 'border-[#ff334b] bg-[#a31515]/20 shadow-[0_0_16px_rgba(255,51,75,0.35)]'
                                    : 'border-white/10 bg-black/40 opacity-70 hover:opacity-100 hover:border-white/30'
                                  }`}
                              >
                                <img
                                  src={imgSrc}
                                  alt={`${project.title} thumbnail ${idx + 1}`}
                                  loading="lazy"
                                  draggable={false}
                                  className="h-14 sm:h-16 w-full rounded-lg object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* 2. VIDEO DEMONSTRATION (only rendered when project has a demo video) */}
              {(project.embedUrl || demoVideoSrc) && (
                <section aria-labelledby="project-video-heading" className="space-y-3">
                  <h4
                    id="project-video-heading"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff334b]"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Video Demonstration
                  </h4>
                  <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black">
                    {project.embedUrl ? (
                      <iframe
                        key={project.id}
                        src={project.embedUrl}
                        title={project.title}
                        allow="fullscreen; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <video
                        key={`${project.id}-${demoVideoSrc}`}
                        src={demoVideoSrc}
                        poster={project.poster}
                        controls
                        preload="metadata"
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                </section>
              )}

              {/* 3. PROJECT DETAILS: Description, Objectives, Features & Technologies */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <h4 className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
                    Project Overview
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-200">
                    {project.description ?? `${project.title} — ${project.subtitle}`}
                  </p>
                </div>

                {(project.objectives?.length || project.features?.length) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.objectives && project.objectives.length > 0 && (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                        <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
                          <Target className="h-3.5 w-3.5" />
                          Project Objectives
                        </h4>
                        <ul className="space-y-2 list-none p-0 m-0">
                          {project.objectives.map((obj) => (
                            <li
                              key={obj}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-200"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff334b]" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.features && project.features.length > 0 && (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                        <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Key Features
                        </h4>
                        <ul className="space-y-2 list-none p-0 m-0">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-200"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {project.tags && project.tags.length > 0 && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                    <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                      <Layers className="h-3.5 w-3.5 text-[#ff334b]" />
                      Technologies &amp; Tools Used
                    </h4>
                    <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                      {project.tags.map((t) => (
                        <li
                          key={t}
                          className="glass-chip rounded-full px-3.5 py-1.5 text-xs font-medium text-gray-100"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Fixed Footer */}
            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.04] px-4 py-3 sm:px-6">
              <span className="truncate text-xs text-gray-400">
                {project.subtitle}
              </span>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-gray-200 hover:text-white"
                  >
                    <span>View Live</span>
                    <ExternalLink className="h-3.5 w-3.5 text-red-400" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-gray-200 hover:text-white"
                  >
                    <span>View Code</span>
                    <ExternalLink className="h-3.5 w-3.5 text-red-400" />
                  </a>
                )}
                {project.driveUrl && (
                  <a
                    href={project.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-gray-200 hover:text-white"
                  >
                    <span>Watch in Drive</span>
                    <ExternalLink className="h-3.5 w-3.5 text-red-400" />
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={() => onInquire(project)}
                  className="glass-red rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Discuss Project
                </a>
              </div>
            </footer>
          </motion.div>

          {/* Enlarged Image Lightbox */}
          <AnimatePresence>
            {enlargedImage && currentImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setEnlargedImage(false)}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} image ${galleryIdx + 1}`}
                className="fixed inset-0 z-[130] flex flex-col bg-black/92 backdrop-blur-xl"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6"
                >
                  <span className="truncate text-xs sm:text-sm font-medium text-gray-200">
                    {project.title} ({galleryIdx + 1} / {galleryImages.length})
                  </span>
                  <div className="flex items-center gap-2">
                    {galleryImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevImage}
                          aria-label="Previous image"
                          className="glass-chip grid h-8 w-8 place-items-center rounded-full text-white"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextImage}
                          aria-label="Next image"
                          className="glass-chip grid h-8 w-8 place-items-center rounded-full text-white"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setEnlargedImage(false)}
                      aria-label="Close enlarged image"
                      className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d81e2f]"
                    >
                      <X className="h-3.5 w-3.5" />
                      Close
                    </button>
                  </div>
                </div>
                <div className="achievement-modal-scroll flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center">
                  <motion.img
                    key={`enlarged-${currentImage}`}
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    src={currentImage}
                    alt={`${project.title} full view ${galleryIdx + 1}`}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-[85dvh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
};
